# User Flows: Personal Time Desktop

- Stage: 1 — Information Architecture, User Flows, and Screen Inventory
- Date: 2026-11-26
- Status: **Structural baseline APPROVED** by the user on 2026-11-26 (DEC-088). These flows add no business rule beyond DEC-083, TD-PT-4, and AC-L13. Acceptance does not approve visual direction, tokens, wireframes, or application code. Coding remains NOT AUTHORIZED.
- Authority: section 2A / DEC-083 / DEC-084; desktop Technical Design including TD-PT-4 (DEC-085); `01-information-architecture.md`; page-reuse deviation `00-deviation-page-reuse.md`.
- Website product journeys (register, verify, login, recovery, calendar, event, account) remain in `docs/ui-ux/personal-time/02-user-flows.md`. This file covers **shell-new and cross-client** flows only.
- English is canonical. Translation: `02-user-flows-zh.md`.

## F-D01 First-load shell failure

- Actor: person who starts the desktop app when the website origin cannot load.
- Entry: process ready (or macOS activate with no window) attempts the first load of the resolved website origin.
- Exit: DS-01 shows that the website could not be opened; no business data is written. Or the first load succeeds and website pages take over (outside this flow's failure branch).

```mermaid
flowchart TD
  ready[Ready or macOS activate] --> resolve[Resolve WEBSITE_ORIGIN]
  resolve --> load[First load of website origin]
  load --> outcome{Outcome}
  outcome -->|Succeeds| pages[Loaded website S-01 to S-09]
  outcome -->|Denied or fails| ds01[DS-01: website could not be opened]
  ds01 --> noApi[Not an API result; no rows written]
```

Trace: DEC-083 page host; TD-PT-4; `05-application-design.md` §4; `08-error-handling-and-observability.md`; PTD-005. Shell failure is not an API `result`.

## F-D02 Window lifecycle

- Actor: OS / process events while the personal-time desktop entry is the product path.
- Entry: ready, second-instance, macOS activate with no window, or all-windows-closed.
- Exit: one product window open and focused as specified, or process quit rules applied. Never a second product window on second-instance. Never the retired team path.

```mermaid
flowchart TD
  event{Lifecycle event}
  event -->|Ready| one[Open one website-origin window]
  event -->|Second instance| focus[Focus existing window]
  event -->|macOS activate no window| one
  event -->|All windows closed| quitRules[Quit non-macOS; macOS keep until quit]
  one --> loadGate{First load}
  loadGate -->|ok| pages[Website pages]
  loadGate -->|fail| ds01[DS-01]
  focus --> noSecond[No second product window]
```

Trace: TD-PT-4; `05-application-design.md` §1; PTD-003. DS-02 is behavior, not a dedicated screen.

## F-D03 Off-origin denial

- Actor: person (or page script) attempting navigate, redirect, or window-open to a URL whose origin differs from the resolved website origin, after a page is already shown — or as the first load.
- Entry: `will-navigate`, `will-redirect`, or window-open with an off-origin URL.
- Exit: attempt denied. If a page is already shown, that page stays visible (DS-03). If it was the first load, show DS-01.

```mermaid
flowchart TD
  attempt[Off-origin navigate / redirect / window-open] --> deny[Deny]
  deny --> prior{Page already shown?}
  prior -->|Yes| stay[DS-03: leave current page visible]
  prior -->|No first load| ds01[DS-01]
```

Trace: TD-PT-4; `05-application-design.md` §2; PTD-004. Off-origin stays on the current page when already shown. No separate denial marketing screen.

## F-D04 Same account across website and desktop (AC-L13)

- Actor: verified owner who already has Calendar/Event data via the website (browser), then uses the desktop app.
- Entry: desktop window has loaded the website origin; person logs in through the loaded website login page (S-04) inside Electron's own cookie jar for that origin.
- Exit: that account sees the same Calendar and Events as on the website. No import of the system browser jar. No new screen.

```mermaid
flowchart TD
  browser[Event saved in browser for account A] --> desk[Desktop loads website origin]
  desk --> login[Login on S-04 in desktop jar]
  login --> same[Same Calendar and Events for account A]
```

Trace: AC-L13; DEC-083; DEC-084 section 2A; TD-PT-4 / TD-PT-3 cookie in Electron jar; PTD-008. Verification flow, not a designed destination.

## Flows inherited (not redefined)

| Website flow | Desktop treatment |
|---|---|
| F-01 … F-11 in `docs/ui-ux/personal-time/02-user-flows.md` | Occur inside the loaded website pages after a successful first load. Desktop does not redesign them. |

## Not in these flows

| Item | Disposition |
|---|---|
| Search, sharing, teams, other Calendar | No flow in this desktop app |
| Second product window / team path / `focusWriter` | Excluded |
| Invented Q-02 / Q-03 / Q-04 / DEC-038 answers | Open; not closed here |
| Offline mode or shell-invented Calendar data | Out of scope |
