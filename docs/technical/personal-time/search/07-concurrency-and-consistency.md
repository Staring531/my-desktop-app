# Concurrency and Consistency: Search and Username Personal Calendar

- Stage: 3 — Detailed Technical Design
- Date: 2026-12-02
- Status: APPROVED by the user on 2026-12-02. See DEC-098. This approval does not authorize application code.
- This file does not replace `docs/technical/personal-time/07-concurrency-and-consistency.md`

This slice adds reads. It does not add a write transaction.

## 1. Snapshot

Search and username Calendar reads run in one transaction that locks the session row (`lockOpenSession`) and then reads committed account, Calendar, and Event rows. Expansion uses one `loadSnapshot` of the **path** owner, same as first-delivery expansion consistency: timezone, template, freezes, absences, skips, and choices are one snapshot.

A visitor projection filters that snapshot in memory. It does not read a second copy of Events.

## 2. Search versus deletion

If account deletion commits before the search statement, the username is gone and search returns nobody. If search reads the row before deletion commits, the hit may still appear; the later username Calendar open returns `not_found`. That is the same last-committed visibility as other first-delivery reads. The two operations are not required to be one atomic "search then open."

## 3. Nickname change versus search

A nickname `PATCH` that commits before the search is the stored value search compares. A nickname that commits after is not visible to that search. Display on a later Calendar read uses the nickname at that later snapshot.

## 4. Owner writes during a visitor read

A visitor read does not lock Event rows. A concurrent owner save that commits first is visible; one that commits after is not. The visitor never sees a private Event from a half-applied save, because visibility is read from the committed snapshot.

## 5. First-delivery races

Event write versus deletion, recovery versus unfinished save, and series save versus detachment stay as in the first-delivery document. This slice does not change those locks.
