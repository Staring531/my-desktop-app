# Visual Design: Personal Time Desktop

- Stage: 5 — High-Fidelity Visual Design and Interaction Specifications
- Date: 2026-11-26
- Status: Soft Signal painting for DS-01 using **approved** tokens (DEC-090). Included in Stage 6–7 package. Coding remains NOT AUTHORIZED. Stage 7 findings: `08-design-review.md`.
- Gate 1 authority: Soft Signal (`previews/direction-b-ds01.html`, DEC-089).
- Token source: `tokens/design-tokens.json` (`tokenBaselineApproved: true`).
- Openable hi-fi specimen: `previews/ds01-hifi.html` (token-aligned). Gate 1 page remains historical authority; hi-fi specimen matches approved JSON.
- English is canonical. Translation: `05-visual-design-zh.md`.
- Does not redesign S-01–S-09 (DEC-087). Website indigo/violet workspace identity excluded as shell branding.
- Stage 6 rendered screenshots / measured contrast: **not claimed here** — may be NOT RUN without tooling authorization.

## 1. Design direction (approved)

Soft Signal: contemporary cool-neutral shell interruption. Atmospheric canvas, one soft bordered message panel, stronger statement hierarchy, optional geometric accent mark. Quiet, direct, honest, spare, steady per confirmed brief.

## 2. Painting rules for DS-01

| Role | Approved token / value |
|---|---|
| Canvas | Radial gradient `semantic.color.canvas-start` (`#e8eef4`) → `semantic.color.canvas-end` (`#f5f6f8`) |
| Message panel | `semantic.color.surface-message` (`rgba(255,255,255,0.88)`), border `semantic.color.border-message` (`#c9d2dc`), radius 10px, inset elevation |
| Statement | `semantic.color.failure-statement` (`#151a22`), 1.35rem / 1.35 / weight 650 / tracking −0.02em |
| Support | `semantic.color.failure-support` (`#5a6573`), 0.95rem / 1.5 / weight 400 |
| Accent mark | `semantic.color.accent-mark` (`#3d5a73`), 28×3 px, radius 2px |
| Font family | `semantic.font.family` (system UI sans) |
| Motion | None |

## 3. Composition

Follow `12-page-specifications.md` and PTD-C01–PTD-C03. Center PTD-C02 in the window. No cards stack, no nav rail, no stats, no marketing splash imagery beyond the Soft Signal atmosphere.

## 4. States (approved matrix)

Only the Soft Signal failure presentation is painted for DS-01. Success, pending chrome, empty, warning, danger hue, disabled, hover, focus-visible, and selected are N/A for this surface.

## 5. Accessibility painting

- Statement and support are text; color is not the only cue.
- Accent mark is decorative (`aria-hidden`).
- Main landmark accessible name for shell failure.
- No focus ring painted (no controls). Contrast measurement belongs to Stage 6.

## 6. Open questions untouched

Q-02, Q-03, Q-04, DEC-038 remain open. No product title lockup is painted.

## 7. Specimens

| File | Role |
|---|---|
| `previews/ds01-hifi.html` | Stage 5 token-aligned hi-fi DS-01 |
| `previews/direction-b-ds01.html` | Gate 1 Soft Signal authority (DEC-089); keep aligned with approved tokens |
| `previews/gate2-component-gallery.html` | Approved Gate 2 component specimen (DEC-090) |
