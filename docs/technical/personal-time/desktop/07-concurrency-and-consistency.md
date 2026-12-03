# Concurrency and Consistency: Personal Time Desktop

- Stage: 3 — Detailed Technical Design
- Date: 2026-11-26
- Status: APPROVED by the user on 2026-11-26. This approval does not authorize application code.
- Authority: `docs/technical/personal-time/07-concurrency-and-consistency.md`.

The desktop window has no business write of its own. Two windows, or the website and the desktop window, are two clients of the same API. The last committed API transaction remains the stored row. A transaction that does not commit leaves the prior row. The desktop cookie jar does not participate in those transactions.
