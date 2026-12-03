# Component Specifications: Search and Username Calendar

- Stage: 3 — Design Tokens and Core Component System, User Approval Gate 2
- Date: 2026-12-02
- Status: **APPROVED** with the token baseline on 2026-12-02 (DEC-103). Not application code.
- Token source: `tokens/design-tokens.json` (Direction W / DEC-102)
- Screens: S-10 and S-11. S-01–S-09 keep `docs/ui-ux/personal-time/11-component-specifications.md` (PT-C).
- Identifiers use the `PTS-C` prefix.
- Specimen: `previews/gate2-component-gallery.html`.
- English is canonical. Translation: `11-component-specifications-zh.md`.

Shared keyboard: Tab in visual order. A focused button activates on Enter and Space. A focused navigation link activates on Enter. Focus is a ring of `component.button.focus-width` in `component.button.focus-color`. Every text-entry and selection control maps to a named field component. Status is never color alone.

The page shows the API `result` and returned fields. It does not decide who matches or whether two intervals overlap.

## PTS-C01 Workspace page

Signed-in shell from Direction W. Regions: indigo rail, main canvas, page title, working surface, PT-C09 / PTS result slot.

Rail destinations: Calendar `/calendar`, Search `/search` (DEC-100), New event `/events/new`, Account `/account`. S-11 is not a rail item. `aria-current` marks the current destination. Search uses a stroke magnifying-glass icon plus the word Search.

Below `component.page.stack-below` (820px) the rail becomes a wrapping top row, as the running site already does.

Logged-out S-10 or S-11 does not show this shell’s Calendar or account list. It uses the existing logged-out result (PT-C09 `logged_out`).

Reuse PT-C01 landmarks. Do not add a command palette or theme control.

## PTS-C02 Button

Same contract as PT-C02. Primary: action fill, on-action text, 48px height. Unready region primaries (Show range, Submit choice) use primary text, no accent fill, and a field-edge border until required values exist.

Owner Event / Series / This occurrence are text links in `semantic.color.action-primary` on surface, matching Direction W and the running Calendar. `component.button.quiet-text` remains primary ink for the unready face, not for those links.

S-10 Search is the primary of that region. S-11 Show range is the primary of the range region. Owner choice submit is the primary of that occurrence region and stays unready until one returned instant is selected.

A command in flight keeps its label and does not send again. PTS-C06 shows `waiting`.

Visitor S-11 has no write primary.

## PTS-C03 Text field

Same box as PT-C03 / PT-C04: visible label outside, 48px height, 12px radius, field border, white surface, body type.

| Use | Label | Notes |
|---|---|---|
| Search `q` | `q` | Sent as entered. Not trimmed. |
| S-11 `from` / `to` | From, To | Civil dates. No month grid. Q-S-03 stays open. |

A failure does not change the field border.

## PTS-C04 Person result

One signed-in search hit. Anatomy: username as title, nickname as meta (or username alone when nickname is null). Never email. The row is a link to `/u/` plus the percent-encoded username.

Empty `accounts` is an empty list: no row, no retirement sentence.

Keyboard: the row is a link. Enter opens S-11.

## PTS-C05 Occurrence card

White card, 18px radius, card shadow. Title, facts words (`public` / `private` / `scheduled` / `skipped` / `choice_required`), times, location, description, username, nickname.

Visitor: public scheduled only. Times formatted in response `timezone` with that name shown (PTS-C06 timezone line). Empty location is shown empty. No Event / Series / choice controls.

Owner: public and private; skipped; `choice_required` contains PTS-C03-style radios of the two returned instants (reuse PT-C06). Event / Series / This occurrence links go to existing S-08.

Do not apply a second client overlap filter. Do not show raw ISO as the only visitor time.

## PTS-C06 Result and timezone

Result: same as PT-C09 for `ok`, `logged_out`, `not_found`, `operation_failed`, `save_rejected`, and in-flight `waiting`. Shared failures stay shared.

Timezone: one meta line `timezone` plus the IANA name from the username-calendar body. Visitor and owner both show it. The page does not recompute instants.

## Usage and anti-patterns

- Do not reuse `CalendarForm` unchanged (it calls `GET /api/calendar`).
- Do not put email on PTS-C04 or PTS-C05.
- Do not use Direction N hairline rows or top-bar chrome.
- Do not invent a Search-only unsigned frame.

## Trace

| Component | Surfaces |
|---|---|
| PTS-C01 | S-10, S-11 |
| PTS-C02, PTS-C03 | S-10; S-11 range; owner choice |
| PTS-C04 | S-10 |
| PTS-C05 | S-11 |
| PTS-C06 | S-10, S-11 |
