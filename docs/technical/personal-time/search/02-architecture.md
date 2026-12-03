# Architecture Baseline: Search and Username Personal Calendar

- Stage: 2 — Architecture Baseline
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. This approval does not authorize application code.
- Product authority: `docs/product/06-prd-personal-time.md` (DEC-095)
- Inputs: `docs/technical/personal-time/search/00-repository-analysis.md`, `docs/technical/personal-time/search/01-technical-requirements.md`
- This document does not change the PRD and does not replace `docs/technical/personal-time/02-architecture.md`

## 1. Architecture style

**TD-PT-S1 (recommended): keep the first-delivery runtime. The Next.js website talks only to the NestJS API. The API owns search matching, Calendar visibility, and Event writes. MySQL remains the store. No new application, no new database, no search engine, no sharing or team module.**

Rationale:

- TD-PT-1 already selected `apps/website` and `apps/api` for personal time. This slice is the next website delivery of the same product.
- Username is already unique. Nickname is already stored trimmed. Expansion already exists. Visitor authorization can filter that expansion.
- A separate search service or table would store a second copy of identity the PRD does not require.

### Alternatives

| ID | Alternative | Why it is not the recommendation |
|---|---|---|
| ALT-S-1 | Add a search table or external search index | Whole-value equality on unique username and stored nickname does not need inverted indexes or a new aggregate. |
| ALT-S-2 | Put visibility rules only in the website | A visitor could call `/api/calendar` or Event writes directly. The first-delivery design already rejects that pattern. |
| ALT-S-3 | Reuse `GET /api/calendar` with an account or username query parameter | Existing tests and BR-P2 require that route to ignore another identifier and return the session owner's Calendar. Changing it would mix first-delivery and this slice. |
| ALT-S-4 | Desktop search in this slice | DEC-083 / DEC-084 keep desktop on the first website delivery. |

## 2. Runtime and module boundaries

```text
Browser (Next.js website)
  /search           → GET /api/search?q=
  /u/:username      → GET /api/calendars/:username?from=&to=
  owner on /u/:username also uses existing Event write routes
  existing /calendar stays GET /api/calendar (owner only)
        |
        | HTTP, untrusted, session cookie
        v
API (NestJS)
  SearchService     one q: username equality first, else nickname equality;
                    verified accounts only; DEC-096
  CalendarService   existing owner read unchanged (session snapshot only)
                    new username read: resolve :username to that verified account,
                    load that account's personal Calendar and snapshot, then
                    project owner (session account id equals that owner) versus
                    visitor (public scheduled only)
  EventService      existing creator-only writes unchanged
        |
        v
MySQL
  accounts, retired_usernames, calendars, events, series tables (existing)
```

- `apps/admin` stays unused.
- `apps/desktop` is not on this path.
- The website does not recompute search matches, overlap, or series expansion.

## 3. Technology choices

| Concern | Choice | Alternative not selected |
|---|---|---|
| Browser | Existing Next.js website | A new frontend |
| API | Existing NestJS service, new search module plus a username read on Calendar | A second HTTP stack |
| Store | Existing MySQL used by the API | PostgreSQL migration as part of this slice; a search index |
| Session | TD-PT-3 cookie | A public unauthenticated read |
| Search matching | Whole-value equality using the same comparison as the existing unique `accounts.username` index, and the same comparison for stored `nickname`. No BINARY extra policy. No prefix or contains match. | Prefix / contains match; a separate case policy |
| Username page path | Website `/u/:username` | Root `/:username`, which collides with `/calendar`, `/login`, `/account`, `/events`, `/register`, `/recovery`, `/verify` |

The running first delivery uses MySQL (`apps/api/src/db/connection.ts`). This slice does not migrate the store. TD-PT-2's PostgreSQL recommendation remains historical for the first-delivery design document.

## 4. Domain model

No new domain type. Existing concepts:

- **Verified account.** Search and username Calendar reads target a row with `verified_at` set. An unverified registration is not a search hit and has no personal Calendar until verification.
- **Username.** Unique among `accounts`. After deletion it exists only in `retired_usernames` and is not reassigned. The personal calendar address uses this value.
- **Nickname.** Optional, not unique, stored without outer whitespace. Search compares the query to that stored value, not to a trimmed copy of the query.
- **Personal Calendar.** One per verified account. The username address opens that Calendar. Owner versus visitor is a read projection of the same Calendar, not a second Calendar.
- **Occurrence.** Server-expanded. Owner sees scheduled, skipped, and `choice_required` at every visibility. Visitor sees only public scheduled occurrences. A skipped date and an unchosen doubled start are creator workflow, not public Event content.

## 5. Persistence direction

- No new table. No search document. No sharing-link table.
- Username lookup uses the existing unique index on `accounts.username`.
- Nickname equality may use a later non-unique index if implementation needs it. DEC-079 sets no performance target, so an index is optional, not a product requirement.
- Retirement stays the existing deletion transaction. Search and username reads observe committed rows only.
- Event rows, visibility, and expansion stay as in the first-delivery data design. This slice does not add a public-copy table.

