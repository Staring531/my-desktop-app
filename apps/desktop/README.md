# @app/desktop — Personal Time shell

Electron loads the Personal Time website (section 2A / TD-PT-4). It does not copy pages, does not expose `window.desktop`, and does not open the retired team product path.

## WEBSITE_ORIGIN

| Value | Behavior |
|---|---|
| Absolute `http:` or `https:` URL with a host | Window loads that URL’s origin |
| Absent, empty, `file:`, host-less, or other scheme | Uses `http://127.0.0.1:3000` |

Example:

```bash
WEBSITE_ORIGIN=http://127.0.0.1:3000 pnpm --filter @app/desktop dev
```

Invalid values are not retained as the load target.

## Scripts

- `pnpm --filter @app/desktop test` — unit tests (origin resolver, owner lifecycle, Soft Signal failure HTML, entry-path guards)
- `pnpm --filter @app/desktop build` — electron-vite build
- `pnpm --filter @app/desktop test:e2e` — runtime smoke against a local origin (see `scripts/electron-runtime-smoke.mjs`)

## Soft Signal shell failure

If the first load of the website origin fails, the window shows Soft Signal DS-01 (“The website could not be opened.”). That sentence is not an API `result`.

## Out of this package

Production host selection, mail provider, website redesign, search, sharing, and teams.
