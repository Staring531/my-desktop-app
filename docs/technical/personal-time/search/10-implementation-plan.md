# Implementation Plan: Personal Time Search and Username Calendar

- Stage: 6 — Implementation Planning
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02 as the search-slice implementation baseline (DEC-099). Presentation delta for PTS-006–PTS-009 applied 2026-12-02 after UI/UX Stage 8 approval (DEC-108). This approval does not authorize application code, package installation, CI changes, deletion of application code, deployment, or a production host.
- Product authority: `docs/product/06-prd-personal-time.md` next-website-delivery wording in section 2, BR-L1, BR-L2, BR-L3, and BR-L9, APPROVED (DEC-095, 2026-12-02). One-search precedence is DEC-096. Visitor date-range overlap is DEC-097. Version 0.1 of the rest of that PRD remains approved (DEC-080).
- Design authority: `docs/technical/personal-time/search/00-repository-analysis.md` through `09-test-strategy.md` and `docs/technical/personal-time/search/technical-decisions/log.md`, APPROVED by the user on 2026-12-02 (DEC-098), including TD-PT-S1 through TD-PT-S5.
- Review disposition: `docs/technical/personal-time/search/reviews/architecture-review.md` records TDR-REV-001 through TDR-REV-007 as closed or addressed (TDR-REV-001 and TDR-REV-002 closed by DEC-096 and DEC-097). `docs/technical/personal-time/search/reviews/technical-design-review.md` records TDR-REV-001 through TDR-REV-009 and re-review TDR-REV-001 and TDR-REV-002 as addressed. This plan implements that approved text.
- This document does not change the PRD or the Technical Design. It does not replace `docs/technical/personal-time/10-implementation-plan.md`, which remains the server/website first-delivery plan, or `docs/technical/personal-time/desktop/10-implementation-plan.md`, which remains the desktop plan.

## Approval record

- The personal-time PRD remains APPROVED. Version 0.1. DEC-080 records the first-delivery approval. DEC-095 records the user's approval of the DEC-094 next-website-delivery wording on 2026-12-02, including BR-L9, AC-L14, and AC-L15. DEC-096 and DEC-097 record the search-order and visitor-window rules. No PRD quality audit reviewed those revisions.
- The user explicitly approved the complete search-slice technical design on 2026-12-02. DEC-098 records that approval. TD-PT-S1 through TD-PT-S5 remain confirmed. Architecture and detailed-design findings listed above remain addressed.
- The user explicitly confirmed this implementation plan on 2026-12-02. DEC-099 records that confirmation. The confirmation accepts PTS-001 through PTS-010, the dependencies in section 3, the milestones in section 5, the open items in section 6, the risks in section 7, and the deferred work in section 8. It does not change the PRD or the Technical Design, and it does not authorize application code.
- On 2026-12-02 the user approved UI/UX Stage 8 and the presentation delta in `docs/ui-ux/personal-time/search/14-implementation-readiness.md` §3 (DEC-108). That delta adds Search to signed-in chrome, uses the same chrome on `/u/:username`, narrows PTS-009 so first-delivery **page bodies** stay search-free while shared chrome may include Search, and points PTS-006–PTS-009 at the search-slice UI/UX package. It does not change API contracts, PTS-001–PTS-005, PTS-010 acceptance IDs, or coding authorization.
- Coding still requires a separate authorization after UI/UX Stage 9 handoff. Website tasks implement the approved technical contracts (routes, fetch, no `CalendarForm` reuse, timezone label) and the DEC-108 presentation. They may reuse first-delivery website components already in `apps/website` without redesigning S-01–S-09 painting.
- Observed code at planning time: `apps/api/src/app.module.ts` registers Health, Registrations, Sessions, Recoveries, Account, Calendar, and Events. There is no Search controller. `GET /api/calendar` in `apps/api/src/calendar/` loads the session owner's Calendar only. Event writes require `creator_account_id` to equal the session account. The running store is MySQL via `apps/api/src/db/connection.ts` (`mysql2/promise`). First-delivery tables already exist; this slice adds no table. `apps/website` has no `/search` or `/u/:username` route. `apps/website/components/forms.test.tsx` currently forbids `/search` in concatenated first-delivery `app/` and `components/` source. `CalendarForm` fetches `GET /api/calendar`. This planning stage changes none of those files.

## 1. Epics

The default order is PTS-001 through PTS-010. A later task starts after the tasks it lists as prerequisites. Section 3 names the only parallel splits.

| Epic | Tasks | Approved work |
|---|---|---|
| E1 Search API | PTS-001 | `GET /api/search?q=`: authenticate first; username equality then nickname equality (DEC-096); verified accounts only; no email; empty, all-space, and no-trim rules. |
| E2 Username Calendar API | PTS-002 – PTS-003 | `GET /api/calendars/:username?from=&to=`: path-account snapshot; owner first-delivery occurrence plus username/nickname; visitor projection (DEC-097, TD-PT-S5). `GET /api/calendar` stays unchanged. |
| E3 Auth, races, and logs | PTS-004 – PTS-005 | Logged-out versus `not_found` enumeration, unverified as unknown, deletion and nickname races, visitor write ownership, AC-P03 preserve, and operation logs that never record `q`, email, or nickname. |
| E4 Website pages | PTS-006 – PTS-009 | New `/search` and `/u/:username`. Visitor is read-only with a timezone label. Owner uses instants from the username-route body. Signed-in chrome includes Search (DEC-100, DEC-108). First-delivery **page bodies and forms** stay without a search field; shared signed-in chrome may include the Search nav item. |
| E5 Acceptance gate | PTS-010 | Typecheck, lint, and tests for AC-L01, AC-L02, AC-L03, AC-L12, AC-L14, AC-L15, and preserved AC-P03. |

