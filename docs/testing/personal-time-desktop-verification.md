# Personal Time Desktop Verification

- Status: Implementation verification for PTD-001–PTD-010 (DEC-092).
- Design: `docs/technical/personal-time/desktop/`; Soft Signal UI `docs/ui-ux/personal-time-desktop/`.
- This does not authorize deployment.

## Automated (local)

| Check | How |
|---|---|
| Origin resolution (PTD-001) | `pnpm --filter @app/desktop test` — `website-origin.test.ts` |
| Lifecycle without focusWriter (PTD-003) | `owner.test.ts` |
| Soft Signal failure HTML (PTD-005) | `shell-failure.test.ts` |
| Product entry does not wire team path (PTD-006) | `entry-path.test.ts` |
| Build | `pnpm --filter @app/desktop build` |
| Runtime smoke (origin load / shell failure / no `window.desktop`) | `pnpm --filter @app/desktop test:e2e` |

## AC-L13 (PTD-008)

Requires website and API running at the configured origins.

1. Start API and website.
2. Launch desktop with `WEBSITE_ORIGIN` pointing at the website.
3. Log in as the same account in the desktop window and in a browser.
4. Create an Event in the browser; confirm it appears in the desktop Calendar.
5. Create an Event in the desktop window; confirm it appears in the browser.
6. Confirm the desktop uses its own cookie jar (logging out in the browser does not clear the desktop session by cookie import).

Status when services are not running in CI: **NOT RUN**.

## Acceptance gate (PTD-010)

- [x] Unit tests pass (`pnpm --filter @app/desktop test` — 45 passed, 2026-11-27)
- [x] Desktop build succeeds (`pnpm --filter @app/desktop build`)
- [x] Runtime smoke passes (`pnpm --filter @app/desktop test:e2e`)
- [ ] AC-L13 evidence recorded or NOT RUN with reason — **NOT RUN** (website+API not exercised in this session)
- [x] Product entry does not wire team path / preload (`entry-path.test.ts`; smoke asserts `window.desktop` undefined)
- [x] First-load failure shows Soft Signal shell sentence (not an API `result`) — covered by smoke + `shell-failure.test.ts`
