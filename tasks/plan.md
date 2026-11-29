# Design Loop integration plan

The requested first deliverable is this plan and a researched shortlist. The rollout has two phases. First, expose the reasoning and visual iterations a user needs to steer the design. Then make component reuse the default for standard controls. Keep approved experiment artifacts as baselines for any later pilot.

## Phase 1 · Make the loop visible

| Change | Repository touchpoints | Acceptance evidence |
| --- | --- | --- |
| Adapt the AI Tooltip project manager's phase and next-decision summary. Reuse `STATE.md` for the phase, current FigCraft board or frame IDs, latest user decision and the next unresolved decision. In chat, show one short status line at phase transitions. Reuse `ROUNDS.md` for comparison history. | `workflow/FLOW.md`, `workflow/DESIGN-TARGET.md`, `.agents/skills/design-loop/SKILL.md` | From the state file and board, a fresh session can identify the current revision, distinguish a preference from an approval and resume at the right decision. |
| Adapt Requirements Interview and UX Discovery. Define who is doing what, what decision the screen enables and the real content that supports it. Where the product model is open, compare 2–3 genuinely different ways to accomplish the job. Reuse `TARGET.md`. Use a short route with a failure and recovery branch only when mapping it resolves a material uncertainty. | `workflow/FLOW.md`, `workflow/DESIGN-TARGET.md`, `workflow/TASK-WALKTHROUGH.md` | One clear brief proceeds directly to composition. An ambiguous brief surfaces a product decision before visual design begins. Each proposed UX model changes the user path, the primary screen or both. |
| Replace the six-screen first presentation with three directions on one key screen. Use the same realistic content and comparable viewports. Retain rejected rounds in the FigCraft board and allow rejection of all three. The second round explores three meaningful variations of the preferred idea. Treat the first choice as a preference for exploration. Test the winner on the existing companion task before refining responsive layouts and states. | `workflow/FLOW.md`, `workflow/PROGRESSIVE-BUILD.md`, `.agents/skills/figcraft-file-craft/SKILL.md`, `AGENTS.md`, `README.md` | Walk through choose, reject-all and resume scenarios. Each candidate visibly changes composition, hierarchy or a task-specific visual. The companion screen provides evidence about whether the visual idea transfers. |
| Adapt UX Review's cold first look. Before polish, compare the candidate at its intended viewport against an actual benchmark for one named dimension. Capture what draws attention, what action or decision is understandable, and what makes the screen specific to the product. A material gap in composition or the primary visual sends the candidate back to redraw. Keep the existing structured review for task, state and file checks. | `workflow/PROGRESSIVE-BUILD.md`, `workflow/CHARACTER-AUDIT.md`, `workflow/FLOW.md` | A revision shows the main gap, the composition change and the same-size before/after. Static review and real user observation have separate evidence. |