Sharing, teams, desktop search, a production host, session lifetime, password policy, and a PostgreSQL migration are out of this plan.

## 2. Task rules

Every task is limited to the approved search-slice design and the next-website-delivery PRD rules. A task is done only when its verification passes and its done criteria hold.

The API is the authority for search matching, owner versus visitor visibility, and Event write ownership. The website displays the API result. It does not decide who matches, which Events are visible, or whether two intervals overlap.

Tests follow `docs/technical/personal-time/search/09-test-strategy.md`. They assert the HTTP result and the MySQL rows. Website tests stub the API body and assert what the page shows. They do not calculate a second match list or a second overlap. First-delivery proofs of AC-P01 through AC-P40 stay in the earlier personal-time suite. This plan does not weaken `GET /api/calendar` owner-only tests.

Design references point at `docs/technical/personal-time/search/`. TD-PT-S1 through TD-PT-S5 are in `docs/technical/personal-time/search/technical-decisions/log.md`.

The running store is MySQL (`apps/api` `mysql2`). No task migrates to PostgreSQL. No task creates a required new table. An optional non-unique nickname index is not required.

Package installs, application code, and test changes belong to these tasks and wait for a separate implementation authorization. This plan does not perform them. No new package is required by the approved design.

## 3. Dependencies and parallel work

| Task | Needs first | May proceed beside |
|---|---|---|
| PTS-001 | None | PTS-002. Search and the username route are separate modules. |
| PTS-002 | None | PTS-001. Owner username read must not change `GET /api/calendar`. |
| PTS-003 | PTS-002 | PTS-001. Visitor projection filters the path snapshot from PTS-002. |
| PTS-004 | PTS-001, PTS-002, PTS-003 | PTS-005. Enumeration and races need both routes and the visitor projection. |
| PTS-005 | PTS-001, PTS-002 | PTS-003 and PTS-004. The log helper can attach once the operations exist; visitor versus owner share `read-calendar-username`. |
| PTS-006 | PTS-001 | PTS-002 through PTS-005. The search page waits only on the search API. |
| PTS-007 | PTS-003 | PTS-004, PTS-005, PTS-006. Visitor `/u/:username` needs the visitor body. |
| PTS-008 | PTS-002, PTS-007 | PTS-004, PTS-005, PTS-006. The owner view is the same route after the visitor read-only page exists. |
| PTS-009 | PTS-006, PTS-007, PTS-008 | PTS-004 and PTS-005. First-delivery source checks must see the new routes before they are narrowed. |
| PTS-010 | PTS-001 through PTS-009 | None. |

Integration boundaries:

- API tests boot the NestJS app and read MySQL. They do not launch Electron or the website.
- Website tests supply an API body and assert what the page shows. They do not recompute search matches, series expansion, or visitor overlap.
- No task imports `apps/desktop` or reads or writes `team-record.json`.
- No task adds a sharing-link or team route or page.
- No task adds desktop search. Desktop stays on the first website delivery (DEC-083, DEC-084).
- `GET /api/calendar` stays the session owner's Calendar. No task adds an account or username query parameter to that route.
- `PUT /api/events` without an id remains create on the session account. A visitor using it writes that visitor's own Calendar, not the owner's.
- Username Calendar loads `loadSnapshot` for the **path** account id, not the session id.
- No task selects a production host or a mail provider.
- No task redesigns S-01–S-09 painting. New pages implement technical contracts and the DEC-108 visual system. They may reuse existing first-delivery controls such as `TextField` without copying `CalendarForm` unchanged.

## 4. Tasks

### PTS-001 — Search API `GET /api/search`

