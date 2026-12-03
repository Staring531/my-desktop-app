# Visual Design: Search and Username Calendar

- Stage: 5 — High-Fidelity Visual Design and Interaction Specifications
- Date: 2026-12-02
- Status: **Accepted** by the user on 2026-12-02 (DEC-105). Signed-workspace painting for S-10 and S-11 using **approved** tokens (DEC-103) and accepted Stage 4 structure (DEC-104). Coding remains NOT AUTHORIZED. Stage 6 rendered evidence is in `13-visual-validation.md`.
- Gate 1 authority: Direction W (`previews/direction-w.html`, DEC-102).
- Token source: `tokens/design-tokens.json` (`tokenBaselineApproved: true`, DEC-103).
- Openable hi-fi specimen: `previews/hifi-s10-s11.html` (token-aligned, includes Gate 2 hover). Gate 1 W remains historical authority; hi-fi matches approved JSON.
- Interactions: `06-interaction-specifications.md`.
- English is canonical. Translation: `05-visual-design-zh.md`.
- Does not redesign S-01–S-09. Direction N is not used.

## 1. Design direction (approved)

Signed workspace: deep-indigo rail, light canvas, violet action, white occurrence and person cards. Organized, capable, calm, direct, focused per confirmed brief (DEC-101). Same product as Calendar / New event / Account.

## 2. Painting rules

| Role | Approved token / value |
|---|---|
| Canvas | `semantic.color.canvas` `#f4f6fb` |
| Surface / cards | `semantic.color.surface` `#ffffff`, radius 18px, `semantic.elevation.card` |
| Rail | `semantic.color.sidebar` `#151c34` |
| Rail current | `sidebar-active` fill, inset 3px `action-primary` bar, `aria-current` |
| Page title | 30/38 weight 700 `#172038` |
| Body | 15/23 `#172038` |
| Meta / timezone / waiting | 12/18 `#65708a` |
| Occurrence / person title | 17/24 weight 700 |
| Primary button / ready Show range / Search | 48px height, `#5b5bd6` fill, white text, 12px radius |
| Unready Show range / Submit choice | quiet face (primary text, no accent fill, field-edge border) until required values exist |
| Field | 48px, 12px radius, border `#d8dfeb`, white surface |
| Focus | 3px `#5b5bd6`, 3px offset |
| Hover | rail `sidebar-active`; field border `action-primary` (Gate 2 extension) |
| `choice_required` | wash `#fff6dd`, words `#8f6300` plus `choice_required` |
| `skipped` / public / private / scheduled | words only; skipped has no strikethrough |
| Result failure | `result` string in primary text; field border unchanged |
| Empty | no rows; no retirement sentence |
| Motion | 160ms hover/focus; `prefers-reduced-motion: reduce` → 0ms. Result appears in place |

## 3. Composition

Follow `12-page-specifications.md` and PTS-C01–PTS-C06.

- S-10: title Search, PTS-C03 `q`, primary Search, then PTS-C04 cards.
- S-11: username title, range toolbar on a white surface, timezone line, day groups, PTS-C05 cards.
- Visitor cards omit Event / Series / choice / delete. Empty location omits the location line.
- Owner cards include Event / Series / This occurrence (action-colored links) and, when `choice_required`, PT-C06 radios. S-10 helper subtitle stays on empty, no-match, and waiting.
- Below 820px: rail wraps to a top row; cards and fields are one column; no truncation of returned text.

## 4. States (approved matrix)

Every matrix row is painted as in `10-design-tokens.md` §6. Danger hue is not used on S-10/S-11. Success is the `ok` body, not a second sentence. Disabled is the unready quiet face, not a grey fill.

## 5. Accessibility painting

- Visible labels on `q`, From, To.
- State and visibility are words.
- Rail icons are decorative (`aria-hidden`); links have visible text.
- Main has an accessible name from the page title.
- Contrast measurement is recorded in `13-visual-validation.md`.

## 6. Deviations

| Item | Disposition |
|---|---|
| Hi-fi hover | Gate 2 extension; running workspace hover, not Direction N |
| Sidebar width | Running token 256px, not the 248px Gate 1 preview sample |
| First From/To | Specimen dates are sample data only. Q-S-03 stays open; no product default is chosen |
| Owner Event / Series / This occurrence | Action color on Direction W / running Calendar. `quiet-text` is for unready primaries, not these links (UX-PTS-REV-006) |
| Timezone line 13px | Exception: zone line uses label size 13/18; facts meta stay 12/18 |
| Card padding 18×20 | Exception matching Direction W / running occurrence cards. Token `component.card.padding` remains 24px |
| Field max 420px / range 180px | Layout widths, not new primitives |
| Show range on second toolbar row | Keeps the control in frame; dates stay a two-column grid |
| Field edge `#d8dfeb` on white | Inherited 1.34:1 FAIL vs non-text 3:1. DEC-106 keeps the running-workspace edge until DEC-079 |
| No-match “q as entered” caption and monospace `q` | Specimen-only (DEC-107). Hidden in evidence mode. Product Search uses body type; spaces stay in the field; empty list |
| `CalendarForm` | Not reused |

## 7. Specimens

| File | Role |
|---|---|
| `previews/direction-w.html` | Gate 1 authority |
| `previews/hifi-s10-s11.html` | Stage 5 token-aligned painting |
| `previews/gate2-component-gallery.html` | PTS-C specimen |
