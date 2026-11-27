# Architecture Review: Personal Time Desktop

- Gate: Architecture Baseline Gate
- Date: 2026-11-26
- Reviewer: independent read-only review, [Desktop architecture review](81f71656-30b4-4017-9364-04e384d21ff4)
- Draft reviewed: `docs/technical/personal-time/desktop/02-architecture.md` before the dispositions below
- This file does not replace `docs/technical/personal-time/reviews/architecture-review.md` or `docs/technical/reviews/architecture-review.md`.
- The review does not approve the architecture and does not authorize application code.

## Findings

### TDR-DESK-001

- Severity: MEDIUM
- Status: ADDRESSED
- Affected design: architecture sections 2 and 4; technical requirements section 4. PRD AC-L13, DEC-083, DEC-084. TD-PT-3.
- Evidence: the draft said the desktop window uses the same cookie the system browser stores for the website origin.
- Problem: Electron keeps its own cookie jar. A cookie stored for the API host is not sent by the page's same-origin `/api` call.
- Resolution: the architecture now says Electron keeps a separate jar for `WEBSITE_ORIGIN`, does not import browser cookies, and the page sends the cookie through same-origin `/api`. AC-L13 is the same account after a login in that jar, then the same API rows.
- User/product decision required: no

### TDR-DESK-002

- Severity: MEDIUM
- Status: ADDRESSED
- Affected design: architecture sections 1, 2, and 5. PRD section 2A, AC-L13, DEC-083. TD-PT-2.
- Evidence: today's `openWindow` always sets the team preload, and `begin` always opens `team-record.json`.
- Problem: changing only the loaded URL would leave the retired team store reachable from the personal-time window.
- Resolution: the architecture now requires no preload, context isolation, no node integration, and a sandbox. This delivery's main process does not call `createCoordinator`, `createFileStore`, or register the `desktop:*` handlers.
- User/product decision required: no

## Disposition

Both findings are technical. The primary designer applied the recommended resolutions in the architecture and the technical requirements. No product decision was required. The user confirmed TD-PT-4 on 2026-11-26. Detailed design proceeded from that confirmation.
