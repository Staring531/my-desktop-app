# Application Design: Personal Time Desktop

- Stage: 3 — Detailed Technical Design
- Date: 2026-11-26
- Status: APPROVED by the user on 2026-11-26. This approval does not authorize application code.
- Choice: TD-PT-4, confirmed by the user on 2026-11-26.
- Pages and routes: `docs/technical/personal-time/05-application-design.md`. This delivery does not add or change an `/api` route.

## 1. Process lifecycle

This delivery has one runtime path. The personal-time Electron entry is the only product entry. It does not load `apps/desktop/src/renderer/index.html`, does not honor `ELECTRON_RENDERER_URL` as a product path, and does not leave a selectable team mode.

The main process does not call `createCoordinator` or `createFileStore`, and it does not register the `desktop:*` IPC handlers. There is no `focusWriter` and no second-instance handler that opens the retired team product.

| Event | Behavior |
|---|---|
| Ready | Open one window that loads the resolved website origin. |
| Second instance | Focus the existing window. Do not open a second product window. |
| macOS activate with no window | Open one window that loads the resolved website origin. |
| All windows closed | Quit on non-macOS. On macOS, keep the process until the user quits. |

## 2. Window

The window has no preload. `contextIsolation` is true, `nodeIntegration` is false, and `sandbox` is true. The personal-time pages do not receive `window.desktop`.

`WEBSITE_ORIGIN`, when set, must be an absolute `http:` or `https:` URL that yields an origin. A value with no host, a `file:` URL, or any other scheme is invalid. An invalid or absent value uses `http://127.0.0.1:3000`. The window loads that resolved origin and no other product URL.

Navigation, redirects, and new windows stay on that origin. `will-navigate`, `will-redirect`, and `setWindowOpenHandler` deny every URL whose origin differs. A denied load leaves the current page visible. If the first load is denied or fails, the shell shows that the website could not be opened. Permission requests the website first delivery does not need are denied.

## 3. Requests

The loaded website pages send the same JSON to the same `/api` routes as the browser. `apps/website/lib/api.ts` uses a relative URL and `credentials: 'include'`. `apps/website/next.config.mjs` forwards `/api` to `API_ORIGIN` or `http://127.0.0.1:4000`. The desktop window does not call the API by itself.

Login in the desktop window creates a server session and stores the TD-PT-3 cookie in Electron's jar for the website origin. Logout, completed recovery, and completed account deletion end sessions by the existing API rules. The desktop window does not copy a cookie from the system browser.

## 4. Shell failure

If the website origin does not load, the window shows that the website could not be opened. It writes no business data and it does not invent an API `result`. When the pages have loaded, a failed request still shows the result the website already shows, including `operation_failed`.

## 5. Out of this delivery

No search, sharing, team, or other-calendar route. No production host. No change to the website pages or the API contracts.