- Epic: E1
- Scope: In `apps/api`, add `SearchController` / `SearchService` and register `GET /api/search?q=`. Authenticate with the existing TD-PT-3 session check before any lookup. Missing, unknown, wrong-secret, and ended cookies return `{ result: 'logged_out' }` with HTTP 401 and no `accounts` field, including when `q` would match a live, unknown, or retired username. After a session: missing `q` or `q=` (empty string) returns `{ result: 'ok', accounts: [] }`. If `q` is only U+0020 spaces, return the same empty list. Do not trim other queries. Query ` Sam ` is a real query. Select verified accounts (`verified_at IS NOT NULL`) where `username` equals `q` using the same comparison as the unique username index. If one row, return that one `{ username, nickname }` and stop. Otherwise select verified accounts where stored `nickname` equals `q`, same comparison, ordered by `username` ascending, and return those rows. Zero rows is still `ok` with `accounts: []`. JSON never includes email, password, or account id. Unexpected failure is `operation_failed`. Use the existing MySQL store. Create no search table. Do not add a required nickname index.
- Design: `05-application-design.md` section 2; `02-architecture.md` section 6; `06-security-and-access-control.md` sections 2, 3, and 6; TD-PT-S2; TD-PT-S4; DEC-096.
- PRD: BR-L1; AC-L01; AC-L12 search sentences; DEC-096.
- Prerequisites: None.
- Deliverables: The search route, its MySQL lookups, and API tests for the matching rules in this task.
- Verification: A logged-in search for a whole username returns that one account even when another verified account has that nickname. When no username equals `q` and stored nicknames equal `q`, every such account is returned without email, ordered by username. Nickname stored from ` Sam ` is found by `q=Sam` when no username equals `Sam`. `q= Sam `, empty `q`, missing `q`, all-space `q`, unknown text, and a retired username return `ok` with `accounts: []` and do not name retirement. Logged-out is `logged_out` with no `accounts` field for a live username, an unknown username, and a retired username. An unverified registration is not a hit. Substring text is not a hit.
- Done when: Those cases pass on MySQL and `GET /api/calendar` is unchanged.

### PTS-002 — Username Calendar owner read `GET /api/calendars/:username`

- Epic: E2
- Scope: Add `GET /api/calendars/:username?from=&to=` on Calendar without changing `CalendarController` `GET /api/calendar`. Authenticate first. Logged-out, including unknown and retired usernames, is `logged_out` with no Calendar and no Event. Parse `from` and `to` as `YYYY-MM-DD` with Temporal overflow reject, same as `GET /api/calendar`. Invalid dates return `save_rejected`. Resolve `:username` to a verified account that has a personal Calendar. Unknown, retired, unverified, or no Calendar share `{ result: 'not_found' }`, HTTP 404, no Calendar, no Event. Load **that** account's snapshot (`loadSnapshot` for the path account id, not the session id). When session `account_id` equals that owner: expand with `expandRange(snapshot, from, to)` as `GET /api/calendar`. The occurrence object is the first-delivery `Occurrence` (`state`, `visibility`, `title`, `location`, `description`, `displayName`, `date`, and when present `start`, `end`, `originalStart`, `instants`) plus owner `username` and `nickname`. Skipped and `choice_required` rows stay. A `choice_required` row still lists the two original instants. Scheduled series rows still include `originalStart` when the first-delivery mapper would. `timezone` is the owner's stored timezone. A session that is not the owner must not receive this owner occurrence set; visitor projection is PTS-003. Do not add a query parameter to `GET /api/calendar`.
- Design: `05-application-design.md` section 3; `02-architecture.md` sections 2 and 6; TD-PT-S2; TDR-REV-002 (detailed design, owner occurrence).
- PRD: BR-L9; AC-L14; preserves BR-P2 / AC-P03 on the existing owner route.
- Prerequisites: None.
- Deliverables: The username Calendar route for the owner session, path-account snapshot load, and API tests for the owner body. `GET /api/calendar` remains owner-only.
- Verification: The owner's cookie on `GET /api/calendars/:ownUsername` returns public and private occurrences, including skipped and `choice_required`. A `choice_required` row includes the two `instants`. `originalStart` is present when the first-delivery mapper would include it. Occurrences include owner `username` and `nickname` (`nickname` may be `null`). `timezone` is the owner's stored zone. Invalid `from`/`to` return `save_rejected`. Unverified, unknown, and retired usernames share `not_found` for a logged-in session. `GET /api/calendar` still ignores any other identifier and still returns only the session owner's Calendar. A non-owner session does not receive private Events, skipped rows, or `choice_required` rows from this task's owner mapper.
- Done when: The owner username-route body matches the first-delivery occurrence plus `username` and `nickname`, and existing `GET /api/calendar` tests still pass.

### PTS-003 — Visitor projection

