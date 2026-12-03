# Wireframes: Search and Username Calendar

- Stage: 4 — Wireframes and Page Specifications
- Date: 2026-12-02
- Status: Accepted by the user on 2026-12-02 (DEC-104). Low-fidelity structure for S-10 and S-11. Not application code. Coding remains NOT AUTHORIZED. High-fidelity painting is Stage 5.
- Authority: Gate 1 Direction W (DEC-102); Gate 2 tokens and PTS-C01–PTS-C06 (DEC-103); Stage 1 structural baseline (DEC-100).
- Page contracts: `12-page-specifications.md`.
- English is canonical. Translation: `04-wireframes-zh.md`.
- Text sketches are the editable source. No image is the source of truth for Stage 4.
- Q-S-03 stays open. Sketches do not fill the first `from` and `to`.

## Shared signed-in shell (PTS-C01)

Wide window: left rail, main canvas. Rail: Calendar, Search, New event, Account. S-11 is not a rail item. New event still opens the session owner’s `/events/new`.

```text
+------------------+-------------------------------------------+
| PT  Personal Time| eyebrow                                   |
| Workspace        | Title                                     |
|                  | subtitle                                  |
| Calendar         |                                           |
| Search  (current |  working surface                          |
|   on S-10)       |                                           |
| New event        |  PTS-C06 result of the last command       |
| Account          |                                           |
|                  |                                           |
| Ada / ada        |                                           |
+------------------+-------------------------------------------+
```

Below `component.page.stack-below` (820px) the rail becomes a wrapping top row. Content is one column. Returned text is not truncated.

Focus starts at the first rail link, then the main heading’s first field. Tab follows visual order. Enter in a single-line field activates that region’s primary. Escape has no overlay to close on these surfaces.

Logged-out S-10 or S-11 does not use this shell’s Calendar content. It uses the existing logged-out result.

## S-10 Search

Actor: verified user in this session. Path: `/search`. Flows F-S01, F-S02, F-S05.

Rail: Search is current.

```text
Search
Find a person by whole username or nickname.

q
[________________________]
[Search]

accounts
+--------------------------------------+
| river                                |
| Sam                                  |
+--------------------------------------+
```

Empty `q`, all-space `q`, ` Sam ` when it matches nothing, and any other no-match:

```text
q
[________________________]   or   [ Sam ]
[Search]

(no rows)
```

In flight: result line `waiting`. `operation_failed` is PTS-C06 on this page. The field keeps the typed `q`. `q` is not trimmed.

Focus: Calendar, Search, New event, Account, then q, Search, then each person row. A person row is a link to `/u/` plus the percent-encoded username.

## S-11 visitor

Actor: logged-in user who is not the path username’s owner. Path: `/u/:username`. Flows F-S04, F-S05.

Rail: Search is not current. No rail item for this username.

```text
river
Public scheduled occurrences only.

From [__________]  To [__________]  [Show range]
timezone Asia/Tokyo

2026-03-02
+--------------------------------------+
| Office hours                         |
| public · scheduled · river · Sam     |
| 13:00–14:00 Asia/Tokyo               |
| Drop-in.                             |
+--------------------------------------+
```

No Event, Series, This occurrence, choice, or delete on the card. Empty location omits the location line (no substitute word). A returned `date` may fall outside From/To; the card is still shown.

Empty range: toolbar and timezone remain; no cards. Range-empty copy: “No public scheduled occurrences in this range.” Not a retirement sentence.

`not_found`: title is the path username; PTS-C06 `not_found`; no Calendar, no Event.

Focus: rail, then From, To, Show range, then each card’s text (no write controls). Show range does not send until both dates are present.

## S-11 owner

Actor: the path username’s owner. Path: `/u/:username`. Flow F-S03.

```text
ada
Your username address.

From [__________]  To [__________]  [Show range]
timezone America/New_York

2026-03-02
+--------------------------------------+
| Studio                               |
| private · scheduled · ada            |
| 09:00–10:00 America/New_York         |
| Event · Series · This occurrence     |
+--------------------------------------+

2026-03-08
+--------------------------------------+
| Standup                              |
| public · choice_required · ada       |
| ( ) instant A                        |
| ( ) instant B                        |
| [Submit choice]                      |
+--------------------------------------+

2026-03-09
+--------------------------------------+
| Old note                             |
| skipped · ada                        |
+--------------------------------------+
```

Choice submit does not send until one returned instant is selected. Event / Series / This occurrence go to existing S-08. Delete confirm stays on S-08. The page calls `GET /api/calendars/:username`, not `GET /api/calendar`.

Focus: rail, From, To, Show range, then each card’s links and radios, then Submit choice when present.

## logged_out

Direct `/search` or `/u/:username` without a session. Not a new screen. Existing logged-out result: no Calendar, no Event, no account list.

## Narrow window

```text
PT  Calendar  Search  New event  Account
------------------------------------------
Title
working surface (one column)
```

## Not drawn

Sharing, teams, email, month grid, first `from`/`to` values (Q-S-03), Direction N top bar, `CalendarForm` as reused on S-11.
