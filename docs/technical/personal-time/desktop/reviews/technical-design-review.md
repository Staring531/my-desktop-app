# Detailed Design Review: Personal Time Desktop

- Gate: Detailed Design Review Gate
- Date: 2026-11-26
- Reviewer: independent read-only review, [Desktop detailed design review](0c4ce044-c842-4abb-817c-9d27e19fc146)
- Draft reviewed: `docs/technical/personal-time/desktop/00` through `09` before the dispositions below
- Architecture findings TDR-DESK-001 and TDR-DESK-002 remain ADDRESSED
- This file does not replace `docs/technical/personal-time/reviews/technical-design-review.md`
- The review does not approve the design and does not authorize application code

## Findings

### TDR-DESK-101

- Severity: HIGH
- Status: ADDRESSED
- Affected design: application design section 1; architecture sections 2 and 5. PRD section 2A, DEC-083. TD-PT-4.
- Evidence: today's main process still uses `startOwner`, `focusWriter`, and the team coordinator.
- Problem: removing only IPC could leave the retired team lifecycle reachable.
- Resolution: the application design now defines one runtime path, no `focusWriter`, second-instance focuses the existing window, activate opens one website window, and the retired renderer is not a product path.
- User/product decision required: no

### TDR-DESK-102

- Severity: HIGH
- Status: ADDRESSED
- Affected design: application design section 2; security. PRD DEC-083, AC-L13.
- Evidence: the draft required origin-only navigation without a concrete deny contract.
- Problem: default Electron window-open behavior could leave the website origin.
- Resolution: `will-navigate`, `will-redirect`, and `setWindowOpenHandler` deny off-origin URLs. A denied load keeps the current page or shows the shell failure sentence. Unused permission requests are denied.
- User/product decision required: no

### TDR-DESK-103

- Severity: MEDIUM
- Status: ADDRESSED
- Affected design: application design section 2; security; architecture. TD-PT-4.
- Evidence: `WEBSITE_ORIGIN` was an opaque string.
- Problem: `file:` or a malformed value could load outside the intended origin.
- Resolution: only absolute `http:` or `https:` URLs with a host are valid. Invalid or absent values use `http://127.0.0.1:3000`.
- User/product decision required: no

### TDR-DESK-104

- Severity: MEDIUM
- Status: ADDRESSED
- Affected design: repository analysis section 3; technical requirements section 4. TD-PT-4.
- Evidence: Stage 0 and Stage 1 still listed Electron selection and page loading as open.
- Problem: readers could reopen rejected alternatives.
- Resolution: those items are recorded as resolved by TD-PT-4.
- User/product decision required: no

### TDR-DESK-105

- Severity: MEDIUM
- Status: ADDRESSED
- Affected design: architecture section 2; data design. TD-PT-3, DEC-038.
- Evidence: the draft asserted that Electron drops a no-expiry cookie when the app exits.
- Problem: that is a stronger lifetime than TD-PT-3 allows.
- Resolution: the cookie follows Chromium's session-cookie discard rules. The desktop app adds no lifetime. DEC-038 stays open.
- User/product decision required: no

### TDR-DESK-106

- Severity: MEDIUM
- Status: ADDRESSED
- Affected design: test strategy. Section 2A, TDR-DESK-002.
- Evidence: tests checked the main process but not `window.desktop` or the loaded URL.
- Problem: a residual preload could pass static checks.
- Resolution: tests now require the resolved website origin, undefined `window.desktop`, off-origin denial, and the invalid-origin fallback.
- User/product decision required: no

## Disposition

All six findings are technical. The primary designer applied the recommended resolutions. No product decision was required. The package is READY FOR USER REVIEW.
