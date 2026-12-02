# Error Handling and Observability: Search and Username Personal Calendar

- Stage: 3 — Detailed Technical Design
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. This approval does not authorize application code.
- Reuses result names in `docs/technical/personal-time/08-error-handling-and-observability.md`

## 1. Results used by this slice

| Result | HTTP | When |
|---|---|---|
| `ok` | 200 | Search list (possibly empty) or Calendar body |
| `logged_out` | 401 | No usable session. No accounts, Calendar, or Event |
| `save_rejected` | 400 | Invalid `from`/`to`, or visitor timezone name the server cannot resolve |
| `not_found` | 404 | Logged-in username Calendar miss: unknown, retired, unverified, or no personal Calendar |
| `operation_failed` | 500 | Unexpected failure. No provider text, no stack, no email |

Search does not use `not_found`. A logged-in miss is `ok` with an empty list.

## 2. Bodies must not contain

Email, password, proof material, a statement that a username is retired, a private Event id or title on a visitor response, or another account's Calendar on `GET /api/calendar`.

## 3. Logs

One line per operation: `search-people` or `read-calendar-username`, the `result` string, and the session account id when known. Never log `q`, email, or nickname. Omit the path username when the result is `logged_out`. After a session exists, `read-calendar-username` may include the path username as an explicit field on `formatOperationLog`, not as free text.

DEC-079 sets no dashboard or response-time target.
