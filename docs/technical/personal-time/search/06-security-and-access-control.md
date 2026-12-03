# Security and Access Control: Search and Username Personal Calendar

- Stage: 3 — Detailed Technical Design
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. This approval does not authorize application code.
- This file does not replace `docs/technical/personal-time/06-security-and-access-control.md`

## 1. Authority

The API enforces login, search matching, owner versus visitor projection, and Event write ownership. Hiding a website control is not the control.

## 2. Session

Both new routes require a TD-PT-3 cookie. Missing, unknown, wrong-secret, and ended sessions share `{ result: 'logged_out' }` and contain no account, Calendar, or Event. That check runs before username or query lookup, so a logged-out caller cannot tell a live username from a retired or unknown one.

## 3. Search

- Verified accounts only.
- Username match uses the unique username comparison. Nickname match uses the same comparison on stored nickname and runs only when username missed (DEC-096).
- Response fields are `username` and `nickname` only.
- Empty, all-space, and no-match lists are indistinguishable from each other except by being empty. They do not name retirement.

## 4. Username Calendar

- Snapshot and Calendar row belong to the path username.
- Owner projection requires session account id to equal that owner.
- Visitor projection omits private, skipped, and `choice_required` rows, including ids.
- Logged-in unknown / retired / unverified share `not_found`.
- `GET /api/calendar` still loads only the session owner's Calendar and still ignores any other identifier.

## 5. Writes

Existing Event routes require `creator_account_id` to equal the session account. A visitor who guesses an Event id receives `not_found`, the same as a missing Event.

## 6. Enumeration

| Operation | Shared logged-out result | Shared logged-in miss |
|---|---|---|
| Search | `logged_out`, no accounts | `ok` + empty `accounts` for unknown, retired, empty, and no nickname match |
| Username Calendar | `logged_out`, no Calendar | `not_found` for unknown, retired, unverified, and missing Calendar |

## 7. Out of scope

No sharing-link token. No team membership check. No public unauthenticated Calendar.