Source mechanisms: [Project Manager](https://github.com/AiTooltip/ai-tooltip-skill-set/blob/e200967b38c4d4193af21c71c96e431cfc15eee8/ai-tooltip-skill-set/project-manager/SKILL.md), [UX Discovery](https://github.com/AiTooltip/ai-tooltip-skill-set/blob/e200967b38c4d4193af21c71c96e431cfc15eee8/ai-tooltip-skill-set/ux-discovery/SKILL.md), [UI Rule of Three](https://github.com/AiTooltip/ai-tooltip-skill-set/blob/e200967b38c4d4193af21c71c96e431cfc15eee8/ai-tooltip-skill-set/ui-rule-of-three/SKILL.md), [UX Review](https://github.com/AiTooltip/ai-tooltip-skill-set/blob/e200967b38c4d4193af21c71c96e431cfc15eee8/ai-tooltip-skill-set/ux-review/SKILL.md).

Defer changes to handoff packaging until the new loop is validated. A compact entry page and a proportional design system are later candidates. Build, launch and store publication belong to a separate implementation workflow.

## Phase 2 · Prefer ready-made design components

`workflow/REFERENCE-RESEARCH.md` already allows licensed editable components where import works, with MUI X and shadcn/ui as examples. Move the choice of component sources before the first detailed mockup in `workflow/FLOW.md`. Put the shortlist, selection order and provenance in the existing reference procedure. Put source/instance checks in `figcraft-file-craft`. Keep final system consolidation after the representative screens have worked in practice.

For an ordinary control, search in this order:

1. The project's current components and approved platform conventions.
2. One suitable design kit for the platform or product family. Use a targeted second source when a specialist pattern is missing.
3. A local FigCraft component adapted to a documented pattern if a reusable source is inaccessible, unsuitable or fails import. Record the reason and reuse the local source for subsequent instances.

Use this rule for navigation, form fields, date selection, dialogs, sheets, menus, filter controls, dense lists and tables. Develop the screen's focal composition, subject-specific graphics and task-specific interaction for the brief. Use ready-made kits at component level. Check that changes in color, type and density work with the product's direction and platform conventions.

### Shortlist for evaluation

| Kit | Coverage | What to try and where to obtain it |
| --- | --- | --- |
| Microsoft Fluent 2 | Separate web, iOS and Android kits with a common design language | First cross-platform candidate. Compare navigation, selection controls and dialogs on two platforms. Microsoft documents Figma variants, properties and shared styles. [Official kits](https://fluent2.microsoft.design/get-started/design) |
| SAP Fiori | Separate web, iOS and Android kits for enterprise products | Compare a dense work list, filters and responsive task patterns. [Official kits](https://www.sap.com/design-system) |
| Google Material 3 | Android-first, adaptive Material patterns | Try navigation bars and rails, sheets, selection and date pickers. Use the official Google Figma kit as the primary source. The Penpot community port is a separate downloadable candidate with its own author, coverage and licensing to verify. [Google design system](https://m3.material.io/?LanguageId=1), [Google Figma kit](https://www.figma.com/community/file/1035203688168086460/material-3-design-kit), [Penpot community download](https://penpot.app/penpothub/libraries-templates/material-design-3) |
| Apple Design Resources | Native iOS and iPadOS | Check platform navigation, sheets, lists and settings when the brief calls for an Apple-platform experience. Apple provides Figma and Sketch kits. Check the current terms for reuse on the intended target. [Official resources](https://developer.apple.com/design/resources/#ios-ipados) |
| MUI Figma Design Kit | Web applications, including table and Data Grid design assets | Compare dense grid and filter patterns. Try the Community kit first. The paid kit adds full customizations and Figma variables. [Official kit and edition comparison](https://mui.com/material-ui/design-resources/material-ui-for-figma/) |
| IBM Carbon | Enterprise web and data-rich products | Alternative web foundation for dense screens. IBM documents external access through Figma Community. [Official design resources](https://www.carbondesignsystem.com/getting-started/designing/design-resources) |
| Untitled UI Figma | Responsive web, desktop and mobile-width examples | Useful for SaaS and responsive sites. Evaluate the free kit first and check which assets require the paid edition. Choose a native kit for platform-specific mobile patterns. [Publisher's kit](https://www.untitledui.com/figma) |

Headless UI supplies unstyled web behavior examples. The shadcn/ui Figma directory points to separately published kits. Treat each kit as its own source for access, version and licensing. A React counterpart is optional for the design workflow. [Headless UI](https://headlessui.com/), [shadcn/ui Figma directory](https://ui.shadcn.com/docs/figma).

### FigCraft pilot

The FigCraft MCP command inventory exposes `file.open` and `file.import` for `.figcraft`, Figma REST JSON, `.fig`, `.penpot` and `.sketch`; format warnings vary. `library.import` targets a FigCraft library component. A public community link is a source locator. Obtain a compatible file through the source's permitted route, or use a component already available in a FigCraft library. No third-party component import was executed during planning.

Use a disposable document. First try one licensed web table/filter and one mobile sheet/navigation control. Prefer Fluent 2 across platforms if usable source files are available. MUI Community and a suitable Material 3 source are alternatives. Confirm the license on the exact artifact before retaining or publishing a derivative. Pull in only the families used in the pilot.

Inspect actual component trees and screenshots. Verify editable labels, linked instances, needed variants and overrides, layout at both relevant widths, applicable token or style bindings, and one challenging state per control. Change one label and one theme value, reopen the saved copy and recheck the result. Record kit, version, source link, component name, import warnings, retained capabilities and local source ID. Store observations in the existing design record. Use a local component derived from a documented pattern when direct reuse fails the check.

## Rollout verification

- Review consistency across `FLOW.md`, `AGENTS.md`, the entry skill and the README diagram. Run `npm test` and check package contents using `npm pack --dry-run` once the workflow changes are implemented.
- Validate on a new design slice or an explicitly approved copy using the same brief, content and viewport as a baseline. Record the first point at which the user can intervene, screens produced before the first choice, disposition of a weak direction, and whether the stronger composition holds on the companion task.
- Run the web/mobile import pilot before marking any kit directly reusable. The slice passes the component check when standard controls have a verified source or a justified documented fallback, and the screen's focal design still fits its own product.

## Pilot observation

The Penpot community Material 3 file opened in FigCraft with 6 pages and 11,941 layers. Import reported unsupported margins and reverse flow, and 199 component copies without native links, including bottom sheets and navigation rail. This is a partial import observation, not a verified reusable kit. Web control, edit/reopen, license and state checks remain outstanding.
