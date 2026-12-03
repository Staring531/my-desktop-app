# Information Architecture: Search and Username Calendar

- Stage: 1 — Information Architecture, User Flows, and Screen Inventory
- Date: 2026-12-02
- Status: Accepted by the user on 2026-12-02 as the search-slice structural baseline, including S-10, S-11, the paths in section 2, and Search in signed-in chrome (DEC-100). This acceptance does not approve visual direction, tokens, wireframes, or application code.
- Authority: `docs/product/06-prd-personal-time.md` next-website-delivery wording, APPROVED (DEC-095), including BR-L1, BR-L2, BR-L3, BR-L9 and AC-L01, AC-L02, AC-L03, AC-L12, AC-L14, AC-L15. DEC-096, DEC-097. Technical Design APPROVED (DEC-098), including TD-PT-S1 through TD-PT-S5. Implementation plan APPROVED (DEC-099). Stage 0 inspection: `00-design-requirements.md`, continued on 2026-12-02.
- This file does not replace `docs/ui-ux/personal-time/01-information-architecture.md`, which remains the first-delivery structural baseline (S-01 through S-09).
- No independent UI/UX review is run for this stage.

## 1. Navigation principles

- This slice adds two signed-in destinations to the first-delivery website. S-01 through S-09 stay. `/calendar` remains the owner's first-delivery Calendar and still calls `GET /api/calendar`.
- A session is the TD-PT-3 cookie. The page does not keep a second copy of another person's Calendar and then hide fields.
- Search and the username personal calendar page require a session. A logged-out request to either path shows the existing logged-out result: no Calendar, no Event, no account list. That is not a new destination.
- One search field. The page sends `q` as entered. It does not trim. Username match and nickname match are decided by the API (DEC-096).
- A search result links to the username address. The username in that path is one percent-encoded segment.
- Owner versus visitor on the username address are states of one destination, S-11. They are not two pages.
- The owner on S-11 sees public and private Events and may create, change, and delete them as on S-07. Writes use existing Event destinations and routes (S-08, and choice on S-11). The page fetches `GET /api/calendars/:username`, not `GET /api/calendar`.
- Another logged-in user on S-11 sees only public scheduled occurrences. That surface has no create, edit, delete, or doubled-start control for the viewed Calendar. The signed-in chrome may still open the visitor's own S-08 (`/events/new`), which writes the visitor's Calendar, not the viewed one.
- Sharing links, teams, email on search or public Calendar, and desktop search have no destination in this slice.
- The page that sends a command shows that command's `result`. A result is not its own destination.
- The page renders the body the API returns. It does not decide who matches, which Events are visible, or whether two intervals overlap.

## 2. Proposed structure

```text
This session (in addition to S-01–S-09)
├── S-10 Search
│     └── Each result opens S-11
└── S-11 Username personal calendar
      ├── Owner: working Calendar (create, change, delete, choice)
      └── Visitor: read-only public scheduled occurrences
```

First-delivery unsigned destinations S-01 through S-06 are unchanged. Signed-in first-delivery destinations S-07, S-08, and S-09 are unchanged.

Paths already named in the approved Technical Design:

| Destination | Path |
|---|---|
| S-10 | `/search` |
| S-11 | `/u/:username` |

`:username` is one percent-encoded path segment (`encodeURIComponent`). If a stored username cannot be expressed as one path segment after encoding, opening S-11 is `not_found`, the same as unknown (DEC-023 remains open; this slice adds no character policy).

Signed-in destinations in this slice are S-10 and S-11, plus the existing S-07, S-08, and S-09. S-10 is reachable from signed-in chrome. S-11 is reachable from a search result or from a typed or shared username address. S-11 is not a persistent nav item.

A successful login still opens S-07. It does not open S-10.

## 3. Who can open what

