# Page Specifications: Search and Username Calendar

- Stage: 4 — Wireframes and Page Specifications
- Date: 2026-12-02
- Status: Accepted by the user on 2026-12-02 (DEC-104). Not application code.
- Sketches: `04-wireframes.md`.
- Tokens and components: Gate 2 APPROVED (DEC-103). Visual authority: Direction W (DEC-102).
- Q-S-03 stays open.
- This file does not replace `docs/ui-ux/personal-time/12-page-specifications.md`.
- English is canonical. Translation: `12-page-specifications-zh.md`.

Shared behavior: PTS-C01 workspace shell. PTS-C06 is on the page that sent the command. A rejected command leaves stored rows unchanged and keeps typed values. The page renders the returned body. It does not decide who matches, which Events are visible, or whether two intervals overlap. Shared failures use the same `result` string. No page shows email.

## S-10 Search

- Actor and entry: verified user in this session. Path `/search`. Flows F-S01, F-S02, F-S05.
- Goal: submit `q` and open a username address from a hit, or see an empty list.
- Components: PTS-C01, PTS-C03 `q`, PTS-C02 primary Search, PTS-C04 rows, PTS-C06.
- Layout: the S-10 sketch. Title Search. Helper subtitle on every signed-in state, including empty, no-match, and waiting. One field, one primary. Results are person cards (username, nickname or username alone).
- Must not: trim `q`; show email; call `GET /api/calendar`; explain retirement versus never existed.
- Result: `ok` with rows or empty list stays here. `operation_failed` stays here. `logged_out` uses the existing logged-out result.
- Keyboard: rail, then q, Search, then each PTS-C04 link. Enter in q activates Search.
- Responsive: below 820px, rail wraps; field and cards stack to full content width.
- Trace: BR-L1, BR-L2, DEC-096. AC-L01, AC-L02, AC-L12.

## S-11 Username personal calendar — visitor

- Actor and entry: another logged-in user. Path `/u/:username`. Flows F-S04, F-S05.
- Goal: read public scheduled occurrences for an explicit civil range.
- Components: PTS-C01, PTS-C03 From and To, PTS-C02 primary Show range, PTS-C05 visitor cards, PTS-C06 timezone line and result.
- Layout: the visitor sketch. Username is the title. Range toolbar on a surface. Timezone meta under the toolbar. Day labels from returned `date`. Cards have no write controls. Empty range keeps the toolbar and timezone and shows the range-empty line “No public scheduled occurrences in this range.” That sentence is not a retirement explanation about the person.
- Fetch: only `GET /api/calendars/:username?from=&to=`. No client `overlaps()`. Times formatted in response `timezone` with that name shown. Empty location omits the location line (no substitute word).
- Result: `ok` with or without rows; `save_rejected` for invalid dates; `not_found` with no Calendar; `logged_out` as existing result; `operation_failed` on this page.
- Keyboard: rail, From, To, Show range. Show range does not send until both dates are present. No choice radios.
- Trace: BR-L3, BR-L9, DEC-097. AC-L03, AC-L12, AC-L15.

## S-11 Username personal calendar — owner

- Actor and entry: the path username’s owner. Same path. Flow F-S03.
- Goal: work this Calendar as on S-07, using the username route.
- Components: PTS-C01, PTS-C03 From and To, PTS-C02 Show range, PTS-C05 owner cards, PT-C06 radios inside `choice_required`, PTS-C02 Event / Series / This occurrence (action-colored links), PTS-C06.
- Layout: the owner sketch. Public and private, skipped, choice. Choice submit unready until one returned instant is selected. Writes other than choice go to existing S-08.
- Fetch: `GET /api/calendars/:username`. Must not call `GET /api/calendar`. Must not reuse `CalendarForm` unchanged.
- Keyboard: rail, range controls, then card links and radios, then Submit choice.
- Trace: BR-L9. AC-L14. AC-P03 remains on S-07 / `GET /api/calendar`.

## Guarded logged-out

- `/search` and `/u/:username` without a session show the existing logged-out result. No Calendar, no Event, no account list. Not a search-specific unsigned page.
- Trace: BR-L1, BR-L3. AC-L01, AC-L12.

## S-08 reached from owner S-11

- Unchanged first-delivery Event page. Visitor S-11 does not offer it for the viewed Calendar. Chrome New event still opens the session owner’s create form (DEC-100).
- Trace: AC-L14, AC-L15.

## Not specified here

S-01–S-09 composition stays `docs/ui-ux/personal-time/12-page-specifications.md` and the running site. Sharing, teams, and desktop search have no page. High-fidelity painting is Stage 5.