- Epic: E2
- Scope: For `GET /api/calendars/:username` when session `account_id` differs from the path owner, apply the visitor projection in `05-application-design.md` section 4 and TD-PT-S5. Let `viewerZone` be the session account's stored timezone. Civil `from`/`to` are dates in `viewerZone`. Convert that closed civil range to an exclusive absolute window with the same midnight conversion as `windowBounds` in `expand.ts` (Temporal `toZonedDateTime` default `'compatible'`): `[start of from in viewerZone, start of the civil day after to in viewerZone)`. If `viewerZone` cannot be resolved, return `save_rejected`. None-repeating and detached rows (`snapshot.none`) are **not** passed through `expandRange`. Include a none row when `visibility = 'public'` and `[start, end)` shares a positive length with the viewer window. Series templates only: do not concatenate `expandRange` output with the none-row list. Compute `ownerFrom = civilDateOf(windowStart, ownerTimeZone)` and `ownerTo = civilDateOf` the last instant in `[windowStart, windowEnd)` in the owner timezone. Pad each by one owner civil day. Expand **series rows only** (`expandSeries`, or `expandRange` with `snapshot.none` emptied). Keep public `scheduled` series occurrences whose `[start, end)` shares a positive length with the viewer window. Union none-row hits and series hits. Each Event `id` appears at most once. Overlap means shared positive length; touching endpoints do not overlap. Set `occurrence.date` to the viewer's civil date of `start` in `viewerZone`. That date may fall outside `[from, to]` when only a later part of the interval overlaps the window. Do not rewrite `start` or `end`. Do not split one Event across days. Omit skipped, `choice_required`, and private rows, including their ids. Visitor occurrences have no `instants` and no `originalStart`. Success `timezone` is the viewer's stored calendar timezone. Email is absent. Empty location or description stays `""`.
- Design: `05-application-design.md` section 4; TD-PT-S5; DEC-097; detailed-design TDR-REV-001, TDR-REV-003, TDR-REV-004, TDR-REV-005 and re-review TDR-REV-001, TDR-REV-002.
- PRD: BR-L3; AC-L03; AC-L12 public-field sentences; AC-L15 visibility; DEC-097.
- Prerequisites: PTS-002.
- Deliverables: The visitor branch of the username Calendar read and its API tests.
- Verification: Two accounts. Visitor sees the public Event fields (title, absolute start and end, location, description, username, current nickname) and does not see the private Event, its id, or email. Owner America/New_York public start 2026-03-01 23:00 in that zone is returned when visitor Asia/Tokyo requests `from=2026-03-02&to=2026-03-02`. A public none Event from 2026-02-01T00:00Z to 2026-03-05T00:00Z is returned **once** (unique `id`) for visitor `from=2026-03-02&to=2026-03-02`. A public series occurrence at 23:00–23:30 on 2026-03-01 in `Etc/GMT+12` is returned when a visitor in `Pacific/Kiritimati` requests `from=2026-03-03&to=2026-03-03`. An overnight public Event that overlaps the last requested day may have `date` equal to the previous viewer civil date. Response `timezone` is the viewer's stored zone. Instants remain the stored UTC values. Visitor JSON has no `instants`, no `originalStart`, and no private id or title. Empty location stays `""`. Unresolvable visitor timezone returns `save_rejected`. Invalid or missing `from`/`to` return `save_rejected`.
- Done when: Those visitor cases pass, and the owner body from PTS-002 still includes skipped, `choice_required`, and private rows.

### PTS-004 — Auth, enumeration, and races

- Epic: E3
- Scope: Complete the security and consistency checks in `06-security-and-access-control.md` and `07-concurrency-and-consistency.md` that are not already the happy-path assertions of PTS-001 through PTS-003. Logged-out search and username Calendar do not differ for unknown versus retired usernames (`logged_out` first; never `not_found` without a session). After a session, unverified username Calendar is the same `not_found` body as unknown. Search versus deletion: if account deletion commits before the search statement, that username and nickname return nobody; a later username open is `not_found` with no Calendar and no Event; a new account that reuses the email has a different username. Nickname change that commits before search is the stored value the next search compares. Preserve AC-P03: `GET /api/calendar` with another account's cookie still returns that other account's Calendar, not the owner's Events. Visitor mutate or choose the **owner's Event id** (`PUT /api/events/:id`, `POST /api/events/:id/choices`, `POST /api/events/:id/detach`, deletes) returns `not_found` and writes nothing. `PUT /api/events` without an id still creates on the visitor's own Calendar and does not write the owner's Calendar. Logged-out open of a deleted account's old username is `logged_out`. This slice adds no write transaction.
- Design: `06-security-and-access-control.md` sections 2 through 6; `07-concurrency-and-consistency.md` sections 1 through 4; `05-application-design.md` section 5; `09-test-strategy.md` sections 1 and 2.
- PRD: AC-L02; AC-L12 logged-out deleted-link sentence; AC-L15 write sentences; AC-P03 preserve.
- Prerequisites: PTS-001, PTS-002, PTS-003.
- Deliverables: The remaining API tests for enumeration, deletion, nickname visibility, AC-P03, and visitor writes.
- Verification: Logged-out search of unknown and retired usernames share `logged_out` and have no `accounts`. Logged-out username Calendar of unknown, retired, and deleted usernames share `logged_out` and have no Calendar and no Event. Logged-in unverified username is `not_found`, same body as unknown. After deletion commits, search of that username or nickname returns nobody, and logged-in open of the old username is `not_found` with no Calendar and no Event. Re-registering the email uses a new username. A nickname `PATCH` that commits is the value the next search compares. Another cookie on `GET /api/calendar` still does not receive the first owner's Events. Visitor writes against the owner's Event id return `not_found`. Create without an id inserts on the visitor's Calendar only.
- Done when: Those cases pass, and first-delivery `GET /api/calendar` owner-only tests still pass.

### PTS-005 — Observability