## 6. Interface sketch (architecture level)

Detailed field lists belong in Stage 3. The baseline commits to these operations:

| Operation | Route | Session | Result |
|---|---|---|---|
| Search people | `GET /api/search?q=` | yes | Authenticate first. Logged-out, including unknown and retired usernames: `logged_out`, no accounts. After a session: `ok` with `accounts: [{ username, nickname }]`. Missing `q` or `q=` : empty `accounts`. Do not trim `q` before equality. All-space `q` is treated as empty because it cannot equal a stored nickname. Query ` Sam ` is not empty; it does not match stored `Sam`. No email. DEC-096: if `q` equals a username, return that one account; else return nickname equals `q`. |
| Read Calendar by username | `GET /api/calendars/:username?from=&to=` | yes | Authenticate first. Logged-out, including unknown and retired usernames: `logged_out`, no Calendar and no Event. After a session: resolve `:username` to a verified account; load **that** account's personal Calendar and snapshot; compare session `account_id` to that owner. Owner: same Calendar and occurrence set as `GET /api/calendar` for that range, plus owner username and nickname on each occurrence as needed for display. Visitor: public scheduled occurrences only; `timezone` is the viewer's stored calendar timezone; start and end stay absolute instants. The website formats those instants in that timezone and shows the timezone name. The API does not rewrite instants and does not re-expand in the viewer timezone. The current raw-ISO Calendar card is not a compliant visitor display. Visitor `from`/`to` are civil dates in the viewer's timezone. A public scheduled occurrence is included when its absolute interval overlaps that range (DEC-097). Expansion still uses the path owner's snapshot. Unknown, retired, or unverified username for a logged-in session: `not_found`, no Calendar, no Event, same body as each other. Invalid `from`/`to`: `save_rejected`. |
| Owner Event writes | Existing `/api/events` routes | yes | Unchanged. Visitor using those routes on the owner's Event receives `not_found`. |

Username equality and nickname equality are two server matchers on one `q`. DEC-096: if `q` equals a username, return that one account and do not add nickname matches. If it equals no username, return nickname matches. A username matcher never treats another person's nickname as a username hit.

Website:

- `/search` — logged-in search form. Results link to `/u/:username`.
- `/u/:username` — username personal calendar page. Owner: working Calendar (create, change, delete, doubled-start choice) using existing Event routes. Visitor: read-only public scheduled occurrences. Logged-out: existing logged-out result, no Calendar.
- `/calendar` remains the first-delivery owner Calendar page.

## 7. Traceability

| PRD area | Where this baseline places it |
|---|---|
| BR-L1, AC-L01, AC-L12, DEC-096 | `GET /api/search`, username match first then nickname, verified accounts, no email |
| BR-L2, AC-L02 | Search miss and `GET /api/calendars/:username` `not_found` after deletion; email reuse gets a new username |
| BR-L3, AC-L03, AC-L12, DEC-097 | Visitor projection; viewer-timezone overlap window; viewer timezone label; private omitted |
| BR-L9, AC-L14, AC-L15 | `/u/:username`; owner full read + existing writes; visitor read-only; no visitor `choice_required` |
| BR-P2, AC-P03 | `GET /api/calendar` unchanged |
| BR-L4–BR-L8, AC-L04–AC-L11 | Not in this slice |
| AC-L13 | Not in this slice (desktop) |

## 8. Risks, assumptions, and open questions

- Closed TDR-REV-001 / DEC-096: one `q`; username match wins; nickname match runs only when no username equals `q`.
- Closed TDR-REV-002 / DEC-097: visitor `from`/`to` are viewer civil dates; inclusion is absolute overlap; expansion still uses the path owner's snapshot.
- Assumption: omitting visitor `skipped` and `choice_required` rows is allowed because those states are creator workflow and BR-L9 forbids the visitor choosing a doubled start. Public scheduled Events remain visible.
- Assumption: website `/u/:username` is a technical address shape. The PRD requires that the username is in the address. It does not name the prefix. Root `/:username` would collide with existing first-delivery routes.
- Assumption: unverified registrations are not "users" for search or for a personal calendar page. Verification still creates the Calendar.
- Risk: `GET /api/calendar` must stay owner-only so first-delivery tests and BR-P2 do not regress.
- Closed TDR-REV-003: username Calendar loads the path account's Calendar and snapshot, then projects. It does not call `loadSnapshot` for the session account.
- Closed TDR-REV-004: authenticate first; logged-out never receives `not_found`.
- Closed TDR-REV-005: website converts and labels clock times from named timezone plus absolute instants; API does not rewrite instants.
- Closed by this baseline: no new store, no reuse of `GET /api/calendar` for another user, no desktop search, no sharing routes.
- Open product items remain DEC-023, DEC-038, DEC-079. This slice does not fill them.

## 9. Next stage

Architecture Baseline review is in `reviews/architecture-review.md`. Detailed Design review is in `reviews/technical-design-review.md`. Findings are addressed in this package. The user approved this Technical Design on 2026-12-02 (DEC-098). Application code stays unauthorized.
