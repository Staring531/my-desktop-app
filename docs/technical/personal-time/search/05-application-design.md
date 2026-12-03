# Application Design: Search and Username Personal Calendar

- Stage: 3 — Detailed Technical Design
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. This approval does not authorize application code.
- Applications: `apps/website` calls `apps/api`. `apps/admin` unused. `apps/desktop` unchanged.
- First-delivery routes in `docs/technical/personal-time/05-application-design.md` stay in force.

The website sends JSON to the API and renders the API result. It does not decide who matches or which Events are visible.

## 1. New API operations

Session cookie is TD-PT-3. Authenticate before any username or search lookup.

| Operation | Route | Session | Result |
|---|---|---|---|
| Search people | `GET /api/search?q=` | yes | See §2 |
| Read Calendar by username | `GET /api/calendars/:username?from=&to=` | yes | See §3 |

Existing `GET /api/calendar` and `/api/events` routes are unchanged.

## 2. `GET /api/search?q=`

1. If the cookie is missing, unknown, wrong, or ended: `{ result: 'logged_out' }`, HTTP 401. No `accounts` field.
2. Missing `q` or `q=` (empty string): `{ result: 'ok', accounts: [] }`.
3. If `q` is only U+0020 spaces: `{ result: 'ok', accounts: [] }`. Do not trim other queries.
4. Select verified accounts where `username` equals `q` using the unique-index comparison. If one row: `{ result: 'ok', accounts: [{ username, nickname }] }` and stop. `nickname` is the stored value or `null`.
5. Otherwise select verified accounts where stored `nickname` equals `q`, same comparison, ordered by `username` ascending. Return those rows as `accounts`. Zero rows is still `ok` with `accounts: []`.
6. The JSON never includes email, password, or account id.

Unexpected failure: `{ result: 'operation_failed' }`.

## 3. `GET /api/calendars/:username?from=&to=`

1. If the cookie is missing, unknown, wrong, or ended: `{ result: 'logged_out' }`, HTTP 401. No Calendar, no Event, including when `:username` is unknown or retired.
2. Parse `from` and `to` as `YYYY-MM-DD` civil dates with Temporal overflow reject, same as `GET /api/calendar`. Invalid: `{ result: 'save_rejected' }`.
3. Resolve `:username` to a verified account with a personal Calendar. Unknown, retired, unverified, or no Calendar: `{ result: 'not_found' }`, HTTP 404, no Calendar, no Event. Those causes share one body.
4. Load **that** account's snapshot (`loadSnapshot` for the path account id, not the session id).
5. If session `account_id` equals that owner: expand with `expandRange(snapshot, from, to)` as `GET /api/calendar`. The occurrence object is the first-delivery occurrence (`state`, `visibility`, `title`, `location`, `description`, `displayName`, `date`, and when present `start`, `end`, `originalStart`, `instants`) plus owner `username` and `nickname`. Skipped and `choice_required` rows stay. `choice_required` still lists the two original instants. Scheduled series rows still include `originalStart` when the first-delivery mapper would. `timezone` is the owner's stored timezone.
6. If session `account_id` differs: visitor projection, §4.
7. Unexpected failure: `{ result: 'operation_failed' }`.

The JSON example below is incomplete illustration. The owner contract is the first-delivery `Occurrence` plus `username` and `nickname`.

```json
{
  "result": "ok",
  "timezone": "America/New_York",
  "calendar": { "id": "<calendar uuid>", "kind": "personal" },
  "occurrences": [ { "id": "...", "state": "scheduled", "visibility": "public", "title": "...", "location": "...", "description": "...", "displayName": "...", "username": "...", "nickname": "...", "date": "2026-03-01", "start": "...Z", "end": "...Z" } ]
}
```

`nickname` may be `null`. Location and description may be `""`.

## 4. Visitor projection (DEC-097, TD-PT-S5)

Let `viewerZone` be the session account's stored timezone.