- Epic: E3
- Scope: One log line per search or username-Calendar operation using the existing operation-log helper. Operation names are `search-people` and `read-calendar-username`. Each line includes the `result` string and the session account id when known. Never log `q`, email, or nickname. Omit the path username when the result is `logged_out`. After a session exists, `read-calendar-username` may include the path username as an explicit field on `formatOperationLog`, not as free text. Do not add a dashboard, response-time target, or DEC-079 metric.
- Design: `08-error-handling-and-observability.md` section 3; detailed-design TDR-REV-009.
- PRD: Supports BR-L1 and BR-L3 by keeping email and query text out of logs. No acceptance criterion is fully met in this task alone.
- Prerequisites: PTS-001, PTS-002.
- Deliverables: The log lines on the two new operations and tests that the forbidden fields are absent.
- Verification: A successful search log contains `search-people` and the `result` and does not contain `q`, email, or nickname. A logged-out username-Calendar log contains `read-calendar-username` and `logged_out` and does not contain the path username, `q`, email, or nickname. A logged-in username-Calendar log may include the path username as an explicit field and still omits `q`, email, and nickname.
- Done when: Those log assertions pass.

### PTS-006 — Website `/search` page

- Epic: E4
- Scope: In `apps/website`, add a new `/search` page. It is not a first-delivery form and must not reuse `CalendarForm`. Submit `q` without trimming. Call `GET /api/search?q=`. Render the returned `accounts`. Each row links to `/u/` plus the username as one percent-encoded path segment (`encodeURIComponent`). Empty list is empty, not an error sentence that names retirement. No-match does not paint a “q as entered” sentence (DEC-107). Logged-out: existing logged-out result, no accounts. The page does not compute a second match list. Signed-in workspace chrome includes Search as a fourth primary-nav item linking to `/search`, with a stroke magnifying-glass icon and the word Search (PTS-C01, DEC-100, DEC-108). `aria-current` marks Search only while the destination is S-10. S-11 is not a persistent nav item. Chrome New event still opens the session owner’s `/events/new` (DEC-100), including while S-11 shows another username. Presentation follows `docs/ui-ux/personal-time/search/` (`05-visual-design.md`, `06-interaction-specifications.md` I-S01–I-S08, `11-component-specifications.md` PTS-C01–PTS-C06, `12-page-specifications.md`, `tokens/design-tokens.json`). Map those tokens to existing `apps/website/app/globals.css` custom properties. Do not add a token compiler or a new styling dependency. Do not use Direction N. Do not import desktop or historical Agenda token JSON as this slice’s source. Do not redesign S-01–S-09 painting. Field edge stays the inherited value (DEC-106). Reuse existing first-delivery controls such as `TextField` if they already exist.
- Design: `05-application-design.md` section 6; `02-architecture.md` website bullets; TD-PT-S3; detailed-design TDR-REV-008; `docs/ui-ux/personal-time/search/` (DEC-108).
- PRD: BR-L1; AC-L01 and AC-L12 as shown through the page; BR-L9 search page.
- Prerequisites: PTS-001.
- Deliverables: The `/search` page and website tests that stub the search API body.
- Verification: A stubbed username hit renders that username and nickname and links to `/u/` plus `encodeURIComponent(username)`. A stubbed empty `accounts` list is empty and does not mention retirement. The page sends the typed `q` without trimming. A stubbed `logged_out` body shows the existing logged-out result and lists nobody. The page source does not import `CalendarForm` as the search UI and does not call `GET /api/calendar`.
- Done when: Those website tests pass. Opening a username that cannot be expressed as one path segment after encoding is `not_found` on `/u/:username` (PTS-007); search may still return that username string. DEC-023 stays open.

### PTS-007 — Website visitor `/u/:username`

- Epic: E4
- Scope: Add website `/u/:username`. It calls **only** `GET /api/calendars/:username?from=&to=` with civil dates. It must not call `GET /api/calendar`. It must not reuse `CalendarForm` unchanged. For a visitor session: send civil `from`/`to`; do not run a client `overlaps()` filter; render returned rows as-is, including a `date` that may fall outside the requested range; format `start`/`end` in the response `timezone` and show that timezone name; no create, edit, delete, or doubled-start control. Logged-out: `logged_out`, no Calendar. DEC-023 stays open: if a stored username cannot be expressed as one path segment after encoding, opening `/u/:username` is `not_found`, the same as unknown. Owner and visitor `/u/:username` use the same signed-in chrome as PTS-006. Search is present and not current. Chrome New event still opens the session owner’s `/events/new` (DEC-100). Q-S-03 stays open: send an explicit civil `from`/`to`; do not invent the product default. Presentation follows the same UI/UX package and `globals.css` mapping as PTS-006 (DEC-108). Reuse existing first-delivery controls only where they do not pull in owner write UI or `/api/calendar`.
- Design: `05-application-design.md` section 6; TD-PT-S3; TDR-REV-005 (architecture, timezone label); detailed-design TDR-REV-006; `docs/ui-ux/personal-time/search/` (DEC-108).
- PRD: BR-L3; BR-L9 visitor sentences; AC-L03; AC-L12 timezone-label sentence; AC-L15.
- Prerequisites: PTS-003.
- Deliverables: The `/u/:username` visitor view and website tests that stub the visitor API body.
- Verification: The page source does not call `GET /api/calendar` and does not import `CalendarForm` unchanged. A stubbed visitor body shows public scheduled occurrences and the returned timezone name, formatted from the returned instants, and does not show write or choice controls. The test does not apply a client overlap filter. A stubbed overnight `date` outside `[from, to]` is shown as returned. A stubbed `logged_out` body shows no Calendar. Sharing and team controls remain absent.
- Done when: Those visitor page checks pass.

