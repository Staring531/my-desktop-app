# Test Strategy: Search and Username Personal Calendar

- Stage: 3 — Detailed Technical Design
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. This approval does not authorize application code.
- First-delivery tests in `docs/technical/personal-time/09-test-strategy.md` stay. This slice adds tests; it does not weaken AC-P03.

Tests assert the API result and the database rows. Website tests assert the page shows the API body and does not compute a second match list or a second overlap for a visitor. They do not replace rendered screenshots, which UI/UX still requires later.

## 1. This slice

| Criteria | What the test proves |
|---|---|
| AC-L01, DEC-096 | Logged-in search for a whole username returns that one account even when another account has that nickname. When no username matches and a stored nickname equals `q`, every such account is returned without email. Query ` Sam `, empty `q`, and no match return `accounts: []`. Logged-out is `logged_out` with no accounts. |
| AC-L12, DEC-096 | Nickname stored from ` Sam ` is found by `q=Sam` when no username equals `Sam`. `q= Sam ` returns nobody. Username hit does not include nickname-only accounts. |
| AC-L02 | After deletion, search of that username or nickname returns nobody. Logged-in open of the old username is `not_found` with no Calendar and no Event. Re-registering the email uses a new username. Logged-out open of the old username is `logged_out`. |
| AC-L03, AC-L15, DEC-097 | Visitor sees the public Event fields in the viewer timezone, not the private Event, not email. Mutate or choose the **owner's Event id** → `not_found`. `PUT /api/events` without an id still creates on the visitor's own Calendar (first delivery) and does not write the owner's Calendar. Owner America/New_York public start 2026-03-01 23:00 in that zone is returned when visitor Asia/Tokyo requests `from=2026-03-02&to=2026-03-02`. A public none Event from 2026-02-01T00:00Z to 2026-03-05T00:00Z is returned **once** (unique `id`) for visitor `from=2026-03-02&to=2026-03-02`. A public series occurrence at 23:00–23:30 on 2026-03-01 in `Etc/GMT+12` is returned when a visitor in `Pacific/Kiritimati` requests `from=2026-03-03&to=2026-03-03` (absolute overlap). An overnight public Event that overlaps the last requested day may have `date` equal to the previous viewer civil date. Invalid or missing `from`/`to` → `save_rejected`. Unresolvable visitor timezone → `save_rejected`. Unverified username → same `not_found` as unknown. Logged-out visitor is `logged_out`. |
| AC-L12 (public fields) | Empty location stays `""`. Response `timezone` is the viewer's stored zone. Instants remain the stored UTC values. Visitor JSON has no `instants` and no private id or title. |
| AC-L14 | Owner cookie on `GET /api/calendars/:ownUsername` returns public and private, including skipped and `choice_required`. A `choice_required` row includes the two `instants`. A subsequent owner choice on that id still commits. Existing Event save from that owner still commits. |
| AC-P03 preserve | `GET /api/calendar` with another account's cookie still returns that other account's Calendar, not the owner's Events. |

## 2. Security and races

- Logged-out search and username Calendar do not differ for unknown versus retired usernames.
- Visitor body JSON does not contain a private title or id.
- Search versus deletion: after deletion commits, search and username open miss.
- Nickname change that commits is the value the next search compares.

## 3. Website

- `/search` is present in this slice's website source. First-delivery tests that currently forbid `/search` in the first-delivery page source stay on those first-delivery pages; they do not forbid the new route once this slice is implemented.
- `/u/:username` source does not call `GET /api/calendar` and does not import `CalendarForm` unchanged.
- Visitor `/u/:username` has no create/edit/delete/choice control, sends civil `from`/`to`, does not run a client overlap filter, and formats times with the returned timezone.
- Owner `/u/:username` sends existing Event write and choice routes using `instants` from the username-route body.

## 4. Commands

Existing `pnpm test`, `pnpm typecheck`, and `pnpm lint` will run these tests once implementation is authorized. This design does not add a test run now.

## 5. Out of slice

AC-L04 through AC-L11, AC-L13. Sharing, teams, and desktop search are not tested here.
