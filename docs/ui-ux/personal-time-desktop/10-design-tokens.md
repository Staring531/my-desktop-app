# Design Tokens: Personal Time Desktop

- Stage: 3 — Design Tokens and Core Component System, User Approval Gate 2
- Date: 2026-11-26
- Status: **APPROVED** by the user on 2026-11-26 (DEC-090). Soft Signal token baseline, state matrix, and companion components approved. `tokenBaselineApproved` is **true**. Coding remains NOT AUTHORIZED.
- Machine-readable source: `tokens/design-tokens.json`
- Visual direction: `soft-signal` (`09-visual-references.md`)
- Stack mapping preference: plain CSS custom properties on the Electron shell failure surface later. This stage installs nothing and writes no `apps/` file.
- This file does **not** replace `docs/ui-ux/personal-time/10-design-tokens.md` or that package’s token JSON. Website indigo/violet workspace identity is **excluded** as shell branding.
- English is canonical. Translation: `10-design-tokens-zh.md`.
- Specimen: `previews/gate2-component-gallery.html`.
- Components: `11-component-specifications.md`.

## 1. How to read the layers

Primitive tokens hold raw values taken from Soft Signal. Semantic tokens name purpose and point at primitives. Component tokens bind shell-minimal pieces (PTD-C01–PTD-C03). Later page specifications for DS-01 use semantic or component tokens.

There is one light theme. No dark values and no theme-preference token exist (PRD has no theme switch; brief Taste prefers light surfaces).

## 2. Extraction source

| Field | Value |
|---|---|
| Gate 1 page | `previews/direction-b-ds01.html` |
| Direction | Soft Signal |
| Decision | DEC-089 |
| Scope | DS-01 first-load shell failure only |
| Not extracted | Quiet Blank (Direction A); website Agenda / modern-workspace tokens; S-01–S-09 painting |

## 3. Color

Cool-neutral atmosphere. Failure is stated in words with primary and support text—not a website API danger hue and not violet/indigo workspace chrome.

| Role | Proposed value | Notes |
|---|---|---|
| Canvas gradient start | `#e8eef4` | Soft atmospheric top |
| Canvas gradient end | `#f5f6f8` | Soft atmospheric bottom |
| Message panel | `rgba(255, 255, 255, 0.88)` | Soft Signal focal surface |
| Primary / failure statement | `#151a22` | Statement text |
| Support text | `#5a6573` | Secondary line |
| Meta (preview chrome only) | `#7a8491` | Not required on product DS-01 |
| Message border | `#c9d2dc` | Panel edge |
| Accent mark | `#3d5a73` | Geometric line only; not a brand wordmark |
| Inset highlight | `rgba(255, 255, 255, 0.7)` | Panel elevation cue |

| Pair | Values | Design-time contrast (approx.) |
|---|---|---|
| Statement on panel (treat panel ≈ white) | `#151a22` on `#ffffff` | ~16.5:1 |
| Support on panel | `#5a6573` on `#ffffff` | ~5.5:1 |
| Statement on canvas-end | `#151a22` on `#f5f6f8` | ~15.5:1 |

These ratios use sRGB relative-luminance arithmetic. They are design-time estimates, not a certified Stage 6 audit. Stage 6 rendered evidence remains NOT RUN until that stage.

## 4. Typography

One OS / UI sans stack: `ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif`. No webfont. No product display title (Q-03 open).

| Role | Size | Line | Weight | Tracking |
|---|---|---|---|---|
| Statement | `1.35rem` | 1.35 | 650 | `-0.02em` |
| Support | `0.95rem` | 1.5 | 400 | default |

## 5. Spacing, sizing, radii, borders

| Token idea | Proposed |
|---|---|
| Window padding | 40px block / 24px inline |
| Panel padding | 32px top / 28px inline / 30px bottom (`primitive.space.panel-end` → semantic `panel-padding-block-end`; UX-PTD-REV-005) |
| Mark → statement gap | 18px |
| Statement → support gap | 11px |
| Panel max width | `26rem` |
| Mark | 28×3 px |
| Panel radius | 10px |
| Mark radius | 2px |
| Border width | 1px |

## 6. Elevation, layering, iconography, motion

| Topic | Decision |
|---|---|
| Elevation | Soft inset highlight on the message panel only (`0 1px 0 rgba(255,255,255,0.7) inset`). No drop shadow stack. |
| Layering | canvas `0` → message panel `1` → content `2` |
| Iconography | One optional non-brand geometric accent mark (horizontal bar). Not a calendar, logo, or pictogram set. Decorative (`aria-hidden`). |
| Motion | **None.** `motion.duration` = `0ms`. Reduced-motion behavior is the same by omission. Deliberate: Soft Signal and the brief reject splash choreography. |

## 7. State matrix (DS-01 shell surface)

DS-01 exists only as first-load shell failure. It is not a website form. Do not invent login/validation chrome.

| State / role | Disposition | Rationale |
|---|---|---|
| Default (when DS-01 is shown) | **Shown** — Soft Signal failure surface | The approved page *is* this presentation |
| Failure / error (shell first-load) | **Shown** — same as default for DS-01 | TD: website could not be opened; not an API `result`; same for denied or failed first load |
| Success | **N/A** | Success is website loaded; DS-01 is not shown |
| Pending / loading | **N/A for DS-01** | In-progress first load is not a designed product chrome surface; do not invent a shell spinner page |
| Empty | **N/A** | Failure is not an empty Calendar range; no rows are invented |
| Warning | **N/A** | TD has one failure sentence; no warning tier for shell first-load |
| Danger (hue / form chrome) | **N/A — deliberate non-extension** | Approved Soft Signal uses statement + support text, not a danger fill or API-style danger result styling. Extending a danger hue would invent unused form chrome |
| Disabled | **N/A** | No interactive controls on DS-01 |
| Hover / active | **N/A** | No interactive controls |
| Focus-visible (controls) | **N/A** | No focusable controls; main landmark uses accessible name; no focus ring token proposed |
| Selected | **N/A** | No selectable rows or options |

**Extensions proposed at this gate:** none beyond documenting the Soft Signal failure presentation as the sole in-scope DS-01 state. No unused product chrome is invented to satisfy website form states.

## 8. Usage rules

- Consume semantic or component tokens on DS-01; do not hard-code website `#5b5bd6` / `#151c34` indigo-violet workspace identity into the shell.
- Shell failure wording stays TD-consistent; do not paint API `result` names.
- Do not add motion, a second accent hue, dark theme, or interactive chrome without a new approved page set.
- Q-02, Q-03, Q-04, DEC-038 stay open; no token names a product title or session length.

## 9. Gate 2 decision record

| Item | Outcome |
|---|---|
| Soft Signal token baseline | Approved 2026-11-26 (DEC-090) |
| State matrix §7 | Approved (DEC-090) |
| PTD-C01–PTD-C03 + gallery | Approved (DEC-090) |
| Coding | NOT AUTHORIZED |

Stages 4–5 may proceed for DS-01. Stage 6 rendered evidence is separate and may be NOT RUN without screenshot tooling authorization.