### PTS-008 — Website owner `/u/:username`

- Epic: E4
- Scope: On the same `/u/:username` route, when the username-route body is the owner projection, allow choice and one-occurrence edit using `instants` and `originalStart` from **that** body, then existing Event write routes (`POST /api/events/:id/choices` and the existing Event save/delete/detach routes). The owner view uses the same signed-in chrome as PTS-006 (Search present and not current). It may share layout chrome with the owner Calendar, but it still fetches only the username route and must not call `GET /api/calendar`. Civil `from`/`to` match the API contract (not datetime-local overlap against `/api/calendar`). Do not invent a third instant. Do not reuse `CalendarForm` unchanged. Q-S-03 stays open. Presentation follows the same UI/UX package and `globals.css` mapping as PTS-006 (DEC-108).
- Design: `05-application-design.md` sections 5 and 6; BR-L9 owner sentences; detailed-design TDR-REV-002 (owner `instants`); `docs/ui-ux/personal-time/search/` (DEC-108).
- PRD: BR-L9; AC-L14.
- Prerequisites: PTS-002, PTS-007.
- Deliverables: The owner branch of `/u/:username` and website tests that stub the owner username-route body and the write/choice responses.
- Verification: A stubbed owner body with public and private Events, skipped rows, and a `choice_required` row is shown. Choosing one listed instant sends that civil date and that instant from the username-route body to `POST /api/events/:id/choices`. An owner edit uses `originalStart` / `instants` from that body and existing Event routes. The page still does not fetch `GET /api/calendar`. A stubbed successful write body is rendered as returned.
- Done when: Those owner page checks pass, and the visitor branch from PTS-007 still has no write controls.

### PTS-009 — First-delivery website tests keep search-forbidden on first-delivery pages

- Epic: E4
- Scope: Keep first-delivery tests that currently forbid `/search` in first-delivery page source on those first-delivery pages. Do not forbid the new `/search` and `/u` routes once this slice is implemented. The current check in `apps/website/components/forms.test.tsx` concatenates `app/` and `components/` and would fail as soon as `/search` exists. Narrow that check so first-delivery **page bodies and forms** (`/calendar`, `/login`, `/register`, `/account`, `/events`, recovery, verify, and their forms) still must not contain a search field, search results, sharing, a team, or another-calendar action of their own, while `/search` and `/u/:username` are allowed to exist. **Allow** `/search` in the **shared signed-in workspace chrome** (`Page` / primary nav) once this slice is implemented, so Calendar, New event, and Account show the Search nav item (DEC-100, DEC-108). Unsigned first-delivery pages still must not show Search. Keep forbidding sharing and team controls anywhere. Do not delete the first-delivery prohibition; narrow it as above so the suite can pass with `/search` and `/u/:username` present. Presentation of the shared chrome follows the same UI/UX package as PTS-006.
- Design: `09-test-strategy.md` section 3.
- PRD: BR-L9 next-website-delivery split; first-delivery pages stay without search (DEC-016 / first-delivery application design). Desktop remains without search (DEC-083).
- Prerequisites: PTS-006, PTS-007, PTS-008.
- Deliverables: The adjusted first-delivery source check and confirmation that new-route tests cover `/search` and `/u/:username`.
- Verification: First-delivery **page bodies and forms** still fail the suite if they gain a search field, search results, sharing, team, or other-calendar actions of their own. Shared signed-in chrome (`Page` / primary nav) may include `/search` without failing. Unsigned first-delivery pages still fail if they show Search. The suite passes with the new `/search` and `/u/:username` files present. `/u/:username` source still does not call `GET /api/calendar` and still does not import `CalendarForm` unchanged.
- Done when: Those scoped source checks pass together with PTS-006 through PTS-008.

### PTS-010 — Acceptance gate

- Epic: E5
- Scope: Map AC-L01, AC-L02, AC-L03, AC-L12, AC-L14, AC-L15, and preserved AC-P03 onto PTS-001 through PTS-009. Record one run of `pnpm test`, `pnpm typecheck`, and `pnpm lint` after those tests exist. Run `pnpm build` where the repository already uses it as a quality command; do not add a new CI host or database. Do not remove unrelated package flags. Do not select a production host, a mail provider, or a deployment. Do not migrate MySQL to PostgreSQL.
- Design: `09-test-strategy.md` sections 1, 4, and 5; repository root `pnpm test`, `pnpm typecheck`, and `pnpm lint`.
- PRD: AC-L01, AC-L02, AC-L03, AC-L12, AC-L14, AC-L15; AC-P03 preserve.
- Prerequisites: PTS-001 through PTS-009.
- Deliverables: The acceptance mapping and one recorded command run during implementation (not during this planning stage).
- Verification: The search-slice checks in `09-test-strategy.md` pass, including DEC-096 username-then-nickname, DEC-097 visitor overlap, unique visitor `id`, no visitor `instants`, logged-out versus `not_found`, and AC-P03 on `GET /api/calendar`. `pnpm test`, `pnpm typecheck`, and `pnpm lint` complete with those tests included. Section 6 stays unresolved. No production host was selected. AC-L04 through AC-L11 and AC-L13 have no test in this run.
- Done when: Those commands and checks pass, and this plan still does not authorize deployment.

