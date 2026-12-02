# Implementation Readiness: Search and Username Calendar

- Stage: 8 — Implementation Readiness and User Approval
- Date: 2026-12-02
- Status: **APPROVED** by the user on 2026-12-02 (DEC-108). Approves §1 checks, §2 presentation acceptance, and §3 plan presentation delta for PTS-006–PTS-009. This approval does **not** authorize coding, `apps/` edits, dependency installs, or deployment. Stage 9 handoff: `15-handoff.md`.
- Package: S-10 `/search` and S-11 `/u/:username` under DEC-094–DEC-108. S-01–S-09 inherited; not redesigned. Direction W / Gate 2 tokens (DEC-102, DEC-103). Field edge DEC-106. No-match caption DEC-107.
- Product: `docs/product/06-prd-personal-time.md` next-website-delivery wording (DEC-095), DEC-096, DEC-097.
- Technical Design: `docs/technical/personal-time/search/` APPROVED (DEC-098), TD-PT-S1–TD-PT-S5.
- Plan: `docs/technical/personal-time/search/10-implementation-plan.md` APPROVED (DEC-099). §3 delta applied 2026-12-02 (DEC-108).
- Prior gates: Stage 6 `13-visual-validation.md`; Stage 7 `08-design-review.md` PASS with findings. Material re-reviews closed UX-PTS-REV-001–010, 013, 014. UX-PTS-REV-011 closed by this applied delta. UX-PTS-REV-012 remains optional.
- English is canonical. Translation: `14-implementation-readiness-zh.md`.
- Handoff: `15-handoff.md` (Stage 9). Design-system overview: `07-design-system.md`.

## 1. Checks

| Check | Result | Status |
|---|---|---|
| AC-L01 | F-S01 / S-10 / I-S01 / I-S08. PTS-C03 `q` (untrimmed), PTS-C02 Search, PTS-C04 rows or empty list, never email. Logged-out uses existing result. Username-then-nickname is the API (DEC-096). Plan: PTS-001, PTS-006, PTS-010. | PASS (trace) |
| AC-L02 | F-S02, F-S05 / S-10 empty list, S-11 `not_found` or `logged_out`. No retirement sentence. I-S02, I-S05. Plan: PTS-004, PTS-006, PTS-007, PTS-010. | PASS (trace) |
| AC-L03 | F-S04 / S-11 visitor / I-S04. Public fields in response timezone; private hidden. Inclusion is API overlap (DEC-097); no client `overlaps()`. Plan: PTS-003, PTS-007, PTS-010. | PASS (trace) |
| AC-L12 | Search sentences on S-10 (I-S01: `Sam` vs ` Sam `; username hit excludes nickname-only). Empty location omits the location line (DEC-105/applied REV-005). Timezone label on S-11 (PTS-C06). Logged-out deleted link: I-S05 / I-S08. Plan: PTS-001, PTS-003, PTS-006, PTS-007, PTS-010. | PASS (trace) |
| AC-L14 | F-S03 / S-11 owner / I-S03, I-S06, I-S07. Public and private, skipped, `choice_required` with two returned instants. Writes other than choice go to existing S-08. Fetch is `GET /api/calendars/:username`, not `GET /api/calendar`. Plan: PTS-002, PTS-008, PTS-010. | PASS (trace) |
| AC-L15 | F-S04 / visitor S-11 / I-S04, I-S07. No create, edit, delete, or choice on the viewed Calendar. Chrome New event still opens the session owner’s create page (DEC-100). Plan: PTS-003, PTS-004, PTS-007, PTS-010. | PASS (trace) |
| AC-P03 | Inherited S-07 / `GET /api/calendar` remains owner-only. This package does not redesign S-07. Plan: PTS-002, PTS-004, PTS-010. | PASS (inherited; not redesigned) |
| AC-L04–AC-L11, AC-L13 | Sharing, teams, desktop search. No destination in this slice. | PASS (out of scope) |
| Technical contracts | TD-PT-S1–S5: `GET /api/search?q=`; `GET /api/calendars/:username?from=&to=`; no `GET /api/calendar` on S-11; no unchanged `CalendarForm`; no client overlap filter; percent-encoded username; visitor omits `instants` / private; owner uses returned `instants` / `originalStart`. Aligns with PTS-001–PTS-009 behavior. | PASS |
| Tokens / components | `tokens/design-tokens.json` APPROVED (DEC-103); `tokenBaselineApproved` true; Direction W (DEC-102). PTS-C01–PTS-C06. Direction N unused. Map to existing `globals.css` custom properties at coding time; no token compiler. | PASS |
| States | Approved matrix in `10-design-tokens.md` §6. Unready Show range / Submit choice = quiet face. Empty/no-match = empty list. `choice_required` wash is owner-only. Danger unused on S-10/S-11. | PASS |
| Findings | UX-PTS-REV-001–010, 013, 014 closed (DEC-106, DEC-107). UX-PTS-REV-011 closed by the applied §3 delta (DEC-108). UX-PTS-REV-012 optional specimens remain unpainted (tracked, not blocking). | PASS (tracked) |
| Accessibility | DEC-079 remains OPEN. Package records visible labels, landmarks, `aria-current`, decorative rail icons, words for state/visibility, and design-time contrast in Stage 6. Field edge **1.34:1 FAIL** vs non-text 3:1 stays tracked (DEC-106), not PASS. Not a certified audit. | PASS (with DEC-079 and DEC-106 noted) |
| Rendered evidence (design specimens) | Stage 6 screenshots for S-10, S-11 owner/visitor, empty, waiting, no-match, empty range, `not_found`, `logged_out`, Gate 1 W, Gate 2 gallery. Contrast and brief-fit recorded. Evidence mode used for product frames. | PASS |
| Remaining-state narrow screenshots | Empty, no-match, waiting, empty range, owner, `not_found`, `logged_out`, Gate 1, gallery at 390×844: **NOT RUN**. Owner skipped row is in HTML, not in an 800px frame. | NOT RUN (tracked) |
| `apps/website` runtime visual evidence | `/search` and `/u/:username` in the running app: **NOT RUN** until coding authorization. Belongs to Coding & Testing. | NOT RUN (tracked) |
| Plan alignment | Behavior tasks PTS-001–PTS-010 already APPROVED (DEC-099). Chrome Search (DEC-100), PTS-009 shared-nav exception, and the approved visual system applied to PTS-006–PTS-009 (DEC-108). Q-S-03 stays open. | PASS (DEC-108) |

