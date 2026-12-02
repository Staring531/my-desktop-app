# Technical Decision Log: Search and Username Personal Calendar

- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. TD-PT-S1 through TD-PT-S5 are included. This approval does not authorize application code.
- This log does not replace `docs/technical/personal-time/technical-decisions/log.md`.

## TD-PT-S1 — Reuse the first-delivery website, API, and MySQL store

- **Status:** Recommended in the architecture baseline (2026-12-02)
- **Decision:** This slice extends `apps/website` and `apps/api`. Business data stays in the existing MySQL database the API already uses. No new application, database, or search engine.
- **Alternative rejected:** A new service, a search index, or migrating this slice to PostgreSQL.
- **Consequence:** First-delivery TD-PT-1 runtime stays. TD-PT-2's PostgreSQL recommendation is not reopened here; the running store is MySQL.

## TD-PT-S2 — New read routes; owner Calendar route unchanged

- **Status:** Recommended in the architecture baseline (2026-12-02)
- **Decision:** Add `GET /api/search?q=` and `GET /api/calendars/:username?from=&to=`. Leave `GET /api/calendar` as the session owner's Calendar. Event write routes stay creator-only.
- **Alternative rejected:** Adding a username or account query parameter to `GET /api/calendar`.
- **Consequence:** BR-P2 / AC-P03 stay testable on the existing route. Visitor reads cannot piggyback on the owner route.

## TD-PT-S3 — Website `/search` and `/u/:username`

- **Status:** Recommended in the architecture baseline (2026-12-02)
- **Decision:** The username personal calendar page is `/u/:username`. Search is `/search`. Existing `/calendar` remains the first-delivery owner page.
- **Alternative rejected:** Root `/:username`, which collides with `/calendar`, `/login`, `/account`, `/events`, `/register`, `/recovery`, and `/verify`.
- **Consequence:** The username is in the address. The prefix is a technical collision-avoidance choice, not a product name.

## TD-PT-S4 — Visitor sees public scheduled occurrences only; search uses username-then-nickname

- **Status:** Recommended in the architecture baseline (2026-12-02). Search order closed by DEC-096.
- **Decision:** A username Calendar visitor receives only `visibility = public` and `state = scheduled` rows after expanding the **path** account's snapshot. Owner receives the full first-delivery occurrence set. Search and username reads require a verified account. One `GET /api/search?q=` runs username equality first. If that hits, the body is that one account. If not, it returns stored-nickname equality matches.
- **Alternative rejected:** Union of username and nickname hits in one response; two search endpoints; returning skipped or `choice_required` rows to a visitor; treating unverified registrations as searchable users.
- **Consequence:** A visitor cannot be shown a doubled-start choice. Unverified usernames behave like unknown usernames for this slice. Searching a live username does not also list people who only share that nickname.

## TD-PT-S5 — Visitor window is viewer-timezone absolute overlap

- **Status:** Recommended after DEC-097 (2026-12-02)
- **Decision:** For a visitor, interpret `from` and `to` as civil dates in the session account's timezone. Convert that closed civil range to an exclusive absolute window using the same Temporal `compatible` midnight conversion as `windowBounds` in `expand.ts`. None-repeating and detached public rows are taken from the full owner snapshot and kept when `[start, end)` shares a positive length with that window. Series expansion is series-only: `ownerFrom` / `ownerTo` are `civilDateOf` the window start and of the last instant inside the window in the **owner** timezone, then ±1 owner civil day. Do not pass visitor `YYYY-MM-DD` strings as owner `from`/`to`. Do not concatenate full `expandRange` (which still walks `snapshot.none`) with the none-row list. Keep `visibility = public` and `state = scheduled`. Each Event `id` appears at most once. Set visitor `occurrence.date` to the viewer's civil date of `start`; that date may fall outside `[from, to]` when only the later part of the interval overlaps the window. The API does not rewrite `start`/`end`. Owner reads on the username route use the same civil `from`/`to` expansion as `GET /api/calendar`.
- **Alternative rejected:** Treating visitor `from`/`to` as owner civil dates; using padded `expandRange` as the only source of none-repeating rows.
- **Consequence:** A public Event at 23:00 on 1 March in America/New_York appears for an Asia/Tokyo visitor who requests 2 March. A public Event that started weeks earlier and is still in progress on the requested day is also included.

