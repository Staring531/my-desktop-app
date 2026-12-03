# Design Tokens: Search and Username Calendar

- Stage: 3 — Design Tokens and Core Component System, User Approval Gate 2
- Date: 2026-12-02
- Status: **APPROVED** by the user on 2026-12-02 (DEC-103). Token baseline, state matrix, and companion components approved. `tokenBaselineApproved` is **true**. Coding remains NOT AUTHORIZED.
- Machine-readable source: `tokens/design-tokens.json`
- Visual direction: Signed workspace (`09-visual-references.md`, DEC-102)
- Stack mapping: existing CSS custom properties in `apps/website/app/globals.css`. This stage installs nothing and writes no `apps/` file.
- This file does **not** replace `docs/ui-ux/personal-time/10-design-tokens.md` or that package’s token JSON. Agenda remains historical. The running website’s WORKING modern-workspace file is the same value set; this package records the Gate 1 W extraction for S-10 and S-11.
- English is canonical. Translation: `10-design-tokens-zh.md`.
- Specimen: `previews/gate2-component-gallery.html`.
- Components: `11-component-specifications.md`.

## 1. How to read the layers

Primitive tokens hold raw values taken from Direction W. Semantic tokens name purpose and point at primitives. Component tokens bind workspace, field, button, person-row, and occurrence-card pieces (PTS-C01–PTS-C06). Later page specifications use semantic or component tokens.

There is one light theme. No dark values and no theme-preference token exist (PRD has no theme switch; brief Taste prefers light surfaces).

## 2. Extraction source

| Field | Value |
|---|---|
| Gate 1 page | `previews/direction-w.html` |
| Direction | Signed workspace |
| Decision | DEC-102 |
| Scope | S-10, S-11 owner and visitor, signed-in chrome with Search |
| Not extracted | Direction N |

Values match the running workspace (`#151c34` rail, `#5b5bd6` action, `#f4f6fb` canvas, 48px fields, 18px cards). That match is why W was approved.

## 3. Color

| Role | Proposed value | On W |
|---|---|---|
| Canvas | `#f4f6fb` | Shown |
| Surface / cards | `#ffffff` | Shown |
| Workspace rail | `#151c34` | Shown |
| Rail muted / accent | `#9ca8c5` / `#aaaaff` | Shown |
| Rail active / outline | `#293250` / `#303a58` | Shown |
| Primary text | `#172038` | Shown |
| Meta text | `#65708a` | Shown |
| Action / focus | `#5b5bd6` | Shown |
| Soft action / selection wash | `#eef0ff` | Shown |
| Field border / hairline | `#d8dfeb` / `#e5e9f2` | Shown |
| Choice-required wash | `#fff6dd` with text `#8f6300` | Shown (owner) |
| Success | `#117a65` / `#e9f7f2` | Extension — not a hue on W; `ok` is the list or `ok` string |
| Danger | `#b93838` / `#fff1f0` | Extension — no delete on S-10/S-11; inherited for S-08 |

| Pair | Values | Design-time contrast (approx.) |
|---|---|---|
| Primary on canvas | `#172038` on `#f4f6fb` | ~12:1 |
| Primary on surface | `#172038` on `#ffffff` | ~14:1 |
| Meta on surface | `#65708a` on `#ffffff` | ~4.8:1 |
| On-action on action | `#ffffff` on `#5b5bd6` | ~4.6:1 |
| Rail text on rail | `#ffffff` on `#151c34` | ~15:1 |
| Rail muted on rail | `#9ca8c5` on `#151c34` | ~6.5:1 |

These ratios use sRGB relative-luminance arithmetic. Stage 6 measured values are in `13-visual-validation.md`.

## 4. Typography

One system sans: `ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif`. No webfont.

