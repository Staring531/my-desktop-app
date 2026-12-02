# User Flows: Search and Username Calendar

- Stage: 1 — Information Architecture, User Flows, and Screen Inventory
- Date: 2026-12-02
- Status: Accepted by the user on 2026-12-02 with the structural baseline (DEC-100). These flows add no business rule. This acceptance does not approve visual direction, tokens, wireframes, or application code.
- Authority: the approved personal-time PRD next-website-delivery wording, the approved search-slice Technical Design, and `01-information-architecture.md`.
- A rejected command leaves the stored rows unchanged. The page shows the `result` returned to the request that was sent. It does not calculate a second match list or a second overlap.
- This file does not replace `docs/ui-ux/personal-time/02-user-flows.md`.

## F-S01 Search people

- Actor: a verified user in this session.
- Entry: S-10, including from signed-in chrome.
- Exit: the `accounts` list for that `q`, an empty list, `logged_out`, or `operation_failed`.

The page sends `q` without trimming. Missing `q` and an empty string are an empty list. Only U+0020 spaces is an empty list. If the text equals a username, the API returns at most that one account. If it equals no username, the API returns every verified account whose stored nickname equals that whole text. The page shows username and nickname, or username alone. It never shows email.

```mermaid
flowchart TD
  s10[S-10 Search] --> send["GET /api/search?q="]
  send --> result{Result}
  result -->|ok with rows| list[Username and nickname, no email]
  result -->|ok empty| none[Empty list, no retirement sentence]
  result -->|logged_out| out[Existing logged-out result]
  result -->|operation_failed| fail[S-10 shows that result]
  list --> s11[Each row opens S-11]
```

Trace: BR-L1, DEC-096. AC-L01, AC-L12. A search for `Sam` finds a nickname stored from ` Sam ` when no username equals `Sam`. A search for ` Sam ` does not. A logged-out person cannot search.

## F-S02 Open a username address from search

- Actor: the logged-in user on S-10.
- Entry: a result row.
- Exit: S-11 for that username.

The link is `/u/` plus the username as one percent-encoded path segment. The page does not put email in the path.

Trace: BR-L2, BR-L9. AC-L02, AC-L14, AC-L15.

## F-S03 Own username personal calendar

- Actor: the verified owner in this session.
- Entry: S-11 for that owner's username, from a search result or a typed address.
- Exit: the owner body for the requested `from` and `to`, or `logged_out`, or `not_found` if the username cannot be opened.

The page sends civil `from` and `to` to `GET /api/calendars/:username`. It does not call `GET /api/calendar`. The owner sees public and private, skipped, and `choice_required` with the two returned instants. Submitting one instant uses `POST /api/events/:id/choices` with that civil date and that instant. Create, edit, detach, and delete use existing S-08 and the `id` / `originalStart` from this body.

```mermaid
flowchart TD
  s11[S-11 owner] --> read["GET /api/calendars/:username"]
  read --> body{Body}
  body -->|ok| rows[Public and private occurrences]
  body -->|logged_out| out[No Calendar and no Event]
  body -->|not_found| missing[No Calendar and no Event]
  rows --> choice[Choice on S-11]
  rows --> s08[S-08 for create, edit, delete]
```

Trace: BR-L9. AC-L14. First-delivery Calendar behavior on this address. AC-P03 still holds for `GET /api/calendar` and S-07: another cookie does not open that Calendar there.

## F-S04 Other username personal calendar

- Actor: another logged-in user.
- Entry: S-11 for a username that is not this session's owner.
- Exit: public scheduled occurrences in the viewer timezone, or no Calendar.

The page sends civil `from` and `to` in the viewer's calendar dates. Inclusion is the API's absolute overlap (DEC-097). The page does not run a second `overlaps()` filter. It formats `start` and `end` in the response `timezone` and shows that name. It shows title, location, description, username, and current nickname. It does not show email, private Events, skipped rows, or `choice_required`. It does not offer create, edit, delete, or doubled-start on this surface. A returned `date` may fall outside `[from, to]`; the row is still shown.

```mermaid
flowchart TD
  s11[S-11 visitor] --> read["GET /api/calendars/:username"]
  read --> body{Body}
  body -->|ok| pub[Public scheduled only, timezone labeled]
  body -->|logged_out| out[No Calendar and no Event]
  body -->|not_found| missing[No Calendar and no Event]
  pub --> noWrite[No create, edit, delete, or choice]
```

Trace: BR-L3, BR-L9, DEC-097. AC-L03, AC-L12, AC-L15. A public Event with an empty location shows that field empty. When the owner's timezone places the start on a different civil date than the viewer's, the viewer still sees it in a range that overlaps that instant.

## F-S05 Deleted or unknown username

- Actor: a logged-in user, or a logged-out person.
- Entry: S-10 search for that username or nickname, or S-11 for the old link.
- Exit: no account from that deleted or unknown identity, and no Calendar and no Event from it.

Search returns an empty list. It does not say retired versus never existed. Logged-in S-11 is `not_found` with no Calendar and no Event. Logged-out S-11 is `logged_out` with no Calendar and no Event, including when the username is unknown or retired. A later account that reuses the email has its own username and its own link.

```mermaid
flowchart TD
  gone[Deleted or unknown username] --> search[S-10]
  gone --> page[S-11]
  search --> empty[Empty accounts list]
  page --> session{Session}
  session -->|Yes| nf[not_found, no Calendar]
  session -->|No| lo[logged_out, no Calendar]
```

Trace: BR-L2. AC-L02, AC-L12.

## First-delivery flows that stay

F-01 through F-11, including F-06 on S-07, are unchanged. Another cookie still cannot open the owner's Calendar through `GET /api/calendar`. Create-without-id on S-08 remains the session owner's Calendar, including when the chrome New event control is used while S-11 shows another username.
