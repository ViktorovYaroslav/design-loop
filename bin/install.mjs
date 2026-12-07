#!/usr/bin/env node
import { cp, lstat, mkdir, realpath, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, relative, resolve, sep } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skillSource = resolve(packageRoot, ".agents/skills/design-loop");
const workspaceTemplateSource = resolve(packageRoot, "templates/design-workspace");
const args = process.argv.slice(2);
if (args[0] === "install") args.shift();
const usage = "Usage: design-loop install [--agent codex|claude-code|both] [--design-dir <relative-path>] [project-directory]";

if (args.length === 1 && ["--help", "-h"].includes(args[0])) {
  console.log(usage);
  console.log("Defaults: both agents; prompt for design directory (default: design)");
  process.exit(0);
}

let agent = "both";
let designDirectory;
let projectDirectory;

for (let index = 0; index < args.length; index += 1) {
  const argument = args[index];
  if (argument === "--agent") {
    agent = args[index + 1] ?? "";
    index += 1;
  } else if (argument.startsWith("--agent=")) {
    agent = argument.slice("--agent=".length);
  } else if (argument === "--design-dir") {
    designDirectory = args[index + 1] ?? "";
    index += 1;
  } else if (argument.startsWith("--design-dir=")) {
    designDirectory = argument.slice("--design-dir=".length);
  } else if (argument.startsWith("-")) {
    console.error(`Unknown option: ${argument}`);
    console.error(usage);
    process.exit(2);
  } else if (projectDirectory === undefined) {
    projectDirectory = argument;
  } else {
    console.error("Only one project directory may be provided.");
    console.error(usage);
    process.exit(2);
  }
}

const destinations = {
  codex: [".agents", "skills", "design-loop"],
  "claude-code": [".claude", "skills", "design-loop"],
};
if (!new Set(["codex", "claude-code", "both"]).has(agent)) {
  console.error(`Unknown agent: ${agent || "(missing)"}`);
  console.error(usage);
  process.exit(2);
}

const projectRoot = resolve(projectDirectory ?? process.cwd());
const projectStat = await lstat(projectRoot).catch((error) => {
  if (error.code === "ENOENT") return null;
  throw error;
});
if (!projectStat?.isDirectory()) {
  console.error(`Project directory does not exist: ${projectRoot}`);
  process.exit(1);
}
const projectRealPath = await realpath(projectRoot);
const selectedAgents = agent === "both" ? ["codex", "claude-code"] : [agent];
const skillTargets = selectedAgents.map((name) => resolve(projectRoot, ...destinations[name]));
const configTarget = resolve(projectRoot, ".design-loop", "config.json");

async function pathExists(path) {
  try {
    await lstat(path);
    return true;
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

function resolveDesignDirectory(value) {
  const path = value.trim();
  if (!path || isAbsolute(path)) throw new Error("Choose a non-empty path relative to the project root.");
  const target = resolve(projectRoot, path);
  const relativePath = relative(projectRoot, target);
  if (!relativePath || relativePath === ".." || relativePath.startsWith(`..${sep}`) || isAbsolute(relativePath)) {
    throw new Error("Design directory must stay inside the project and cannot be the project root itself.");
  }
  return { path, target, relativePath: relativePath.split(sep).join("/") };
}

async function assertSafeParent(target) {
  let parent = dirname(target);
  while (parent !== projectRoot && !await pathExists(parent)) parent = dirname(parent);
  const parentRealPath = await realpath(parent);
  const relativePath = relative(projectRealPath, parentRealPath);
  if (relativePath === ".." || relativePath.startsWith(`..${sep}`) || isAbsolute(relativePath)) {
    throw new Error("Design directory resolves outside the project through a symlink.");
  }
}

async function chooseDesignDirectory() {
  if (designDirectory !== undefined) {
    const selected = resolveDesignDirectory(designDirectory);
    await assertSafeParent(selected.target);
    if (await pathExists(selected.target)) throw new Error(`Design directory already exists; choose another path: ${selected.path}`);
    return selected;
  }

  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new Error("Choose a design directory with --design-dir <relative-path> when running non-interactively.");
  }

  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  let suggested = "design";
  try {
    while (true) {
      const prompt = suggested ? `Directory for design workspaces [${suggested}]: ` : "Enter a new relative design directory: ";
      const answer = (await terminal.question(prompt)).trim();
      const value = answer || suggested;
      if (!value) continue;
      try {
        const selected = resolveDesignDirectory(value);
        await assertSafeParent(selected.target);
        if (await pathExists(selected.target)) {
          console.error(`Already exists: ${selected.path}. Choose another directory so existing files are left untouched.`);
          suggested = "";
          continue;
        }
        return selected;
      } catch (error) {
        console.error(error.message);
        suggested = "";
      }
    }
  } finally {
    terminal.close();
  }
}

for (const target of [...skillTargets, configTarget]) await assertSafeParent(target);
const existingConflicts = [];
for (const target of skillTargets) if (await pathExists(target)) existingConflicts.push(target);
if (await pathExists(configTarget)) existingConflicts.push(configTarget);
if (existingConflicts.length > 0) {
  console.error("Design Loop already exists in a selected destination; no files were written:");
  for (const target of existingConflicts) console.error(`- ${target}`);
  process.exit(1);
}

let designWorkspace;
try {
  designWorkspace = await chooseDesignDirectory();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

for (const target of skillTargets) {
  await mkdir(dirname(target), { recursive: true });
  await cp(skillSource, target, { recursive: true, errorOnExist: true, force: false });
  console.log(`Installed Design Loop skill at ${target}`);
}

await mkdir(dirname(configTarget), { recursive: true });
await writeFile(configTarget, `${JSON.stringify({ designDirectory: designWorkspace.relativePath }, null, 2)}\n`, { flag: "wx" });
await mkdir(dirname(designWorkspace.target), { recursive: true });
await cp(workspaceTemplateSource, designWorkspace.target, { recursive: true, errorOnExist: true, force: false });
console.log(`Created design workspace at ${designWorkspace.target}`);
