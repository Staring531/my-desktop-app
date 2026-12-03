# Screen Inventory: Search and Username Calendar

- Stage: 1 — Information Architecture, User Flows, and Screen Inventory
- Date: 2026-12-02
- Status: Accepted by the user on 2026-12-02 with the structural baseline (DEC-100). S-10 and S-11 replace Stage 0 candidates C-S10 and C-S11. This acceptance is not a wireframe, a visual design, or authorization to write application code.
- No layout, color, type size, or component measurement is specified.
- This file does not replace `docs/ui-ux/personal-time/03-screen-inventory.md`.

## 1. Surfaces

| ID | Surface | Actor | Entry | Exit | Purpose | States the page can show | Trace |
|---|---|---|---|---|---|---|---|
| S-10 | Search | Verified user in this session | `/search` from signed-in chrome or a typed path | S-11 from a result row, or S-10 unchanged | Submit `q` without trimming and show `accounts` | Ready, `ok` with rows, `ok` empty list, `logged_out`, `operation_failed` | F-S01, F-S02, F-S05. AC-L01, AC-L02, AC-L12 |
| S-11 | Username personal calendar | Owner of that username, or another logged-in user | `/u/:username` from a result, a typed address, or a link | S-08 for owner writes other than choice; `logged_out`; `not_found` | Show one `from`/`to` body from the username route | Owner body, visitor public scheduled, empty range, `choice_required` (owner only), `skipped` (owner only), `save_rejected`, `not_found`, `logged_out`, `operation_failed` | F-S02 through F-S05. AC-L02, AC-L03, AC-L12, AC-L14, AC-L15 |

S-01 through S-09 stay as in the first-delivery inventory. S-11 owner versus visitor are states of one surface. They are not extra screens.

S-04 already shows `logged_out` when a guarded first-delivery destination is opened without a session. S-10 and S-11 use that same logged-out result. They do not add a search-specific unsigned page.

Owner doubled-start choice is a state of S-11. Visitor S-11 has no choice state. Confirming delete remains a state of S-08, not of S-11.

## 2. Commands each surface may send

| Surface | May send | Must not send |
|---|---|---|
| S-10 | `GET /api/search?q=` with `q` as entered | A trimmed `q`. Email. `GET /api/calendar`. A username lookup that is not this search |
| S-11 | `GET /api/calendars/:username?from=&to=` with civil dates. Owner only: `POST /api/events/:id/choices` with one returned instant | `GET /api/calendar`. A client overlap filter. Visitor create, edit, delete, or choice on the viewed Calendar |
| S-08 reached from S-11 owner | Existing Event save, detach, occurrence delete, Event delete | A write against another person's Event id from a visitor session (API is `not_found`; the visitor surface does not offer it) |
| S-07 | Unchanged first-delivery Calendar read | This slice does not add search or username-calendar calls to S-07 |

## 3. Acceptance criteria with no extra screen of their own

| Criteria | Where the behavior is visible | Why there is no extra screen |
|---|---|---|
| AC-L01 empty / ` Sam ` / no-match | S-10 empty list | Same surface as a successful list |
| AC-L12 timezone label and empty location | S-11 visitor row | Fields on the occurrence, not a page |
| AC-L14 owner writes | S-11 choice, then existing S-08 | First-delivery Event destination reused |
| AC-P03 preserve | S-07 / `GET /api/calendar` | Unchanged first-delivery surface |
| AC-L04 – AC-L11, AC-L13 | Nowhere in this slice | Sharing, teams, and desktop. No destination |

## 4. Not in this inventory

| Item | Disposition |
|---|---|
| C-S10 and C-S11 from Stage 0 | Replaced by S-10 and S-11 |
| Sharing link, team, desktop search | No surface |
| Email on a result or a public Event | Forbidden field, not a screen |
| Initial civil range on S-11 | Not chosen. Q-S-03 stays open. S-11 still requires an explicit range |
| Visual system, tokens, wireframes | Later stages. PTS-006 through PTS-009 remain unchanged |

## 5. Trace from the PRD flows

| PRD flow | Flows here | Screens |
|---|---|---|
| Search people | F-S01, F-S02, F-S05 | S-10, then S-11 |
| Own username address | F-S03 | S-11 owner, S-08 |
| Other person's public Calendar | F-S04, F-S05 | S-11 visitor |
| First-delivery own Calendar | F-06 (unchanged) | S-07 |
