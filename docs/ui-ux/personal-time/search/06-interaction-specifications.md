# Interaction Specifications: Search and Username Calendar

- Stage: 5 — High-Fidelity Visual Design and Interaction Specifications
- Date: 2026-12-02
- Status: **Accepted** by the user on 2026-12-02 (DEC-105). These contracts add no business rule. Coding remains NOT AUTHORIZED.
- Visuals: `05-visual-design.md`. Pages: `12-page-specifications.md`. Sketches: `04-wireframes.md`.
- A command shows its `result` in PTS-C06 on the page that sent it. The issuing button keeps its label while in flight. There is no spinner.
- Q-S-03 stays open.
- English is canonical. Translation: `06-interaction-specifications-zh.md`.

## 1. Shared command behavior

The page sends one command from a region, then waits. While in flight, that region’s primary ignores further click, Enter, and Space. PTS-C06 shows `waiting` in `semantic.color.text-meta`. Cancel and Escape have no overlay to dismiss on S-10/S-11.

A rejection leaves stored rows unchanged and keeps typed values. Field borders do not change on a shared failure. On a page that stays, `ok` redraws from the returned body. Empty `accounts` or occurrences are empty lists, not a retirement sentence.

Tab follows visual order: rail, then main fields, then cards. Enter in a single-line field activates that region’s primary. A focused person row is a link (Enter). Focus ring is 3px action.

Show range does not send until both civil dates are present (quiet/unready until then). Empty `q` may send; the API returns `[]`. Submit choice does not send until one returned instant is selected.

`prefers-reduced-motion: reduce` sets hover/focus duration to 0ms.

## 2. Interactions

### I-S01 Search people

- Intent: list matching accounts, or an empty list.
- Actor: verified user. Flow F-S01. Screen S-10.
- Input: `q` as entered. Command: `GET /api/search?q=`.
- Before send: do not trim. Empty and all-space `q` still use Search; the body is `accounts: []`.
- Result: username and nickname, or username alone. Never email. `operation_failed` stays here. `logged_out` uses the existing logged-out result.
- Must not send: a trimmed `q`, email, `GET /api/calendar`.
- Trace: AC-L01, AC-L12. DEC-096.

### I-S02 Open a username address

- Intent: open S-11 without writing.
- Actor: logged-in user on a PTS-C04 row. Flow F-S02.
- Input: none. Navigate to `/u/` plus `encodeURIComponent(username)`.
- Result: no search command. S-11 then loads I-S03 or I-S04.
- Must not send: email in the path.
- Trace: AC-L02, AC-L14, AC-L15.

### I-S03 Own username calendar range

- Intent: show the owner body for one civil range.
- Actor: owner of `:username`. Flow F-S03. Screen S-11 owner.
- Input: typed From and To. Command: `GET /api/calendars/:username?from=&to=`.
- Before send: Show range does not send while either date is empty. Q-S-03 stays open.
- Result: public and private, skipped, `choice_required`. `save_rejected` on invalid dates. `not_found` if the username cannot be opened.
- Must not send: `GET /api/calendar`. No second client overlap filter.
- Trace: AC-L14.

### I-S04 Other username calendar range

- Intent: show public scheduled occurrences in the viewer timezone.
- Actor: another logged-in user. Flow F-S04. Screen S-11 visitor.
- Input: typed From and To. Same username GET.
- Result: public scheduled only, timezone labeled, empty location shown empty. No write controls. A `date` may fall outside the requested range; still show the card.
- Must not send: choice, edit, delete, or create on the viewed Calendar. Must not call `GET /api/calendar`.
- Trace: AC-L03, AC-L12, AC-L15. DEC-097.

### I-S05 Deleted or unknown username

- Intent: show no account from that identity.
- Actor: logged-in or logged-out. Flow F-S05.
- Search: empty list. S-11 with a session: `not_found`, no Calendar. Without a session: `logged_out`, no Calendar.
- Must not: say retired versus never existed.
- Trace: AC-L02, AC-L12.

### I-S06 Owner doubled-start choice

- Intent: store one returned instant.
- Actor: owner on S-11 `choice_required`. Flow F-S03.
- Input: civil date and one instant from that occurrence. Command: `POST /api/events/:id/choices`.
- Before send: Submit choice does not send until one returned instant is selected.
- Result: page paints the next username-calendar body. Visitor S-11 does not offer this control.
- Must not send: a third instant.
- Trace: AC-L14 (owner writes as on the existing Calendar).

### I-S07 Open Event from owner S-11

- Intent: move to existing S-08 without writing from S-11.
- Actor: owner. Event / Series / This occurrence / chrome New event.
- New event still opens the session owner’s `/events/new` (DEC-100), including while a visitor is on S-11 — that write is the visitor’s own Calendar, not the viewed one.
- Visitor occurrence cards do not include Event links.
- Trace: AC-L14, AC-L15.

### I-S08 Logged-out guard

- Intent: show no search and no username Calendar without a session.
- Direct `/search` or `/u/:username`: existing logged-out result. No Calendar, no Event, no account list.
- Trace: AC-L01, AC-L12.

## 3. State coverage

| Matrix row | Interaction |
|---|---|
| Default | I-S01, I-S03, I-S04 |
| Empty | I-S01 no-match; I-S04 empty range |
| Pending | Shared waiting |
| Selected nav | S-10 Search current |
| Focus / hover | Shared §1 |
| Error | I-S01 `operation_failed`; I-S05 `not_found`; I-S08 `logged_out`; invalid range `save_rejected` |
| Success | `ok` body |
| Warning | I-S06 wash |
| Danger | Unused on these surfaces (S-08) |
| Disabled / unready | Show range and Submit choice quiet until required values |

## 4. Out of scope

Sharing, teams, desktop search, trimming `q`, visitor choice, `CalendarForm` on S-11, a search-specific unsigned frame.
