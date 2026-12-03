# Technical Requirements: Search and Username Personal Calendar

- Stage: 1 — Technical Requirements Baseline
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. This approval does not authorize application code.
- Product authority: `docs/product/06-prd-personal-time.md` (DEC-094 wording APPROVED by DEC-095)
- Input: `docs/technical/personal-time/search/00-repository-analysis.md`
- This document does not change the PRD. It does not replace `docs/technical/personal-time/01-technical-requirements.md`.

This slice does not invent user-visible behavior. Sharing links, teams, and desktop search stay out of scope.

## 1. Boundaries

| Boundary | Responsibility | This slice |
|---|---|---|
| Website | Collects search text. Opens `/u/:username`. Renders API bodies. Does not decide who matches or which Events are visible. | Yes |
| API | Enforces login, whole-value search, owner versus visitor Calendar reads, and Event write ownership. | Yes |
| Existing owner Calendar | `GET /api/calendar` remains the session owner's Calendar only. | Unchanged |
| Event writes | Existing `/api/events` routes remain creator-only. | Unchanged |
| Store | Existing `accounts`, `retired_usernames`, `calendars`, `events`, and series tables. No search table. | Reuse |
| Desktop | Stays first-delivery pages. | Out of scope |
| Sharing and teams | Confirmed later. | Out of scope |

## 2. Traceability

| Requirement | Criteria | Technical capability | Data and interface | Verification |
|---|---|---|---|---|
| BR-L1, DEC-096 | AC-L01, AC-L12 | A logged-in session may search. One `q` uses two whole-value matchers in order. If `q` equals a username, return that one verified account and do not add nickname matches. If it equals no username, return every verified account whose stored nickname equals `q`. Equality is the same comparison as the unique username index, and the same comparison for nickname. It does not trim the query. It does not match a substring. It does not return email. Missing or empty `q` returns an empty list. All-space `q` is treated as empty. Query ` Sam ` is a real query and does not match stored `Sam`. No-match does not say whether a username never existed or was retired. Logged-out is `logged_out` and lists nobody, including for unknown and retired usernames. | `GET /api/search?q=`. Response accounts contain `username` and `nickname` only. Search reads only verified accounts (`verified_at` is not null). Authenticate before lookup. | Username hit excludes nickname-only accounts with the same text. Nickname hits when no username equals `q`, including trimmed storage `Sam` versus query ` Sam `. Empty query, unknown query, retired username, logged-out. |
| BR-L2 | AC-L02, AC-L12 | After deletion the account row is gone. Search finds nobody. `GET /api/calendars/:username` for that username, and for a username that never existed, returns no Calendar and no Event. A new account that reuses the email has a different username. Logged-out still cannot open a Calendar. | No extra retired-versus-unknown result. Unverified registrations are not search hits and have no personal Calendar until verification. | Delete then search and open the old username. Re-register the email. Logged-out open of the old username. |
| BR-L3, DEC-097 | AC-L03, AC-L12, AC-L15 | A logged-in visitor who opens another username sees only public scheduled occurrences. Fields: title, absolute start and end, location, description, username, current nickname. Empty location or description stays empty. Email is absent. Private occurrences are omitted. The response names the viewer's current calendar timezone. Instants are not rewritten. The website formats those instants in that timezone and shows the timezone name. `from`/`to` are the viewer's civil dates. An occurrence is included when its absolute interval overlaps that range. Expansion still uses the path owner's snapshot timezone. Logged-out is `logged_out` before any username lookup. | `GET /api/calendars/:username?from=&to=`. Resolve `:username` to that verified account; load that account's Calendar and snapshot; then project. Visitor filter is `visibility = public`, `state = scheduled`, and absolute overlap of the viewer window. | Two accounts. Public visible, private absent, no email, viewer timezone present, logged-out empty. NY 1 March 23:00 is visible on Tokyo 2 March. |
| BR-L9 | AC-L14, AC-L15 | The username address is a website route that includes the username. The owner session on that address receives the same Calendar content as `GET /api/calendar` for that range, including private Events and creator states, and may use the existing Event write routes. A visitor session cannot create, change, or delete, and cannot choose a doubled start. Existing Event writes already return `not_found` when `creator_account_id` differs. | Owner: full occurrence list. Visitor: public scheduled only; no `choice_required` rows. Website owner view may call existing write routes. Visitor view does not offer them; the API still rejects them. | Owner opens own username and edits. Visitor opens it, sees public only, write and choice return `not_found`. |
| BR-P2 (preserve) | AC-P03 | `GET /api/calendar` still ignores any other account identifier and still returns only the session owner's Calendar. | No new query parameter on that route. | Existing calendar test remains: another cookie receives its own empty-or-own Calendar, not the owner's Events. |

## 3. Server invariants

These follow the PRD. They are not new product rules.

- Login is required for search and for opening a username Calendar. Hiding a website control is not the control.
- Search and public Calendar bodies never include email, password, or proof material.
- A private Event is omitted from a visitor read. Its id, title, and times are not present, so its existence is not revealed.
- Event writes stay creator-owned. This slice adds no write route that accepts another account's Event.
- First-delivery owner Calendar and Event contracts stay in force.
- Sharing-link and team routes are not registered.

## 4. Open technical questions

These are not product decisions. The PRD already leaves the product items open.

| Item | Why it is open |
|---|---|
| Session length | DEC-038. This slice reuses TD-PT-3. |
| Username character set and length | DEC-023. Search matches the stored username as stored. |
| Performance and accessibility | DEC-079. No target is a requirement. |
| Mail provider and production host | Unchanged from the first-delivery design. |

Technical choices for this slice (path shape, visitor occurrence filter, collation equality, logged-out ordering) are recorded in `02-architecture.md` and `technical-decisions/log.md`. One-search precedence is DEC-096. Visitor date-range overlap is DEC-097.

## 5. Coverage

This slice: AC-L01, AC-L02, AC-L03, AC-L12, AC-L14, AC-L15.

Not this slice: AC-L04 through AC-L11 (sharing and teams), AC-L13 (desktop).
