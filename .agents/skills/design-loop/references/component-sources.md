# Component source guide

Use this as a discovery map, not a compatibility promise. Inspect the exact item selected for the current project. Confirm availability, source, license and tier, assets, dependencies, framework/runtime needs, responsive behavior, accessibility, and whether copying or redistribution is allowed. No item below is preapproved or claimed to have been tested in every project.

## Start with the project

Inspect the target app's own components, tokens, and conventions first. Reuse them when they fit so the design remains close to the application. When the project has no suitable source, search the discovery links below and record the exact choice and any adaptation in the design workspace.

## Base UI and layout

- [Watermelon UI](https://ui.watermelon.sh/): React components, blocks, dashboards, and templates.
- [Groot Studio](https://grootstudio.dev/): templates, blocks, and components.
- [Kairo UI](https://www.kairoui.online/): landing-page templates with a Next.js focus.
- [beUI](https://beui.dev/): React/Next components, blocks, and interactions; inspect free and Pro terms per item.
- [shadcn/ui components](https://ui.shadcn.com/docs/components): copyable components and blocks. Check registry source, dependencies, and project assumptions for each item.
- [BoardUI components](https://www.boardui.com/components): React + Tailwind components and blocks. Check exact item tier, license, dependencies, installation path, and redistribution restrictions.

## Visual interaction and motion

- [Bencho](https://bencho.dev/about): interactive React blocks and micro-interactions. Check free/Pro availability, dependencies, and source redistribution terms.
- [React Bits](https://www.reactbits.dev/get-started/introduction): animated React components. Check exact component dependencies and the current license, including redistribution limits.
- [Animate UI](https://animate-ui.com/docs/react): motion-enabled React primitives and components. Check framework and primitive-family dependencies, license, and reduced-motion behavior for the selected item.
- [Skiper UI](https://skiper-ui.com/): React components distributed through a shadcn registry. Check item availability, attribution, dependencies, and license. Replace any bundled icon assets with icons-d2 assets.
- [affectUI](https://www.affectui.com/): React components distributed as source files. Check exact item availability, license, imports, and build requirements.

## Icons, charts, and tables

- [icons-d2](https://icons.d2studio.dev/): the sole icon source for new designs. It groups Solar, Pixelarticons, withicons Sticker, and Vadivam, with multiple styles and SVG/platform exports. Keep icon assets within this catalog and use a coherent set and style for each design. The package code is MIT, but icon artwork keeps each set's license: Solar is CC BY 4.0 and requires credit to 480 Design; Pixelarticons, withicons Sticker, and Vadivam are MIT. Check the exact icon and license before copying it. Verify that every requested brand mark exists in the catalog and check any separate trademark rules. If a selected component brings icons from another library, replace them with suitable icons-d2 assets or choose another component.
- [shadcn/ui charts](https://ui.shadcn.com/charts/area): chart compositions built on Recharts. Check current APIs, dependencies, keyboard and screen-reader support, and provide text/data alternatives, units, and non-color series cues.
- [Recharts](https://recharts.org/): composable React SVG charts. Check current version/runtime compatibility and implement accessible names, keyboard support where needed, and a text/data alternative.
- [shadcn/ui Table](https://ui.shadcn.com/docs/components/table): responsive semantic table wrappers. Use the separate [Data Table guide](https://ui.shadcn.com/docs/components/data-table) when the task needs sorting, pagination, row selection, column visibility, or similar data-grid behavior.

## Record the actual decision

For each item used, record its source URL, version or retrieval date, license/tier, dependencies, local changes, and whether it was checked in the current design. Distinguish a source inspected for reuse from a visual reference. Do not generalize one successful integration into support for an entire library, and do not copy restricted or paid source into this skill package, its examples, or a shared component catalogue unless the terms explicitly permit it.
