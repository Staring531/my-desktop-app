# Information Architecture: Personal Time Desktop

- Stage: 1 — Information Architecture, User Flows, and Screen Inventory
- Date: 2026-11-26
- Status: **Structural baseline APPROVED** by the user on 2026-11-26 (DEC-088). DS-01 / DS-02 / DS-03 accepted; S-01–S-09 remain inherited. Acceptance of this baseline does not approve visual direction, tokens, wireframes, or application code. Coding remains NOT AUTHORIZED.
- Product authority: `docs/product/06-prd-personal-time.md` section 2A (DEC-084); behavior DEC-083; AC-L13.
- Design authority: `docs/technical/personal-time/desktop/` including TD-PT-4 (DEC-085).
- Plan authority: `docs/technical/personal-time/desktop/10-implementation-plan.md` (DEC-086 APPROVED).
- Prior stage: Stage 0 accepted (DEC-087). Page-reuse deviation: `00-deviation-page-reuse.md`.
- Scope of this package: shell-new surfaces under the deviation. **Do not redesign S-01–S-09.** Page authority remains `docs/ui-ux/personal-time/` and the running website.
- English is canonical. Translation: `01-information-architecture-zh.md`.

## 1. Navigation principles

- One Electron product window loads the resolved website origin (`WEBSITE_ORIGIN`, or `http://127.0.0.1:3000` when invalid or absent). That window is the only product host (TD-PT-4, DEC-083).
- In-product destinations remain the website paths S-01–S-09. The shell does not add a desktop-only navigation chrome, rail, or second product IA tree.
- There is no second product window on a second instance. Second-instance focuses the existing window (DS-02).
- Navigation, redirects, and new windows stay on the resolved website origin. An off-origin attempt is denied. When a page is already shown, the denied load leaves that page visible (DS-03). It does not open a new destination.
- If the first load of the website origin is denied or fails, the shell shows that the website could not be opened (DS-01). That sentence is not an API `result`. The shell writes no business data and invents no Calendar or Event rows.
- After pages have loaded, failed API requests remain the website's own `result` presentation. The shell does not translate or rename those results.
- Search, another person's Calendar, sharing links, and teams have no destination in this desktop app (DEC-083, AC-L01–AC-L12 out of this app).
- The retired team path (`team-record.json`, coordinator, preload, `window.desktop`, `focusWriter`) is not a product destination.
- Q-02, Q-03, Q-04, and DEC-038 stay open. This structure invents no answers for them.
- AC-L13 is cross-client data parity after login in the desktop cookie jar. It is not a new destination.

## 2. Proposed structure

```text
Electron product window (one)
├── Shell-only (this package designs)
│   ├── DS-01 First-load shell failure
│   │     └── Website origin denied or failed on first load
│   ├── DS-02 Process / window lifecycle
│   │     └── Behavior only: ready / second-instance focus /
│   │         macOS activate / quit — no dedicated page
│   └── DS-03 Off-origin denial (in-session)
│         └── Behavior only: stay on current website page —
│             no separate product screen
└── Loaded website origin (inherited; not redesigned here)
    └── S-01 … S-09 per docs/ui-ux/personal-time/
```

| Destination / surface | Path or host behavior | Package role |
|---|---|---|
| DS-01 | Shell surface inside the product window when first load fails | Design in this package |
| DS-02 | No path; process/window events | Documented behavior only |
| DS-03 | No path; denied off-origin navigate / redirect / window-open | Documented behavior only |
| S-01–S-09 | Website paths (`/register` … `/account`) | Inherited; reference only |

Website paths are not re-proposed here. They remain as accepted in `docs/ui-ux/personal-time/01-information-architecture.md`.

## 3. Who can open what

| Actor / situation | Opens | Does not open |
|---|---|---|
| App ready, first load succeeds | The website origin; then S-01–S-09 by website rules | A second product window; team path; search / sharing / teams |
| First load denied or fails | DS-01 only | Calendar/Event content invented by the shell; an API `result` name for that failure |
| Second instance while one window exists | Focus of the existing window (DS-02) | A second product window |
| macOS activate with no window | One window loading the website origin (or DS-01 if that load fails) | Team product entry |
| Off-origin navigate / redirect / window-open after a page is shown | Current page remains (DS-03) | The denied URL; a dedicated denial marketing screen |
| Same account after login in the desktop jar | Same Calendar and Events as the website for that account (AC-L13), via loaded pages | A separate sync or import UI; system-browser cookie import |

## 4. What each shell surface holds

### DS-01 — First-load shell failure

- Appears only when the first load of the resolved website origin is denied or fails.
- May show the approved meaning: the website could not be opened.
- Must not show an API `result` name, Calendar or Event rows, offline mode, or invented business data.
- Must not present shell failure as a website form outcome.

### DS-02 — Process / window lifecycle

- No dedicated page or marketing shell.
- Ready opens one website-origin window.
- Second instance focuses the existing window; does not open a second product window.
- macOS activate with no window opens one website-origin window.
- All windows closed: quit on non-macOS; on macOS keep until the user quits.
- Does not restore `focusWriter` or the retired team entry.

### DS-03 — Off-origin denial

- No separate product screen required by TD-PT-4.
- Deny off-origin navigation, redirect, and new-window open.
- When a page is already shown, leave that page visible.
- If the denied load is the first load, the outcome is DS-01, not a stay-on-page of a prior website view.

## 5. Choices proposed for acceptance

| Choice | Proposal |
|---|---|
| Product host | One Electron BrowserWindow that loads the website origin (TD-PT-4). |
| Page destinations | S-01–S-09 inherited; not redesigned in this package (`00-deviation-page-reuse.md`). |
| Only new user-visible shell surface | DS-01 first-load failure. |
| Lifecycle and off-origin | DS-02 and DS-03 as documented behavior without inventing extra screens. |
| Navigation chrome | None that is desktop-only beyond the single window host. |
| Later deliveries | No search, sharing, teams, or other-Calendar destination. |
| Open product questions | Q-02, Q-03, Q-04, DEC-038 remain open. |

## 6. Still open

| ID | Question | What this structure does meanwhile |
|---|---|---|
| Q-02 | Mail message layout | Not designed for desktop separately; inherit website. |
| Q-03 | Product title | Not closed here; website title remains as on the loaded pages. |
| Q-04 | Initial calendar `from`/`to` | Inherit website empty-range / request behavior. |
| DEC-038 | Session length | Not invented; Chromium session-cookie discard only; no length UI. |

## 7. Trace summary

| Requirement / contract | IA element |
|---|---|
| DEC-083 / section 2A page parity | Single window loads website; S-01–S-09 inherited |
| TD-PT-4 | Electron loads origin; no page copy; shell failure; origin guards; lifecycle |
| Shell first-load failure | DS-01 |
| Lifecycle | DS-02 |
| Off-origin denial | DS-03 |
| AC-L13 | Same account / same rows after desktop login — no new screen |
| AC-L01–AC-L12 | No destination in this app |
