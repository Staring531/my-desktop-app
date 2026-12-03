# Technical Requirements: Personal Time Desktop

- Stage: 1 — Technical Requirements Baseline
- Date: 2026-11-26
- Status: APPROVED by the user on 2026-11-26. This approval does not authorize application code.
- Product authority: `docs/product/06-prd-personal-time.md` section 2A, APPROVED (DEC-084). Behavior is DEC-083.
- Input: `docs/technical/personal-time/desktop/00-repository-analysis.md`
- Server authority: the approved personal-time technical design, including TD-PT-1, TD-PT-2, and TD-PT-3. This document does not replace `docs/technical/personal-time/01-technical-requirements.md`.

The desktop app adds no business rule. The API remains the authority for every AC-P result. The desktop requirement is to present the same pages as the current website and to read and write the same server data.

## 1. Boundaries

| Boundary | Responsibility |
|---|---|
| Desktop window | Shows the same pages as the current website first delivery. It collects the same input and shows the same returned results. It does not decide permissions, conflicts, expansion, or deletion. |
| Website pages | The current register, verify, cancel-registration, log-in, recovery, calendar, event, and account pages. Page parity means these pages, not a second visual design. |
| API | Holds the business data and applies the approved rules. A write finishes entirely or leaves the prior rows. |
| Desktop local file | `team-record.json` is not personal-time data. This delivery does not read it, write it, or migrate it. |

Search, another person's Calendar, sharing links, and teams are out of this desktop app. AC-L01 through AC-L12 have no desktop surface.

## 2. Traceability

| Requirement | Criteria | Technical capability | Data and interface | Verification |
|---|---|---|---|---|
| DEC-083 page parity | The current website routes | The desktop window shows the same pages the website shows for registration, verification, cancellation, login, recovery, the personal Calendar, an Event, and the account. It does not add a page for search, another Calendar, a sharing link, or a team. | The pages call the same `/api` routes the website calls. The session is the TD-PT-3 cookie. | The desktop page list matches the website page list. A route the website does not have is absent. |
| BR-P3, BR-P4, DEC-077, DEC-081, DEC-082 | AC-P01, AC-P02, AC-P17, AC-P24, AC-P25, AC-P26, AC-P33, AC-P39 | The desktop registration, verification, cancellation, login, and recovery pages send the same bodies the website sends and show the returned `result`. They do not decide whether a username is taken or whether a proof was sent. | Cookie session. Proofs and passwords stay on the server. | The same API result string is shown for the same request the website would send. |
| BR-P2, DEC-038 | AC-P03, AC-P34 | A logged-out desktop window shows the same logged-out result as the website and no Calendar or Event. Logging in shows that account's Calendar. | The request carries the session cookie. The server refuses another account and a logged-out caller. | AC-P03 and AC-P34 through the desktop window. |
| BR-P5, BR-P6, BR-P7, DEC-034 | AC-P04, AC-P05, AC-P06, AC-P07, AC-P18, AC-P30, AC-P37 | The desktop Event page sends the same save and delete bodies and shows the returned Event. A new Event stays private unless public is chosen. The Calendar page shows which returned Event is public and which is private. | Event fields stay in the API body. The desktop does not store an Event. | AC-P04 through AC-P07, AC-P18, AC-P30, and AC-P37 through the desktop window. |
| BR-P8, DEC-035, DEC-065 | AC-P08, AC-P09, AC-P19, AC-P20, AC-P31 | The desktop create page offers the same repetition choices and shows the returned preview. It does not change a stored repetition kind. | The series kind is stored only by the API. | AC-P08, AC-P09, AC-P19, AC-P20, and AC-P31 through the desktop window. |
| BR-P9 | AC-P10, AC-P11, AC-P21, AC-P22, AC-P28, AC-P29 | The desktop Event page sends the same series, occurrence, and delete bodies the website sends and shows the returned rows. | Absence and detachment stay server records. | Those AC-P criteria through the desktop window. |
| BR-P10 | AC-P12, AC-P13, AC-P32, AC-P40 | The desktop page shows the returned conflict list and continuation sentence. It does not compute overlap. | The warning is the API body. | AC-P12, AC-P13, AC-P32, and AC-P40 through the desktop window. |
| BR-P11 | AC-P14, AC-P15, AC-P23, AC-P27, AC-P36, AC-P38 | The desktop page sends the typed civil date and clock and shows the returned instants and skipped or choice states. It does not invent a doubled-time instant or a clock label the website does not show. | Timezone and instants stay on the server. | Those AC-P criteria through the desktop window, with the same limits the current website has. |
| BR-P12 | AC-P16, AC-P35 | The desktop account page sends the same deletion the website sends. A finished deletion removes the login, Calendar, and Events together. The desktop does not keep a copy. | Deletion is the API transaction. | AC-P16 and AC-P35 through the desktop window. |
| DEC-083, DEC-013 | AC-L13 | An Event saved in the website is visible in the desktop app after that same account logs in there, and the reverse. The desktop window has its own cookie jar. The desktop app has no second business store. | One PostgreSQL database, owned by the API. | Log in as the same account in the desktop window. Create an Event in the website and read it there. Create one in the desktop window and read it in the website. |

## 3. Inherited limits

These are already true of the current website. The desktop app does not close them by itself.

- AC-P14 and AC-P36 ask for a timezone clock label. The current website prints the returned `start` and `end`. The desktop page does the same until a technical design returns a separate clock label.
- AC-P23 is complete only when the returned body already includes the two instants. The desktop page does not invent them.
- DEC-023, the session length in DEC-038, and DEC-079 stay open. This baseline adds no password rule, proof lifetime, session duration, or accessibility standard.

## 4. Resolved technical questions

These are not product decisions. TD-PT-4 closed them on 2026-11-26.

| Item | Resolution |
|---|---|
| How the desktop window obtains the website pages | The window loads the existing Next.js website. It does not copy the pages. |
| Whether this delivery selects the existing Electron shell | Yes. The existing Electron application is the shell. |
| How the session cookie is stored for that window | Electron keeps its own cookie jar for the website origin. The page sends it through same-origin `/api`. The desktop app does not import the system browser's cookies. |

## 5. Coverage

Desktop work maps AC-P01 through AC-P40 and AC-L13. AC-L01 through AC-L12 have no desktop surface. No technical requirement in this file adds a user-visible behavior the current website does not have.
