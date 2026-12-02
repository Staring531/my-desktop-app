# UI/UX Handoff: Search and Username Calendar

- Stage: 9 — Handoff
- Date: 2026-12-02
- Status: Handoff prepared after Stage 8 approval (DEC-108). Coding for PTS-001–PTS-010 authorized 2026-12-02 (DEC-109). This still does **not** authorize deployment, a production host, or a mail provider.
- Package: `docs/ui-ux/personal-time/search/` — S-10 `/search` and S-11 `/u/:username` under DEC-094–DEC-108. S-01–S-09 inherited; not redesigned.
- Plan: PTS-006–PTS-009 presentation delta applied to `docs/technical/personal-time/search/10-implementation-plan.md` (DEC-108). Behavior baseline remains DEC-099.
- English is canonical. Translation: `15-handoff-zh.md`.
- `apps/website` runtime screenshots of `/search` and `/u/:username`: **NOT RUN** (no live website session in this implementation pass; not a deployment).

## 1. Package index (approved artifacts)

| Document | Role |
|---|---|
| `00-design-requirements.md` | Stage 0 readiness |
| `01-information-architecture.md` | Stage 1 IA (DEC-100) |
| `02-user-flows.md` | F-S01–F-S05 (DEC-100) |
| `03-screen-inventory.md` | S-10, S-11; S-01–S-09 inherited (DEC-100) |
| `04-wireframes.md` | Stage 4 structure (DEC-104) |
| `05-visual-design.md` | Signed-workspace hi-fi (DEC-105) |
| `06-interaction-specifications.md` | I-S01–I-S08 (DEC-105) |
| `07-design-system.md` | Design-system overview and governance |
| `08-design-review.md` | Stage 7 PASS with findings; UX-PTS-REV-001–010, 013, 014 closed; 011 closed by DEC-108; 012 optional |
| `09-visual-references.md` | Brief + Direction W Gate 1 (DEC-101, DEC-102) |
| `10-design-tokens.md` + `tokens/design-tokens.json` | Signed-workspace baseline (DEC-103) |
| `11-component-specifications.md` | PTS-C01–PTS-C06 (DEC-103) |
| `12-page-specifications.md` | S-10 / S-11 page contracts (DEC-104) |
| `13-visual-validation.md` | Stage 6 evidence + contrast + brief-fit |
| `14-implementation-readiness.md` | Stage 8 APPROVED (DEC-108) |
| `previews/direction-w.html` | Gate 1 Signed workspace authority |
| `previews/hifi-s10-s11.html` | Stage 5 token-aligned hi-fi |
| `previews/gate2-component-gallery.html` | Gate 2 specimen |
| `previews/screenshots/` | Stage 6/7 rendered evidence |

First-delivery pages S-01–S-09 remain under `docs/ui-ux/personal-time/`. Direction N (`previews/direction-n.html`) is historical / not selected.

## 2. Scope constraints (binding)

| Constraint | Source |
|---|---|
| Only S-10 and S-11 are new surfaces | DEC-100; Technical Design website routes |
| S-01–S-09 stay; `/calendar` still calls `GET /api/calendar` | First-delivery IA; TD-PT-S2 |
| Login required; logged-out shows existing logged-out result | BR-L1, BR-L3 |
| One search field; do not trim `q`; username match wins else nickname | BR-L1, DEC-096 |
| Results show username and nickname, never email | BR-L1, DEC-015 |
| Empty and no-match are empty lists; no retirement sentence; no “q as entered” product sentence | BR-L1, BR-L2, DEC-107 |
| Visitor: public scheduled only; timezone labeled; no writes or choice | BR-L3, BR-L9, AC-L15 |
| Owner on S-11: public and private; writes as on the existing Calendar | BR-L9, AC-L14 |
| S-11 does not call `GET /api/calendar` and does not reuse `CalendarForm` unchanged | Technical Design §6 |
| No sharing, teams, desktop search, dark mode, or theme switch | PRD later deliveries; DEC-079 has no theme surface |
| Public, private, skipped, choice required, and shared failures stay understandable without color alone | PRD; first-delivery constraint |
| New event in chrome while on S-11 still opens the session owner’s create page | DEC-100 |
| Search as a destination is in signed-in chrome | DEC-100 |
| Field edge stays inherited `#d8dfeb` until DEC-079 | DEC-106 |
| Q-S-03, DEC-023, DEC-038, DEC-079 remain open | PRD / decisions |

## 3. Taste constraints (supersedable by a later approved page set)

| Preference | Notes |
|---|---|
| Direction W / signed workspace is the Gate 1 visual authority | DEC-102 |
| Search is a fourth primary-nav item; S-11 is not in that nav | Placement and icon treatment are Taste. Presence of the destination is Scope (DEC-100). |
| S-10 and S-11 should feel like the same signed-in product as the running workspace, not a forked visual system | DEC-101 / DEC-102 |
| Light surfaces only; no theme switch invented | Brief Taste; PRD has no theme preference |
| Stroke magnifying-glass icon plus the word Search | PTS-C01 |
| Occurrence cards, indigo rail, violet action | Direction W / running workspace |

## 4. Plan delta applied

Applied to **PTS-006–PTS-009** in `docs/technical/personal-time/search/10-implementation-plan.md` on 2026-12-02 (DEC-108):

- Signed-in chrome includes Search as a fourth nav item (`/search`). `aria-current` on S-10 only. S-11 is not a rail item. Chrome New event stays the session owner’s create page.
- Owner and visitor `/u/:username` use that same chrome; Search is present and not current.
- First-delivery **page bodies and forms** still must not contain a search field. Shared signed-in chrome **may** include the Search nav item. Unsigned first-delivery pages still must not show Search.
- Visual system: `05-visual-design.md`, I-S01–I-S08, PTS-C01–PTS-C06, `12-page-specifications.md`, `tokens/design-tokens.json`. Map to existing `globals.css`. No token compiler. No Direction N. No unchanged `CalendarForm`. No S-01–S-09 redesign. DEC-106 / DEC-107 hold.
- PTS-001–PTS-005, PTS-010, API contracts, MySQL store, and `GET /api/calendar` owner-only are unchanged.

## 5. Implementation notes (when coding is separately authorized)

- Consume signed-workspace semantic/component tokens for S-10 and S-11; map to existing `apps/website/app/globals.css` custom properties. Do not add a token compiler.
- Recorded painting exceptions: timezone line 13px; card padding 18×20 (`component.card.padding` stays 24px); field max-width 420px and range input 180px; Show range on the second toolbar row.
- Unready Show range / Submit choice use the quiet face until required values exist. Owner Event / Series / This occurrence use `action-primary`. Empty location omits the location line.
- Compare runtime `/search` and `/u/:username` to Gate 1 / Stage 5 specimens during Coding & Testing. Stage 6 `apps/website` evidence is currently **NOT RUN**. Remaining-state narrow captures are **NOT RUN**. Owner skipped row is in HTML, not in an 800px frame.
- Field-edge 1.34:1 FAIL stays tracked (DEC-106). Do not record it as PASS.
- Q-S-03 stays open: send an explicit civil `from`/`to`; do not invent the product default.

## 6. Still not authorized

- Deployment, production host, mail provider
- PRD or Technical Design redesign beyond the approved PTS-006–PTS-009 presentation delta
- Closing Q-S-03, DEC-023, DEC-038, or DEC-079 by invention
- Sharing, teams, desktop search

## 7. Coding authorization

DEC-109 authorizes PTS-001–PTS-010 in `apps/api` and `apps/website`. Deployment remains unauthorized.
