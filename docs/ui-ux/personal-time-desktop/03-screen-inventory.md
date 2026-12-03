# Screen Inventory: Personal Time Desktop

- Stage: 1 — Information Architecture, User Flows, and Screen Inventory
- Date: 2026-11-26
- Status: **Structural baseline APPROVED** by the user on 2026-11-26 (DEC-088). This acceptance is not a wireframe, a visual design, or authorization to write application code. Coding remains NOT AUTHORIZED.
- No layout, color, type size, or component measurement is specified.
- Page-reuse deviation: `00-deviation-page-reuse.md` (DEC-087). S-01–S-09 are **not redesigned** here; authority remains `docs/ui-ux/personal-time/03-screen-inventory.md` and the running website.
- English is canonical. Translation: `03-screen-inventory-zh.md`.

## 1. Shell surfaces (this package)

| ID | Surface | Actor | Entry | Exit | Purpose | States / behavior | Trace |
|---|---|---|---|---|---|---|---|
| DS-01 | First-load shell failure | Person starting the app when the origin cannot load | First load of resolved website origin denied or fails | Remains on DS-01 until a later successful product load path exists (presentation of recovery is later-stage; not invented here) | Show that the website could not be opened | Shell failure sentence only; not an API `result`; no Calendar/Event rows; no offline mode | F-D01. DEC-083 host; TD-PT-4; application design §4; error handling; PTD-005 |
| DS-02 | Process / window lifecycle | OS / process | Ready, second-instance, macOS activate with no window, all-windows-closed | One focused product window, or quit rules | Apply approved lifecycle without a dedicated page | Behavior only: open one / focus existing / quit rules; never second product window; never team path | F-D02. TD-PT-4; application design §1; PTD-003 |
| DS-03 | Off-origin denial | Person or page attempting off-origin load while a page is shown | Off-origin navigate / redirect / window-open | Current website page remains visible | Deny leaving the resolved origin without inventing a marketing shell | Stay on current page; denied URL not loaded; if first load → DS-01 instead | F-D03. TD-PT-4; application design §2; PTD-004 |

DS-02 and DS-03 are inventory rows for **documented behavior**. They are not extra screens to design as marketing destinations.

## 2. Inherited website surfaces (reference only)

Authority: `docs/ui-ux/personal-time/03-screen-inventory.md`. Desktop shows them by loading the website origin after a successful first load.

| ID | Surface | Desktop role |
|---|---|---|
| S-01 | Register | Inherited |
| S-02 | Verify | Inherited |
| S-03 | Cancel registration | Inherited |
| S-04 | Log in | Inherited |
| S-05 | Start recovery | Inherited |
| S-06 | Complete recovery | Inherited |
| S-07 | Own Calendar | Inherited |
| S-08 | Event | Inherited |
| S-09 | Account | Inherited |

No desktop-only fork of these surfaces. No search, sharing, teams, or other-Calendar surface.

## 3. Criteria with no surface of their own

| Criteria or contract | Where visible / verified | Why no extra screen |
|---|---|---|
| AC-L13 | After login on loaded S-04 in the desktop jar; Calendar/Event parity with website | Cross-client data rule (F-D04); PTD-008 verification |
| DEC-083 page parity | Window loads website; S-01–S-09 | Host behavior, not a new page |
| Invalid / absent `WEBSITE_ORIGIN` | Resolves to `http://127.0.0.1:3000`; no settings UI | PTD-001; not a product screen |
| No preload / `window.desktop` undefined | Runtime constraint on loaded page | PTD-002 / PTD-006 / PTD-007 |
| AC-L01 – AC-L12 | Nowhere in this desktop app | Out of scope (DEC-083) |
| AC-P01 – AC-P40 | On inherited S-01–S-09 via website | Website proofs; desktop does not redesign pages |

## 4. Not in this inventory

| Item | Disposition |
|---|---|
| Redesign of S-01–S-09 | Excluded by accepted page-reuse deviation |
| Second product window | Excluded (DS-02) |
| Dedicated off-origin denial marketing page | Excluded (DS-03 stays on current page) |
| Search, sharing, teams, other Calendar | No surface |
| Team path / `team-record.json` / `focusWriter` | Not product surfaces |
| Mail message, product title, initial calendar range, session length | Q-02, Q-03, Q-04, DEC-038 remain open |
| Visual system, tokens, wireframes | Stage 2+ after DEC-088; see `09-visual-references.md` |

## 5. Trace from requirements to flows to screens

| Requirement / contract | Flows | Screens / surfaces |
|---|---|---|
| DEC-083 / section 2A same pages | Host load → website F-01…F-11 | S-01–S-09 inherited |
| TD-PT-4 shell failure | F-D01 | DS-01 |
| TD-PT-4 lifecycle | F-D02 | DS-02 (behavior) |
| TD-PT-4 off-origin guards | F-D03 | DS-03 (behavior) or DS-01 on first load |
| AC-L13 | F-D04 | No new screen; loaded S-04 / S-07 / S-08 |