| Role | Size | Line | Weight |
|---|---|---|---|
| Page title | 30px | 38px | 700 |
| Occurrence / person name | 17px | 24px | 700 |
| Body | 15px | 23px | 400 |
| Action | 14px | — | 600 |
| Label | 13px | 18px | 600 |
| Meta / facts | 12px | 18px | 400 |
| Day | 13px | 16px | 700 |

Times use tabular figures.

## 5. Spacing, sizing, radii, borders, elevation, motion

| Token idea | Proposed |
|---|---|
| Control height | 48px |
| Field / button radius | 12px |
| Card radius | 18px |
| Sidebar width | 256px (W preview used 248px sample; extract the running 256px) |
| Stack below | 820px |
| Content max | 1120px |
| Card shadow | `0 18px 48px rgba(22, 31, 58, 0.08)` |
| Focus ring | 3px `#5b5bd6`, 3px offset |
| Border width | 1px |
| Motion | 160ms for hover/focus only. Result appearance is in place. `prefers-reduced-motion: reduce` sets duration to 0ms. |

Layering: canvas `0` → rail `1` → cards `2` → focus `3`. No extra overlay layer.

Iconography: stroke icons on the rail (calendar, search, new, account). State and visibility stay words.

## 6. State matrix (S-10 and S-11)

| State / role | Disposition | Rationale |
|---|---|---|
| Default | **Shown** — W search field, person card, occurrence card | Gate 1 page |
| Empty | **Shown** — empty list, no retirement sentence | AC-L01; W empty / no-match / empty range |
| Pending / waiting | **Shown** — `waiting` in meta text | W waiting panel; PT-C09 |
| Selected (nav) | **Shown** — rail `is-active` | Search current |
| Focus-visible | **Shown** — 3px action ring | W CSS |
| Hover / active (nav, field, button) | **Extension** — running site hover (`sidebar-active`, field border action). W preview omitted hover CSS; keep the running workspace hover so S-10/S-11 do not fork |
| Error / failure | **Shown as words** — `logged_out`, `not_found`, `operation_failed`, `save_rejected` in primary text. Field border does not change | PT-C09; BR-L2 |
| Success | **Shown as the `ok` body** — list or calendar rows. Success hue is an extension for any later status mark, not a second success sentence | AC-L01 / AC-L14 |
| Warning | **Shown** — `choice_required` wash on owner S-11 | W owner panel |
| Danger | **Extension** — same `#b93838` as the running site. Unused on S-10/S-11 (no delete). S-08 keeps existing confirm | Scope: no visitor delete |
| Disabled | **Extension** — no separate disabled fill. Unready primary stays the quiet/unready pattern of PT-C02 (label kept; command not sent twice). Empty `q` still may send (API returns `[]`) | Matches first-delivery |

## 7. Usage rules

- S-10 and S-11 consume semantic or component tokens. Do not introduce Direction N stone/ink values.
- Map to the existing `globals.css` custom properties at coding time. Do not install a token compiler in this stage.
- Public, private, skipped, `choice_required`, and shared failures stay understandable without color alone.
- Do not add a dark theme, a second accent, or a command palette.
- Field edge `#d8dfeb` on white remains the approved value (DEC-106). Stage 6 measured 1.34:1 vs non-text 3:1. Do not darken it in this slice until DEC-079 closes.
- Hi-fi exceptions (recorded, not new primitives): timezone line 13px; card padding 18×20 matching Direction W; field max-width 420px and range input 180px. `component.card.padding` stays 24px.
- Owner Event / Series / This occurrence use `semantic.color.action-primary`. `component.button.quiet-text` is for unready primaries.

## 8. Gate 2 decision record

| Item | Outcome |
|---|---|
| Signed-workspace token baseline | Approved 2026-12-02 (DEC-103) |
| State matrix §6 | Approved (DEC-103) |
| PTS-C01–PTS-C06 + gallery | Approved (DEC-103) |
| Coding | NOT AUTHORIZED |
| Field-edge contrast FAIL | Tracked. DEC-106 keeps the inherited edge until DEC-079 |
