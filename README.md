# Design Loop v2

An installable, human-guided workflow for designing web interfaces. It takes an idea through problem framing, inspiration, component research, a style tile, an interactive HTML wireframe, review, and design handoff. It prepares designs; building the application is a separate task.

## Example project

**Orbit Ledger** is one concept carried through a Design Loop run: a personal crypto portfolio with a product home page, sign-in, and portfolio dashboard. The dashboard has Overview, Assets, and Activity views, shown in both light and graphite themes. Names and financial data are synthetic; the sign-in is a mock, with no wallet or exchange connection. This is a design prototype, not a production finance application.

Full-page browser captures. Click an image to open it at full size.

| Screen | Light | Dark |
| --- | --- | --- |
| Home | [![Orbit Ledger home in light theme](docs/showcase/crypto-home-light.png)](docs/showcase/crypto-home-light.png) | [![Orbit Ledger home in dark theme](docs/showcase/crypto-home-dark.png)](docs/showcase/crypto-home-dark.png) |
| Sign in | [![Orbit Ledger sign-in in light theme](docs/showcase/crypto-login-light.png)](docs/showcase/crypto-login-light.png) | [![Orbit Ledger sign-in in dark theme](docs/showcase/crypto-login-dark.png)](docs/showcase/crypto-login-dark.png) |
| Portfolio overview | [![Orbit Ledger portfolio overview in light theme](docs/showcase/crypto-overview-light.png)](docs/showcase/crypto-overview-light.png) | [![Orbit Ledger portfolio overview in dark theme](docs/showcase/crypto-overview-dark.png)](docs/showcase/crypto-overview-dark.png) |
| Assets | [![Orbit Ledger assets view in light theme](docs/showcase/crypto-assets-light.png)](docs/showcase/crypto-assets-light.png) | [![Orbit Ledger assets view in dark theme](docs/showcase/crypto-assets-dark.png)](docs/showcase/crypto-assets-dark.png) |
| Activity | [![Orbit Ledger activity view in light theme](docs/showcase/crypto-activity-light.png)](docs/showcase/crypto-activity-light.png) | [![Orbit Ledger activity view in dark theme](docs/showcase/crypto-activity-dark.png)](docs/showcase/crypto-activity-dark.png) |

The prototype combines adapted existing components and source patterns; the screenshots and component sources are credited in [showcase attributions](docs/showcase/ATTRIBUTIONS.md). The full prototype workspace is not distributed in this package.

## How the workflow works

1. Define the user problem, in-scope screens, constraints, and success criteria.
2. Discuss inspiration to establish the desired character; propose references when the user has none.
3. Research the project, users, relevant products, and suitable existing components, using the inspiration to inform their selection.
4. Agree on a visual direction with a style tile grounded in the selected components and existing brand constraints.
5. Build and review an interactive HTML wireframe; refine the direction if the review reveals new needs.
6. Apply the agreed styling and motion, then recheck interactions, responsive layouts, accessibility, and reduced motion.
7. Hand off the HTML design with preview instructions, source notes, assumptions, known gaps, a record of accepted/rejected/deferred feedback, and linked full-page captures of the agreed screens and themes.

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

The installer asks where design workspaces should live, suggesting `design` by default. If that directory already exists, it asks for another path and leaves existing files untouched. For non-interactive use, pass `--design-dir <relative-path>`; that path must not already exist. The installer copies the same skill folder to `.agents/skills/design-loop` for Codex and `.claude/skills/design-loop` for Claude Code, creates a workspace scaffold, and records its path in the root `.design-loop.json`. It stops before writing if any selected skill/config destination already exists. Installation adds no dependencies to the target application's `package.json`.

## Install from GitHub with Bun

Run this in the target project's root. The installer asks where to place the design workspace and suggests `design` by default:

```sh
bunx --bun --package github:ViktorovYaroslav/design-loop design-loop install
```

## What gets installed

```text
target-project/
├── .agents/skills/design-loop/   # Codex
│   ├── SKILL.md
│   └── references/
├── .claude/skills/design-loop/   # Claude Code, when selected
│   ├── SKILL.md
│   └── references/
├── .design-loop.json            # configured design directory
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

## Install from npm

The package is not published yet. Once it is available in the npm registry, the same CLI can be run without cloning this repository:

```sh
npx --yes design-loop@2 install
bunx --bun design-loop@2 install
```

Both commands install the same package and invoke the same installer; a separate Bun package or installer is not needed. `npx` runs the Node CLI, while `bunx --bun` runs it with Bun.

## Preview designs

Open design prototypes through `localhost` over HTTP. A static HTML design can use a lightweight server such as `python -m http.server 4173 --bind 127.0.0.1`; React components that need JSX compilation or package dependencies should use a development server isolated inside that design's workspace. Prototype dependencies do not belong in the host application's manifest.

## Develop this workflow

The source skill is in `.agents/skills/design-loop/`; its supporting references are packaged alongside it. Full test projects and browser-run artifacts stay outside the package. Ten full-page showcase screenshots are included so the README gallery also renders on the npm package page.

## License

Design Loop is available under the [MIT license](LICENSE).