## 5. Milestones

| Milestone | Tasks | Exit |
|---|---|---|
| M1 Search people | PTS-001 | Logged-in `GET /api/search` matches username first, else nickname, with empty/all-space/no-trim rules and no email. |
| M2 Username Calendar reads | PTS-002 – PTS-003 | Owner username read matches first-delivery occurrence plus username/nickname. Visitor projection follows TD-PT-S5. `GET /api/calendar` is unchanged. |
| M3 Auth and logs | PTS-004 – PTS-005 | Enumeration, deletion, nickname, visitor writes, and AC-P03 pass. Logs omit `q`, email, and nickname. |
| M4 Website surfaces | PTS-006 – PTS-009 | `/search` and `/u/:username` exist with the approved fetch contracts and signed-in Search chrome (DEC-108). First-delivery page bodies still forbid a search field; shared chrome may include Search. |
| M5 Search-slice gate | PTS-010 | Typecheck, lint, and tests cover AC-L01, AC-L02, AC-L03, AC-L12, AC-L14, AC-L15, and preserved AC-P03. |

## 6. Open items this plan does not decide

No task may choose these. They stay unresolved.

| Item | Why it stays open | What implementation does |
|---|---|---|
| DEC-023: username characters and length, password composition, proof lifetimes, changing the account email | The PRD leaves them open. Search matches the stored username as stored. | Store and match the submitted username. Percent-encode the path segment. If a stored username cannot be one path segment after encoding, `/u/:username` is `not_found`. Add no character policy. |
| DEC-038 session length | The PRD sets no length. TD-PT-3 and this slice add no duration. | Reuse the existing cookie. Add no lifetime task. |
| DEC-079 performance, availability, and accessibility | The PRD sets no target. An optional nickname index is not a product requirement. | Add no response-time, availability, accessibility, dashboard, or required index task. |
| Mail provider and database hosting | Unchanged from the first-delivery design. Architecture leaves both unselected. | Use the running MySQL store and the existing mail double. Add no provider package and no deployment task. |
| Production website host | Unauthorized by DEC-095, DEC-098, and this plan. | Add no production-host task. |
| UI/UX visual system for `/search` and `/u/:username` | Approved (DEC-102, DEC-103, DEC-105, DEC-108). Coding still unauthorized. | Follow `docs/ui-ux/personal-time/search/` and map tokens to existing `globals.css`. Do not add a token compiler. Do not redesign S-01–S-09. |

No product decision is required to execute this plan if the approved design remains unchanged.

## 7. Risks

| Risk | Why it matters | Plan response |
|---|---|---|
| Changing `GET /api/calendar` to accept another identifier | Would break BR-P2 / AC-P03 and mix first-delivery with this slice. | TD-PT-S2. PTS-002 and PTS-004 keep that route owner-only and preserve its tests. |
| Reusing `CalendarForm` on `/u/:username` | That form fetches `/api/calendar`, applies a second `overlaps()` filter, shows raw ISO instants, and offers choice/edit to a visitor. | PTS-007 and PTS-008 forbid unchanged reuse. PTS-009 asserts the new page does not call `/api/calendar`. |
| Concatenating full `expandRange` with none-row overlap | Would duplicate none Events or miss in-progress public Events (TD-PT-S5). | PTS-003 takes none rows from the full snapshot and expands series only, with owner-zone `from`/`to` then ±1 owner day. |
| Treating visitor `from`/`to` as owner civil dates | Tokyo 2 March would miss a New York 1 March 23:00 public Event. | DEC-097 / TD-PT-S5. PTS-003 asserts the named timezone cases. |
| Returning `instants` or private ids to a visitor | Would reveal creator workflow or private Event existence. | PTS-003 omits those fields. PTS-004 asserts visitor JSON has no private title or id. |
| Logging `q`, email, or nickname | Would store search text and identity material. | PTS-005 forbids those fields. |
| Narrowing the first-delivery search-forbidden test out of existence | First-delivery **page bodies** could gain a search field, or shared chrome Search would be blocked. | PTS-009 keeps the prohibition on first-delivery page bodies and unsigned pages, allows `/search` and `/u`, and allows Search in shared signed-in chrome (DEC-108). |
| Migrating this slice to PostgreSQL or adding a search table | Would reopen TD-PT-2 and exceed approved persistence. | TD-PT-S1. Running store stays MySQL. No new table. Optional nickname index is not required. |
| Visitor `PUT /api/events` without an id writing the owner's Calendar | Would violate creator-only writes. | PTS-004 asserts create-without-id is the visitor's own Calendar. |
| Assuming plan approval authorizes coding | Lifecycle rules require plan confirmation, UI/UX, and a separate coding authorization. | DEC-099 confirms the plan. DEC-108 approves UI/UX Stage 8 and the presentation delta. Section 11 still forbids coding. |

## 8. Deferred and out-of-scope work

These are confirmed later or explicitly excluded. They are not tasks here.