## 2. Presentation accepted (DEC-108)

- S-10 and S-11 painting and components as in `05-visual-design.md`, `11-component-specifications.md`, `12-page-specifications.md`, and `tokens/design-tokens.json` (`visualDirection`: `signed-workspace`).
- Interactions I-S01–I-S08 as in `06-interaction-specifications.md`.
- Signed-in chrome: Calendar, **Search**, New event, Account (PTS-C01, DEC-100). Search is `aria-current` on S-10 only. S-11 is not a rail item.
- No email, no trim of `q`, no `CalendarForm` unchanged, no `GET /api/calendar` for S-11 occurrence data, no client overlap filter, no sharing/team/desktop-search UI.
- Empty and no-match are empty lists. No “q as entered” product sentence (DEC-107).
- Field edge stays `#d8dfeb` (DEC-106) until DEC-079.
- Q-S-03, DEC-023, DEC-038, DEC-079 stay open. Specimens’ From/To dates are samples, not a product default.
- Scope vs Taste remain as recorded in `09-visual-references.md`. Search as a destination is Scope (DEC-100); rail placement and icon treatment are Taste.

This acceptance is **not** coding authorization.

## 3. Plan delta — applied (DEC-108)

Applied to PTS-006–PTS-009 in `docs/technical/personal-time/search/10-implementation-plan.md` on 2026-12-02 after Stage 8 approval (DEC-108). This closes UX-PTS-REV-011. It does not change API contracts, PTS-001–PTS-005, PTS-010 acceptance IDs, or coding authorization.

### 3.1 PTS-006 — Search in signed-in chrome

- Signed-in workspace chrome includes Search as a fourth primary-nav item linking to `/search`, with a stroke magnifying-glass icon and the word Search (PTS-C01).
- `aria-current` marks Search only while the destination is S-10.
- S-11 is not a persistent nav item.
- Chrome New event still opens the session owner’s `/events/new` (DEC-100), including while S-11 shows another username.

### 3.2 PTS-007 / PTS-008 — same chrome on `/u/:username`

- Owner and visitor `/u/:username` use the same signed-in chrome as PTS-006. Search is present and not current.
- Visual system and tokens for these pages follow this UI/UX package. Fetch contracts in the plan stay unchanged.

### 3.3 PTS-009 — first-delivery pages vs shared Search nav

- Keep the prohibition that first-delivery **page bodies and forms** (`/calendar`, `/login`, `/register`, `/account`, `/events`, recovery, verify, and their forms) must not contain a search field, search results, sharing, a team, or another-calendar action of their own.
- **Allow** `/search` in the **shared signed-in workspace chrome** (`Page` / primary nav) once this slice is implemented, so Calendar, New event, and Account show the Search nav item.
- Unsigned first-delivery pages still must not show Search.
- Keep forbidding sharing and team controls anywhere.
- Do not delete the first-delivery prohibition; narrow it as above so the suite can pass with `/search` and `/u/:username` present.

### 3.4 PTS-006–PTS-009 — visual system pointer

- Website tasks follow `docs/ui-ux/personal-time/search/`: `05-visual-design.md`, `06-interaction-specifications.md` (I-S01–I-S08), `11-component-specifications.md` (PTS-C01–PTS-C06), `12-page-specifications.md`, and `tokens/design-tokens.json`.
- Map those tokens to **existing** `apps/website/app/globals.css` custom properties. Do **not** add a token compiler or a new styling dependency.
- Do **not** reuse `CalendarForm` unchanged. Do **not** use Direction N. Do **not** import desktop or historical Agenda token JSON as this slice’s source.
- Do **not** redesign S-01–S-09 painting in this slice.
- Q-S-03 stays open: send an explicit civil `from`/`to`; do not invent the product default.
- No-match does not paint a “q as entered” sentence (DEC-107). Field edge stays the inherited value (DEC-106).

**Not changed by this delta:** PTS-001–PTS-005, PTS-010 scope, API contracts, MySQL store, `GET /api/calendar` owner-only, coding authorization rules.

**Disposition:** Applied 2026-12-02 (DEC-108). Still not coding authorization.

## 4. After Stage 8 approval

| Item | Status |
|---|---|
| Apply §3 to `docs/technical/personal-time/search/10-implementation-plan.md` | Applied 2026-12-02 (DEC-108) |
| Stage 9 handoff | `15-handoff.md` (+zh); `07-design-system.md` (+zh) |
| Coding | Still requires **separate** explicit authorization |
| `apps/website` runtime screenshots | NOT RUN until coding |
| Q-S-03 / DEC-023 / DEC-038 / DEC-079 | Remain open |
| UX-PTS-REV-012 optional specimens | Remain optional |

## 5. Gate record

| Item | Outcome |
|---|---|
| Stage 8 readiness (§1–§2) | Approved 2026-12-02 (DEC-108) |
| Plan delta (§3) | Approved and applied 2026-12-02 (DEC-108) |
| Coding | NOT AUTHORIZED |
