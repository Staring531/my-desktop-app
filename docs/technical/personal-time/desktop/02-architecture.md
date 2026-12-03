# Architecture: Personal Time Desktop

- Stage: 2 — Architecture Baseline
- Date: 2026-11-26
- Status: APPROVED by the user on 2026-11-26. This approval does not authorize application code. TD-PT-4 remains confirmed. Detailed-design findings TDR-DESK-101 through TDR-DESK-106 remain addressed.
- Product authority: `docs/product/06-prd-personal-time.md` section 2A (DEC-084). Behavior is DEC-083.
- Requirements: `docs/technical/personal-time/desktop/01-technical-requirements.md`
- This file does not replace `docs/technical/personal-time/02-architecture.md` or `docs/technical/02-architecture.md`.

## 1. Choice

**TD-PT-4, confirmed by the user on 2026-11-26:** the desktop delivery uses the existing Electron application as a window. That window loads the existing Next.js website. It does not carry a second copy of the pages, and it does not start the team coordinator or open `team-record.json`.

The website origin is `WEBSITE_ORIGIN` when that variable is set, and `http://127.0.0.1:3000` otherwise. The page then uses the website's existing `/api` rewrite to `API_ORIGIN` or `http://127.0.0.1:4000`. This choice does not select a production host.

| Alternative | Why it is not selected |
|---|---|
| Copy the website components into the Electron renderer | Two page implementations. Page parity would depend on keeping them identical by hand. |
| Call the API from a new desktop renderer | A third client. The pages would no longer be the website pages. |
| Keep `team-record.json` and sync it to the API | A second business store. TD-PT-2 and DEC-083 leave the API as the only writer. |
| A new desktop shell | Electron 35 is already the desktop runtime in this repository. A new shell is not required by the PRD. |

## 2. Boundaries

| Module | Responsibility |
|---|---|
| Electron main process | Opens one window and loads the website origin. This delivery does not call `createCoordinator` or `createFileStore`, and it does not register the `desktop:*` handlers. The window has no preload. `contextIsolation` is true, `nodeIntegration` is false, and `sandbox` is true. |
| Website | The pages named in the technical requirements. Unchanged by this architecture. |
| API | The approved personal-time rules, PostgreSQL, and the TD-PT-3 session cookie. Unchanged by this architecture. |

```text
Electron window
  load website origin
    Next.js pages
      cookie to /api
        NestJS API
          PostgreSQL
```

The session cookie stays `session`, `HttpOnly`, `SameSite=Lax`, `Path=/`, with no `Domain` attribute and no expiry attribute. `Secure` is added only when the API is configured with `SESSION_COOKIE_SECURE=true`. Electron keeps its own cookie jar for the resolved website origin. It does not read the system browser's cookies and it does not import them. The page calls same-origin `/api` with `credentials: 'include'`. Next forwards that request and the cookie. A cookie stored for the API host is not the cookie this page sends. The desktop app does not invent a session length. The cookie follows the same session-cookie discard rules Chromium already applies. That is TD-PT-3. DEC-038 stays open.

## 3. Domain and persistence

No new domain entity. Calendar, Event, account, proof, and session remain the entities in `docs/technical/personal-time/03-domain-model.md`.

No desktop database and no desktop business file. Persistence remains one PostgreSQL database owned by the API, as TD-PT-2 states. `team-record.json` is outside this product.

## 4. Traceability

| Product rule | Architecture |
|---|---|
| DEC-083, DEC-084, same pages | The window loads the website that already renders those pages. |
| AC-P01 through AC-P40 | The website pages and the API. This architecture adds no rule. |
| AC-L13 | After a login in the desktop cookie jar, the same account reads the same API rows the website reads. The two clients do not share one browser cookie jar. |
| AC-L01 through AC-L12 | No desktop module. |
| DEC-038, DEC-023, DEC-079 | Left open. No lifetime, password rule, or accessibility target is added. |

## 5. Assumptions and risks

- Assumption: the website and the API are running at the configured origins when the window opens. This design does not add an offline mode.
- Assumption: loading the website origin in Electron preserves `SameSite=Lax` cookies for requests the page makes to its own `/api` rewrite. That is the same path the browser uses, inside Electron's own cookie jar.
- Risk: a production website origin is not selected. Packaging the desktop app for a public host stays unauthorized.
- The current Electron main process still starts the team coordinator and sets a preload. Section 2 forbids that path for this delivery. Removing it waits for implementation authorization.
- The inherited website limits in the technical requirements stay in force. This architecture does not add a clock label or invent doubled-time instants.

## 6. Open

TD-PT-4 was confirmed by the user on 2026-11-26. Detailed design follows this confirmation. The complete desktop technical design is not approved.