| Later or excluded work | Criteria / note | When |
|---|---|---|
| Sharing links | AC-L04, AC-L11; BR-L4 | After this website delivery |
| Teams, invitations, and team Calendars | AC-L05 through AC-L11; BR-L5 through BR-L8 | After this website delivery; DEC-021 remains confirmed there |
| Desktop search or other-calendar in the desktop shell | AC-L13; DEC-083 / DEC-084 | Not in this slice. Desktop stays first-delivery pages |
| UI/UX visual system, tokens, and rendered screenshots for `/search` and `/u/:username` | Package approved (DEC-108). Runtime `apps/website` screenshots wait for coding. | After separate coding authorization |
| Production host / public deployment | Unauthorized by DEC-098 and this plan | Separate authorization |
| Session lifetime, password policy, proof lifetime | DEC-038, DEC-023 | Remain open |
| PostgreSQL migration | Running store is MySQL | Not a task |
| Server/website first-delivery plan edits | `docs/technical/personal-time/10-implementation-plan.md` | Left unchanged |
| Desktop plan edits | `docs/technical/personal-time/desktop/10-implementation-plan.md` | Left unchanged |

Cross-reference only: section 8 of `docs/technical/personal-time/10-implementation-plan.md` still lists deferred search and public Calendar written before DEC-095 and DEC-098. Search and username-calendar implementation planning now lives in this document. Prefer this file over that deferred row. This plan does not edit that earlier file. The desktop plan's exclusion of search remains in force.

## 9. Acceptance traceability

| Criteria or check | Tasks |
|---|---|
| AC-L01 / DEC-096 username-then-nickname search | PTS-001, PTS-006, PTS-010 |
| AC-L12 search sentences (`Sam` vs ` Sam `; username hit excludes nickname-only) | PTS-001, PTS-006, PTS-010 |
| AC-L02 deletion, old link, email reuse | PTS-004, PTS-010 |
| AC-L12 logged-out deleted-link sentence | PTS-004, PTS-007, PTS-010 |
| AC-L03 / DEC-097 visitor public Event in viewer timezone | PTS-003, PTS-007, PTS-010 |
| AC-L12 public fields, empty location, timezone label, unchanged instants | PTS-003, PTS-007, PTS-010 |
| AC-L14 owner username page full Calendar and writes | PTS-002, PTS-008, PTS-010 |
| AC-L15 visitor read-only; no choice on owner's Event | PTS-003, PTS-004, PTS-007, PTS-010 |
| AC-P03 preserve on `GET /api/calendar` | PTS-002, PTS-004, PTS-010 |
| Logged-out always before lookup | PTS-001, PTS-002, PTS-004 |
| Unverified username same `not_found` as unknown | PTS-002, PTS-004 |
| Unique visitor occurrence `id`; no visitor `instants` | PTS-003 |
| Operation logs omit `q`, email, nickname | PTS-005 |
| `/search` percent-encoded links; no `CalendarForm` | PTS-006 |
| `/u/:username` no `GET /api/calendar`; no unchanged `CalendarForm` | PTS-007, PTS-008, PTS-009 |
| First-delivery page bodies still forbid a search field; shared chrome may include Search | PTS-009 |
| Search-slice acceptance gate | PTS-010 |
| AC-L04 – AC-L11, AC-L13 | Deferred. No task. |

## 10. Definition of done

The search and username-calendar delivery is planned completely when all of the following hold:

- PTS-001 through PTS-010 are finished in the dependency order in section 3, including the parallel splits that section allows.
- The checks in `docs/technical/personal-time/search/09-test-strategy.md` pass, including AC-L01, AC-L02, AC-L03, AC-L12, AC-L14, AC-L15, and preserved AC-P03.
- `GET /api/search` authenticates first, uses username-then-nickname whole-value equality, returns no email, and treats empty, all-space, and ` Sam ` as specified.
- `GET /api/calendars/:username` loads the path account's snapshot. Owner receives first-delivery occurrences plus username/nickname, including `instants` and `originalStart`. Visitor receives public scheduled overlap only, with unique ids and no `instants`.
- `GET /api/calendar` remains owner-only. Visitor writes against the owner's Event id return `not_found`. Create without an id stays the session account's Calendar.
- Website `/search` and `/u/:username` exist. They do not reuse `CalendarForm` unchanged. Visitor `/u/:username` does not call `GET /api/calendar`, does not run a client overlap filter, and shows the returned timezone name. Signed-in chrome includes Search as specified in PTS-006 (DEC-108).
- No task has added sharing, teams, desktop search, a production host, a session length, a password rule, a search table, or a PostgreSQL migration.
- `apps/desktop` and `apps/admin` are unchanged by this plan.
- The user confirmed this implementation plan on 2026-12-02 (DEC-099) and the UI/UX Stage 8 presentation delta on 2026-12-02 (DEC-108). Writing application code still requires a separate coding authorization after Stage 9 handoff. Until that authorization, this document remains a plan only.

## 11. Authorization

This plan is APPROVED as the implementation baseline (DEC-099), with the PTS-006–PTS-009 presentation delta applied (DEC-108). Coding for PTS-001–PTS-010 is authorized (DEC-109). That authorization does not cover package installation beyond existing dependencies, CI host changes, deletion of unrelated application code, or deployment.
