# Electron Runtime Verification

- Status: Personal Time desktop shell smoke (DEC-092 / PTD-007).
- Script: `apps/desktop/scripts/electron-runtime-smoke.mjs`.
- Uses Node built-ins and Chromium DevTools Protocol. Adds no npm dependency.

## Covered

1. Built Electron app loads `WEBSITE_ORIGIN` (fixture HTTP origin).
2. Loaded page has `window.desktop` undefined (no preload bridge).
3. Second process loses the single-instance lock and exits.
4. Failed first load shows Soft Signal DS-01 (“The website could not be opened.”), not an API `result`.

## Not covered

- AC-L13 cross-client Calendar/Event parity (see `personal-time-desktop-verification.md`; NOT RUN without website+API).
- Installer generation, signing, updates.
- Native macOS/Windows packaging behavior.
- Screenshot diff or certified contrast of the running shell.
- Production deployment or release.

A passing smoke test is runtime evidence for the shell path, not installer acceptance.