| Actor | Destinations in this slice | Not opened |
|---|---|---|
| Person with no session | None of the Calendar or search content. A direct request to S-10 or S-11 shows `logged_out` and no Calendar, no Event, no account list. | Search results. Any username Calendar. |
| Verified owner, this session | S-10. S-11 for that owner's username (working Calendar). S-11 for another username (visitor projection). Existing S-07, S-08, S-09. | Sharing-link or team destinations. Email on a result or a public Event. |
| Other logged-in user | S-10. S-11 for this owner's username as visitor: public scheduled only, no writes there. | This owner's private Events. Choice, edit, or delete of this owner's Events. `GET /api/calendar` for this owner. |
| Owner after logout | Unsigned first-delivery destinations. Direct S-10 or S-11 is `logged_out`. | Search results. The username Calendar, until a later login. |

A second session of the same account is another browser session. This slice does not list sessions.

## 4. What each new destination holds

S-10 holds one search field and the `accounts` list the API returns. Each row shows username and nickname, or username alone when nickname is null. It never shows email. An empty `q`, an all-space `q`, ` Sam ` when that is not a stored username or nickname, and any other no-match all show an empty list. The empty list does not say whether a username never existed or was retired. `logged_out` shows the existing logged-out result. `operation_failed` is a result on S-10, not a new screen.

S-11 holds one civil-date `from`/`to` range and the body of `GET /api/calendars/:username`. It does not call `GET /api/calendar` and does not apply a second client overlap filter.

On S-11 as owner: public and private, `scheduled`, `skipped`, and `choice_required` with the two returned instants. The owner can submit one of those instants on this surface. Create, series or Event edit, detach, and delete use S-08 with the occurrence `id` and `originalStart` from this body. The owner can tell public from private. `timezone` is the owner's stored timezone.

On S-11 as visitor: only public `scheduled` rows. Title, time, location, description, username, and current nickname. Times are formatted in the response `timezone` and that name is shown. Location may be empty. A returned `date` may fall outside the requested `from`/`to`; the row is still shown. No skipped, no `choice_required`, no private id or title, no email, no create/edit/delete/choice on this surface.

Unknown, retired, unverified, or no Calendar share `not_found`: no Calendar and no Event. Invalid `from`/`to` is `save_rejected` on S-11. The initial range is not decided in this document (Q-S-03, same open as first-delivery Q-04). The page still sends an explicit civil pair.

## 5. Choices accepted with this structure

| Choice | Proposal |
|---|---|
| New destinations | S-10 Search and S-11 Username personal calendar. Owner and visitor are states of S-11. |
| Paths | `/search` and `/u/:username`, as in the Technical Design. |
| Signed-in chrome | Add Search as a primary-nav destination next to Calendar, New event, and Account. S-11 is not in that nav. |
| New event while on S-11 | The chrome control still opens the session owner's S-08. It does not create on a viewed Calendar. Visitor occurrence rows have no write controls. |
| Owner writes from S-11 | Choice on S-11. Other Event writes go to existing S-08. |
| Logged-out S-10 or S-11 | Existing logged-out result. Not a new screen. |
| Empty and no-match search | Empty list. No retirement sentence. |
| Later deliveries | Sharing, teams, and desktop search have no destination. |
| Visual system | Not chosen. Q-S-01 waits for Stage 2. |

## 6. Still open

| ID | Question | What this structure does meanwhile |
|---|---|---|
| Q-S-01 | Whether these two pages reuse the running workspace visual system, or Stage 2 opens a new Gate 1 page set | Closed DEC-102: Direction W continues the running workspace. |
| Q-S-03 | Which civil dates S-11 requests when it first opens | S-11 always sends an explicit `from` and `to`. The initial pair is not part of this proposal. Same class of open item as first-delivery Q-04. |
| Q-03 | Product title | `layout.tsx` already shows `Personal Time`. This slice does not reopen it. |
| DEC-023 | Username characters that cannot be one path segment | Opening S-11 is `not_found`. Search may still return the string. |
