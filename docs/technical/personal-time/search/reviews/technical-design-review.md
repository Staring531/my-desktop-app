# Detailed design review: search and username personal calendar

- Date: 2026-12-02
- Reviewer: independent technical design reviewer ([Detailed Design Review](d8460606-fb1d-47db-b1c6-040887f5ecfb))
- Gate: Detailed Design Review Gate
- Scope: `docs/technical/personal-time/search/00-repository-analysis.md` through `09-test-strategy.md`
- Result: changes required on first pass. Dispositions below. This review does not approve the technical design.

The reviewer returned findings only. The disposition below is the primary session's classification.

| ID | Severity | User decision | Disposition |
|---|---|---|---|
| TDR-REV-001 | HIGH | no | Addressed. Visitor none-repeating rows are overlap-filtered from the full snapshot, not from padded `expandRange`. |
| TDR-REV-002 | HIGH | no | Addressed. Owner occurrence is the first-delivery object plus `username` and `nickname`, including `instants` and `originalStart`. |
| TDR-REV-003 | MEDIUM | no | Addressed. Visitor success schema is specified. |
| TDR-REV-004 | MEDIUM | no | Addressed. Visitor `date` is the civil date of `start` and may fall outside `[from, to]`. |
| TDR-REV-005 | MEDIUM | no | Addressed. Visitor window uses the same Temporal `compatible` bounds as `windowBounds`. |
| TDR-REV-006 | MEDIUM | no | Addressed. `/u/:username` calls only `GET /api/calendars/:username` and must not reuse `CalendarForm` unchanged. |
| TDR-REV-007 | MEDIUM | no | Addressed in the test strategy: owner-id writes, `save_rejected`, unverified username, owner choice fields, multi-day overlap. |
| TDR-REV-008 | LOW | no | Addressed. Path segment is percent-encoded. DEC-023 stays open. |
| TDR-REV-009 | LOW | no | Addressed. Never log `q`, email, or nickname. |

Re-review ([Detailed Design Re-review](83f5becb-917a-46bc-90bb-9dd3b19c164a)): prior HIGH items stayed closed. Two new MEDIUM items:

| ID (re-review) | Severity | User decision | Disposition |
|---|---|---|---|
| TDR-REV-001 | MEDIUM | no | Addressed. Series expansion is series-only. None rows are not concatenated with full `expandRange`. |
| TDR-REV-002 | MEDIUM | no | Addressed. `ownerFrom`/`ownerTo` are owner-zone civil dates of the absolute window, then ±1 owner day. |
