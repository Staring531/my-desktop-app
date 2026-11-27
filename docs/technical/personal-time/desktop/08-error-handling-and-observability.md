# Error Handling: Personal Time Desktop

- Stage: 3 — Detailed Technical Design
- Date: 2026-11-26
- Status: APPROVED by the user on 2026-11-26. This approval does not authorize application code.
- Authority: `docs/technical/personal-time/08-error-handling-and-observability.md`.

API failures stay the JSON `result` values the website already renders. The desktop window does not translate them and does not add a result name.

When the website origin fails to load, the shell shows that the website could not be opened. That sentence is not an API result, and the shell writes nothing. There is no desktop log of Calendar or Event contents.
