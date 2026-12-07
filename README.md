# Design Loop v2

An installable, human-guided workflow for designing web interfaces. It takes an idea through problem framing, research, an interactive HTML wireframe, review, visual direction, and design handoff. It prepares designs; building the application is a separate task.

## Install from a checkout

From the target project's root, run the installer from this repository:

```sh
node /path/to/design-loop/bin/install.mjs
# or, with Bun
bun /path/to/design-loop/bin/install.mjs
```

By default, the skill is installed for both Codex and Claude Code. Choose one agent or a different project directory with flags:

```sh
node /path/to/design-loop/bin/install.mjs --agent codex
node /path/to/design-loop/bin/install.mjs --agent claude-code
node /path/to/design-loop/bin/install.mjs --agent both --design-dir product-designs /path/to/project
```

The installer asks where design workspaces should live, suggesting `design` by default. If that directory already exists, it asks for another path and leaves existing files untouched. For non-interactive use, pass `--design-dir <relative-path>`; that path must not already exist. The installer copies the same skill folder to `.agents/skills/design-loop` for Codex and `.claude/skills/design-loop` for Claude Code, creates a workspace scaffold, and records its path in `.design-loop/config.json`. It stops before writing if any selected skill/config destination already exists. Installation adds no dependencies to the target application's `package.json`.

## Install from npm

The package is not published yet. Once it is available in the npm registry, the same CLI can be run without cloning this repository:

```sh
npx --yes design-loop@2 install
bunx --bun design-loop@2 install
```

Both commands install the same package and invoke the same installer; a separate Bun package or installer is not needed. `npx` runs the Node CLI, while `bunx --bun` runs it with Bun.

## What gets installed

```text
target-project/
├── .agents/skills/design-loop/   # Codex
│   ├── SKILL.md
│   └── references/
├── .claude/skills/design-loop/   # Claude Code, when selected
│   ├── SKILL.md
│   └── references/

├── .design-loop/config.json     # configured design directory
└── design/                       # default; may be renamed at install
    ├── README.md
    └── _template/
        ├── BRIEF.md
        ├── RESEARCH.md
        ├── DESIGN-NOTES.md
        ├── ATTRIBUTIONS.md
        └── assets/README.md
```

For each new design, the agent copies `_template/` to `<design-directory>/<slug>/`, then creates `design.html` and any needed local assets there. The shared template remains unchanged. Static HTML previews run through a lightweight HTTP server on `localhost`; if selected components need JSX compilation or package dependencies, keep that setup inside the design's own folder.

The agent-specific paths follow the current [Codex skill installation guide](https://developers.openai.com/api/reference/cli) and [Claude Code skills guide](https://code.claude.com/docs/en/skills).

## Preview designs

Open design prototypes through `localhost` over HTTP. A static HTML design can use a lightweight server such as `python -m http.server 4173 --bind 127.0.0.1`; React components that need JSX compilation or package dependencies should use a development server isolated inside that design's workspace. Prototype dependencies do not belong in the host application's manifest.

## Develop this workflow

The source skill is in `.agents/skills/design-loop/`. Its supporting references are packaged alongside it. Example designs, generated screenshots, and browser-run artifacts are kept out of the installable package.

## License

Design Loop is available under the [MIT license](LICENSE).