1. Civil `from`/`to` are dates in `viewerZone`.
2. Absolute window: reuse the same midnight conversion as `windowBounds` in `expand.ts` (Temporal `toZonedDateTime` default `'compatible'`). Window is `[start of from in viewerZone, start of the civil day after to in viewerZone)`. If `viewerZone` cannot be resolved: `save_rejected`.
3. None-repeating and detached rows (`snapshot.none`): do not pass them through `expandRange`. Include a row when `visibility = 'public'` and `[start, end)` shares a positive length with the viewer window.
4. Series templates only: do not concatenate `expandRange` output with step 3. Compute `ownerFrom = civilDateOf(windowStart, ownerTimeZone)` and `ownerTo = civilDateOf` the last instant in `[windowStart, windowEnd)` in the owner timezone. Pad each by one owner civil day. Expand **series rows only** (the `expandSeries` helper in `expand.ts`, or `expandRange` with `snapshot.none` emptied). Then keep public `scheduled` series occurrences whose `[start, end)` shares a positive length with the viewer window. The pad covers clock-face duration that may cross one midnight.
5. Union step 3 and step 4. Each Event `id` appears at most once.
6. Overlap meaning is first-delivery conflicts: shared positive length; touching endpoints are not overlap.
7. Set `occurrence.date` to the viewer's civil date of `start` in `viewerZone`. That date may fall outside `[from, to]` when only a later part of the interval overlaps the window. Do not rewrite `start` or `end`. Do not split one Event across days.
8. Omit skipped, `choice_required`, and private rows. Do not include their ids.
9. Success schema:

```json
{
  "result": "ok",
  "timezone": "Asia/Tokyo",
  "calendar": { "id": "<owner calendar uuid>", "kind": "personal" },
  "occurrences": [
    {
      "id": "...",
      "state": "scheduled",
      "visibility": "public",
      "title": "...",
      "location": "",
      "description": "...",
      "displayName": "...",
      "username": "...",
      "nickname": null,
      "date": "2026-03-02",
      "start": "...Z",
      "end": "...Z"
    }
  ]
}
```

Visitor occurrences have no `instants` and no `originalStart`. Email is absent. Private ids and titles are absent.

## 5. Event writes

Unchanged. `PUT /api/events/:id`, `POST /api/events/:id/choices`, `POST /api/events/:id/detach`, and deletes against the **owner's** Event id return `not_found` for a visitor. `PUT /api/events` without an id remains first-delivery create on the **session** account. It writes the visitor's own Calendar, not the owner's.

## 6. Website

- `/search` — a new search page, not a first-delivery form. Submits `q` without trimming. Renders `accounts`. Each row links to `/u/` plus the username as one percent-encoded path segment (`encodeURIComponent`). Empty list is empty, not an error sentence that names retirement. Logged-out: existing logged-out result.
- `/u/:username` — calls **only** `GET /api/calendars/:username?from=&to=` with civil dates. It must not call `GET /api/calendar`. It must not reuse `CalendarForm` unchanged (that form fetches `/api/calendar`, applies a second `overlaps()` filter, shows raw ISO instants, and offers choice/edit).
- Owner on `/u/:username`: may share layout chrome with the owner Calendar, but fetches the username route. Choice and one-occurrence edit use `instants` and `originalStart` from that body, then existing Event write routes. Civil `from`/`to` match the API contract (not datetime-local overlap against `/api/calendar`).
- Visitor on `/u/:username`: civil `from`/`to`; no client `overlaps()`; no create, edit, delete, or doubled-start control; format `start`/`end` in the response `timezone` and show that name; render returned rows as-is, including a `date` that may fall outside the requested range. Logged-out: `logged_out`, no Calendar.
- `/calendar` remains the first-delivery owner page and still calls `GET /api/calendar`.
- DEC-023 stays open. If a stored username cannot be expressed as one path segment after encoding, opening `/u/:username` is `not_found`, the same as unknown. Search may still return that username string. This slice does not add a character policy.

## 7. Modules

- `SearchController` / `SearchService` for `GET /api/search`.
- Username read lives on Calendar (new controller path or method on `CalendarService`). It must not change `CalendarController` `GET /api/calendar`.
- Reuse `readPresentedSession`, `lockOpenSession`, `loadSnapshot`, `expandRange`, `displayName`, civil-date parse, and existing result helpers.
