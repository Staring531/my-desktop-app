# Architecture review: search and username personal calendar

- Date: 2026-12-02
- Reviewer: independent technical design reviewer ([Architecture Baseline Review](3db1d795-e93f-4f36-ba2c-6c404925cdb4))
- Gate: Architecture Baseline Gate
- Scope: `docs/technical/personal-time/search/00-repository-analysis.md` through `02-architecture.md` and `technical-decisions/log.md`
- Result: changes required. The seven gate artifacts exist. HIGH findings must be resolved or tracked before detailed design.
- This review does not approve the technical design.

The reviewer returned findings only. The disposition below is the primary session's classification.

| ID | Severity | User decision | Disposition |
|---|---|---|---|
| TDR-REV-001 | HIGH | yes | Closed by DEC-096. One search: username match wins; nickname runs only when no username matches. |
| TDR-REV-002 | HIGH | yes | Closed by DEC-097. Visitor range is viewer civil dates; inclusion is absolute overlap; expansion still uses the owner snapshot. |
| TDR-REV-003 | HIGH | no | Addressed in the draft. Username Calendar loads the path account's Calendar and snapshot, then projects owner versus visitor. |
| TDR-REV-004 | MEDIUM | no | Addressed in the draft. Both new routes authenticate first. Logged-out is always `logged_out`, including unknown and retired usernames. |
| TDR-REV-005 | MEDIUM | no | Addressed in the draft. Website formats absolute instants in the timezone named on the username-Calendar response and shows that name. API does not rewrite instants. |
| TDR-REV-006 | LOW | no | Addressed in the draft. Search equality is the same comparison as the existing unique username index, and the same comparison for nickname. No BINARY policy. |
| TDR-REV-007 | LOW | no | Addressed in the draft. Missing or empty `q` returns nobody. The query is not trimmed. All-space `q` is treated as empty. ` Sam ` remains a real no-match query. |
