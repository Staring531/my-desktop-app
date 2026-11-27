# Security and Access: Personal Time Desktop

- Stage: 3 — Detailed Technical Design
- Date: 2026-11-26
- Status: APPROVED by the user on 2026-11-26. This approval does not authorize application code.
- Authority: `docs/technical/personal-time/06-security-and-access-control.md` and TD-PT-3.

The API remains the authority for who may read a Calendar. The desktop window adds no permission check of its own.

The session cookie remains `session`, `HttpOnly`, `SameSite=Lax`, `Path=/`, with no `Domain` and no expiry. `Secure` is set only when `SESSION_COOKIE_SECURE=true`. Electron stores it in its own jar for the resolved website origin. The page sends it only through same-origin `/api`. The window does not read another application's cookies. The desktop app adds no session lifetime.

The window cannot reach Node, the team IPC bridge, or `team-record.json`. Only the resolved website origin may load. Off-origin navigation, redirects, and new windows are denied. Permission requests the website first delivery does not need are denied. An invalid `WEBSITE_ORIGIN` falls back to `http://127.0.0.1:3000` and does not load `file:` or another scheme.
