# Page Specifications: Personal Time Desktop

- Stage: 4 — Wireframes and Page Specifications
- Date: 2026-11-26
- Status: Included in Stage 6–7 package. Coding remains NOT AUTHORIZED. Stage 7 findings: `08-design-review.md`. Failure statement is a single `<h1 class="statement">` (UX-PTD-REV-003).
- Components: PTD-C01–PTD-C03 (`11-component-specifications.md`, DEC-090).
- Tokens: `tokens/design-tokens.json` (DEC-090).
- Wireframes: `04-wireframes.md`. Visual: `05-visual-design.md`. Interactions: `06-interaction-specifications.md`.
- English is canonical. Translation: `12-page-specifications-zh.md`.
- DEC-087: S-01–S-09 not specified here.

## DS-01 — First-load shell failure

| Field | Specification |
|---|---|
| ID | DS-01 |
| Purpose | Show that the website could not be opened when first load is denied or fails |
| Actor | Person starting the desktop app |
| Entry | First load of resolved website origin denied or fails |
| Exit | Remains on DS-01 until a later successful product load path exists (no recovery UX invented here) |
| Composition | PTD-C01 full-window canvas; centered PTD-C02; PTD-C03 optional accent mark above statement |
| Hierarchy | 1) Statement 2) Support line 3) Decorative mark |
| Content | Statement required: website could not be opened. Support may restate no calendar/event data loaded and that this is a shell message, not a website form result. No API `result` name. No product title (Q-03 open). |
| Controls | **None.** No buttons, links, or fields. |
| Keyboard / focus | No focusable controls. Main landmark accessible name (e.g. “Shell failure”). |
| Responsive | Window padding `semantic.space.window-padding-*`; panel `max-width` `semantic.size.message-max-width`; text wraps; centered. |
| States | Only Soft Signal failure presentation (approved matrix). Denied and failed first load share it. |
| Motion | None (`semantic.motion.transition` = 0ms). |
| Trace | F-D01; I-D01; DEC-083; TD-PT-4; application design §4; error handling; PTD-005; AC host support (no separate AC ID beyond shell contract) |

### Token binding (page level)

| Region | Tokens |
|---|---|
| Canvas | `component.shell-failure-surface.*` |
| Panel | `component.failure-message-panel.*` |
| Mark | `component.accent-mark.*` |

### Exceptions

None recorded. Do not apply website workspace indigo/violet tokens on this page.

## DS-02 — Lifecycle (no page)

Behavior only. See `04-wireframes.md` and I-D02. No page composition, no tokens, no controls.

## DS-03 — Off-origin denial (no page)

Behavior only. See `04-wireframes.md` and I-D03. When a page is already shown, that website page remains; no shell denial marketing page. First-load denial uses DS-01.

## Inherited pages

| ID | Spec authority |
|---|---|
| S-01–S-09 | `docs/ui-ux/personal-time/12-page-specifications.md` and running website |

## Traceability summary

| Requirement / contract | Flow | Screen | Components / interaction |
|---|---|---|---|
| TD-PT-4 shell failure | F-D01 | DS-01 | PTD-C01–C03 / I-D01 |
| TD-PT-4 lifecycle | F-D02 | DS-02 behavior | I-D02 |
| TD-PT-4 off-origin | F-D03 | DS-03 behavior or DS-01 | I-D03 |
| DEC-083 page parity | Host load | S-01–S-09 inherited | Website specs |
| AC-L13 | F-D04 | No new page | Loaded website after login |
