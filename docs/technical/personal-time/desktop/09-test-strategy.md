# Test Strategy: Personal Time Desktop

- Stage: 3 — Detailed Technical Design
- Date: 2026-11-26
- Status: APPROVED by the user on 2026-11-26. This approval does not authorize application code.
- Server tests: `docs/technical/personal-time/09-test-strategy.md`. Those tests stay the proof of AC-P01 through AC-P40. This delivery does not reimplement them in Electron.

## Desktop checks

| Check | What it proves |
|---|---|
| After ready, the window's loaded URL origin is the resolved website origin (`WEBSITE_ORIGIN` when valid, otherwise `http://127.0.0.1:3000`). | TD-PT-4. The retired renderer and `ELECTRON_RENDERER_URL` are not the product path. |
| That process does not call `createCoordinator`, `createFileStore`, or register `desktop:*` handlers, and the window has no preload. | Section 2A. `team-record.json` is not on this path. |
| In the loaded page, `window.desktop` is undefined. | The retired bridge is absent at runtime. |
| With the website and API running, the window can log in and read an Event created by the same account in the browser. The reverse also holds. | AC-L13. The cookie jar is the desktop jar, not the system browser jar. |
| The loaded page has no search, sharing, team, or other-calendar control. | DEC-083. |
| An off-origin navigation or new-window attempt is denied and leaves the current page or shows the shell failure sentence. | The shell stays on the website origin. |
| An invalid `WEBSITE_ORIGIN` uses `http://127.0.0.1:3000` and does not load that invalid value. | Origin allowlist. |

A failed load of the website origin is checked by showing the shell sentence and leaving the API rows unchanged. Business failures remain covered by the existing API and website tests.
