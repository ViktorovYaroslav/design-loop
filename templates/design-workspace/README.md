# Design workspace

Start a design by copying `_template/` to a new folder named for the task, for example `dashboard-redesign/`.

Each design folder should contain:

- `BRIEF.md` — agreed problem, audience, scope, success criteria, and inspiration.
- `RESEARCH.md` — evidence, references, requirements, and open questions.
- `design.html` — the browser-openable design entry point.
- `DESIGN-NOTES.md` — style tile link and direction, screen/state map, final screenshot links, interaction, responsive, accessibility, and review notes.
- `ATTRIBUTIONS.md` — component, asset, source, and license notes.
- `assets/` — local assets and permitted component files.

Preview designs over HTTP on `localhost`. A static HTML design can use a lightweight static server. If selected components need a React build, keep its package manifest and dependencies inside that design folder; do not add prototype-only dependencies to the application.
