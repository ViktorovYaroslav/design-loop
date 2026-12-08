# Design Loop v2

An installable, human-guided workflow for designing web interfaces. It takes an idea through problem framing, research, an interactive HTML wireframe, review, visual direction, and design handoff. It prepares designs; building the application is a separate task.

## Example projects

These screenshots show interactive browser prototypes produced through five separate Design Loop runs. Project names, listings, locations, prices, metrics, and stories are fictional; imagery is illustrative. These are design artifacts, not production applications, and no target-user sessions were conducted.

### Solstice — solar operations dashboard

Compare energy production with expected output, review active alerts, and inspect individual sites.

![Solstice solar operations dashboard with portfolio metrics, an energy chart, and site alerts](docs/showcase/solstice.webp)

### Tidepool — coastal restoration landing page

Explore sample restoration sites, learn the project steps, and choose a donation or volunteer action.

![Tidepool landing page with a project selector and coastal restoration story](docs/showcase/tidepool.webp)

### Forma — home objects store

Browse a product collection, filter and sort items, choose a finish, and review the cart.

![Forma home objects store with an editorial product collection and filters](docs/showcase/forma.webp)

### Fieldnote — cabin booking experience

Search by place, dates, and guests, refine available stays, and review a sample trip estimate.

![Fieldnote cabin booking page with a search form and stay listings](docs/showcase/fieldnote.webp)

### Margin — architecture journal

Discover sample stories by topic or search, then open, save, and share an article.

![Margin architecture journal with a featured story and editorial photography](docs/showcase/margin.webp)

The full prototype workspaces are not distributed in this package. Images included in these README previews are credited in [showcase attributions](docs/showcase/ATTRIBUTIONS.md).

## How the workflow works

1. Define the user problem, scope, constraints, and success criteria.
2. Research the project, users, and relevant products; separate evidence from assumptions.
3. Build an interactive HTML wireframe from project components or suitable, documented component sources.
4. Review the browser prototype with the user and iterate on specific feedback.
5. Agree on a visual direction before applying brand styling and motion.
6. Recheck interactions, responsive layouts, accessibility, and reduced motion.
7. Hand off the HTML design with preview instructions, source notes, assumptions, and known gaps.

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

The source skill is in `.agents/skills/design-loop/`; its supporting references are packaged alongside it. Full test projects and browser-run artifacts stay outside the package. The five compact showcase screenshots are included so this README gallery also renders on the npm package page.

## License

Design Loop is available under the [MIT license](LICENSE).
