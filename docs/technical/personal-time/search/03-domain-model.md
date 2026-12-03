# Domain Model: Search and Username Personal Calendar

- Stage: 3 — Detailed Technical Design
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. This approval does not authorize application code.
- Product authority: `docs/product/06-prd-personal-time.md` (DEC-095, DEC-096, DEC-097)
- This file does not replace `docs/technical/personal-time/03-domain-model.md`

No new entity is stored. This slice adds two read projections of existing records.

## 1. Search hit

A search hit is a verified account (`verified_at` is not null). It is not an unverified registration, not a retired username, and not an email.

Fields returned: `username`, `nickname` (null when none). Email is not a field.

Lifecycle: the hit exists only while the account row exists and is verified. Account deletion removes the row and inserts `retired_usernames`; that username is not a hit.

## 2. Username Calendar projection

The personal Calendar of the path username is one existing `calendars` row, `kind = personal`.

| Viewer | Occurrences | Writes |
|---|---|---|
| Session account id equals the Calendar owner | Full first-delivery set: scheduled, skipped, `choice_required`; public and private | Existing Event routes |
| Other logged-in session | Public `scheduled` only, after viewer-timezone overlap (DEC-097) | `not_found` on existing Event routes |
| Logged-out | None | Not applicable |

A skipped date and an unchosen doubled start remain creator workflow. They are not public Event content.

## 3. Invariants

- Username uniqueness and retirement stay first-delivery rules.
- Nickname is optional, not unique, stored without outer whitespace.
- An Event stays in exactly one Calendar. This slice does not move Events.
- Absolute start and end do not change because a visitor opens the Calendar.
- Email is absent from search and from visitor Calendar bodies.
