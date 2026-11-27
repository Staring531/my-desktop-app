# PRD: Personal Time Management

- Status: APPROVED
- Version: 0.1
- Date: 2026-11-24
- Source: approved requirements baseline `docs/product/05-requirements-baseline.md`, decisions DEC-012 through DEC-079
- Approved by the user on 2026-11-24. See DEC-080. The requirements baseline approval and the PRD quality audit did not approve this document.
- Section 2A was approved by the user on 2026-11-26. See DEC-084. That approval retires `docs/product/04-prd.md` as the desktop requirement. It does not authorize technical design, deletion of application code, or implementation. No PRD quality audit reviewed section 2A.

## 1. Purpose

An ordinary individual consumer manages personal daily time. Public sharing and team collaboration are auxiliary. Personal time management has priority over team management. (DEC-012)

A Calendar is a container. An Event is an entry in a Calendar. One Calendar contains multiple Events. One Event is in exactly one Calendar at a time. Public or private visibility, recurrence, conflict warnings, and occurrence or series changes apply to the Event. The personal calendar page and a team Calendar are Calendars. A sharing link is an address for one existing Calendar, not another Calendar. The word Schedule is not the formal name of either object. (DEC-014, DEC-040)

## 2. Delivery boundary

### First delivery

The first delivery is the MVP. The user reaches it through a browser. The server holds the business data. It includes:

- Register, verify the email, log in, recover the password, and delete the account.
- One personal Calendar for the verified user.
- Create, change, and delete timed Events.
- Public or private visibility.
- Daily, weekly, and monthly repetition.
- Conflict warnings.
- A calendar timezone taken from the browser and changeable by the user.

No web framework, server framework, or desktop shell is selected. (DEC-013, DEC-016, DEC-018, DEC-022)

### After the first website delivery

These rules are confirmed. They are not first-delivery behavior, and they are not part of the desktop app in section 2A.

- Search by username or nickname.
- Open a personal calendar page and another person's public Calendar.
- Create and revoke sharing links.
- Create teams, invite by username, and use the confirmed team Calendar rules.

### Desktop delivery

The desktop app matches the current website first delivery. The rule is section 2A. (DEC-083, DEC-084)

## 2A. Desktop revision — APPROVED

- Status: APPROVED by the user on 2026-11-26. See DEC-084.
- Source: DEC-083, confirmed 2026-11-26.
- This approval does not authorize deleting application code, technical design, or implementation.

The desktop team busy/free product is retired. `docs/product/04-prd.md` stays the historical record of that product.

The desktop app matches the current website first delivery. It has the same functions and the same pages. It includes registration, email verification, login, password recovery, one personal Calendar, Events, public or private visibility, daily, weekly, and monthly repetition, conflict warnings, the calendar timezone, and account deletion. It adds no business rule the website does not already have.

Search, another person's Calendar, sharing links, and teams stay after the first website delivery. They are not part of this desktop app. DEC-021 stays confirmed for that later delivery.

The same account sees the same Calendar and Events through the website and the desktop app. AC-L13 remains the data rule. The desktop app does not wait until search and teams exist.

### Not in any confirmed delivery

- Username character set and length, password composition, verification-message lifetime, recovery-proof lifetime, and changing the account email. (DEC-023)
- Deleting an account that still belongs to a team. (DEC-022)
- How many personal Calendars one user may own beyond the personal calendar page. (DEC-014)
- A session length. (DEC-038)
- A separate action that stops future repeats while keeping series history. The confirmed exit is to delete the series, or to delete the Event and create another kind. (DEC-035)
- The old desktop product's team, busy/free board, and email roster. DEC-083 retires that product. Its historical text remains in `docs/product/04-prd.md`.

## 3. Actors

| Actor | Who | First delivery | Later confirmed delivery |
|---|---|---|---|
| User | A person with one verified email and password, one unchanging username, and an optional nickname | Registers, logs in, uses one personal Calendar, and may delete the account | May also search, open another user's public Calendar, share a link, create teams, and join teams |
| Creator | The user who created an Event | Sees and edits that Event, including a private Event | Same ownership after the Event moves between Calendars |
| Other logged-in user | A different user who has logged in | Cannot open another person's Calendar and cannot see that person's Events | Can see another person's public Event in full. Cannot see another person's private Event. A team member sees a private Event that member created |
| Logged-out person | A person who is not logged in, including the owner after logout | Cannot open a personal Calendar and cannot see any Event on it | Still cannot open another person's public Calendar or search |

## 4. First-delivery flows

### 4.1 Register and log in

The person submits a username, an email address, and a password. The nickname may be empty. A nickname that is empty after outer whitespace is removed counts as no nickname, and the display name is the username. Outer whitespace is removed before a non-empty nickname is stored. Display uses that stored value, and spaces inside it remain. Changing the nickname updates the account display name immediately. A public Event shows the current nickname, or the username when there is none, without another Event save. (DEC-037, DEC-062)

The registration cannot log in until the email is verified. Registration sends a one-time proof only to that registration's email. Submitting a matching proof makes the registration a verified account. A proof that does not match, is no longer valid, or is used again fails without revealing whether a registration exists and does not verify it. How long that proof remains valid stays OPEN in DEC-023. (DEC-077) Until the registrant cancels it or the email is verified, that username and email cannot be used for another account. The registrant may cancel the unverified registration without logging in by submitting that registration's email and password. An unknown email, a wrong password, and an already verified account all produce the same failure result, reveal nothing about whether an account exists, and change nothing. Only an unverified registration whose email and password both match is removed. Its username and email may then be registered again. If verification finishes first, the later cancellation fails and the account stays verified. If cancellation finishes first, verification finds no registration and creates no account. A verified account cannot be cancelled by this path. (DEC-049)

A taken username, an email held by an unverified registration, and an email held by a verified account all produce the same registration failure. That result does not say which value is taken or whether an account is verified, and no second account is created. (DEC-051)

A login with a verified email and the correct password opens that user's personal Calendar. An unknown email, an unverified registration, and a wrong password all produce the same failure result and do not reveal whether an account exists. (DEC-025)

### 4.2 Recover the password

Starting recovery shows the same result for an unknown email, an unverified registration, and a verified account. That result does not reveal whether an account exists or is verified. Starting recovery sends the one-time proof only when the email belongs to a verified account. An unknown email and an unverified registration send nothing. (DEC-051, DEC-075)

Completion submits the new password and that one-time proof. An unknown email, an unverified registration, a proof that does not match, a proof that is no longer valid, and a second use of the same proof all produce the same failure result. That result does not reveal whether an account exists, and it changes nothing. Sending a later proof makes every unused earlier proof no longer valid. The newest proof can still complete recovery. How long a proof remains valid stays open in DEC-023. Recovery does not verify an unverified registration. (DEC-066, DEC-076)

Completion sets a new password, and the previous password fails immediately. Every session already open for that account ends and cannot continue editing. A save that has been submitted but has not finished writes nothing, and the state before recovery completed remains. A save that finished before recovery completed is kept. Completion itself does not open the personal Calendar. A later login with the new password opens it. (DEC-061, DEC-073)

### 4.3 Keep a personal Calendar

The verified user has a personal Calendar. The user sees both public and private Events on it. No other user can open it in the first delivery. A logged-out person, including the owner after logout, cannot open the personal Calendar and cannot see any Event on it. Continuing requires login. After login, the owner sees that owner's Calendar. (DEC-014, DEC-016, DEC-038)

### 4.4 Save an Event

A new Event is private unless the creator chooses public before saving. A save requires a title, a start, and an end after the start. After outer whitespace is removed, the title must still contain a character. Location and description may be empty. There is no date-only Event. A save that lacks a required value does not write, and a stored Event remains unchanged. A successful edit of a non-repeating Event replaces its stored content immediately and does not keep the previous content. A successful deletion removes that Event immediately, does not restore it, and excludes it from later conflict comparison. A failed or cancelled deletion leaves the stored Event unchanged. (DEC-034)

The same account may save twice. Each successful save replaces the stored Event with that save's complete content. When both succeed, the stored Event is the content of the save that finishes last. A failed save writes nothing. A save that finishes after account deletion has completed writes nothing. If the save finishes first and account deletion then completes, deletion still removes the login, personal Calendar, and every Event, including that save. An operation that does not finish leaves the prior state. (DEC-039, DEC-050)

An Event that has already ended, an Event that crosses the current instant, and a series that starts in the past may be saved. (DEC-017, DEC-019)

### 4.5 Change one occurrence or the series

Deleting one occurrence removes only that occurrence and keeps it absent. The absence remembers that occurrence's original start instant. A later clock-time change on the same weekday does not create the new clock time on that date. Other occurrences on that weekday that have not started use the new time. A later clock-time change also leaves a deleted daily date and a deleted monthly date empty. Other dates that have not started use the new time. A weekday change does not move the absence onto the new weekday, and the new weekday's other occurrences appear. Timezone re-expansion does not recreate that occurrence at the new clock instant. (DEC-052, DEC-067, DEC-074)

A later series save may change occurrences that have not started, but it does not restore a deleted occurrence and does not reattach a detached occurrence. If the series save finishes first and the deletion or detachment finishes later, the later change wins. A detachment that finishes later stores the complete content submitted with that detachment. Changes the series save already made are not on that occurrence. Deleting the series removes those absence records with the series. The absence is not shown as a cancelled Event. (DEC-031, DEC-050, DEC-068)

Modifying one occurrence changes only that occurrence and detaches it from the series. Changing or deleting the series does not affect a detached occurrence. Deleting the series removes occurrences that are still attached and keeps detached occurrences. A series time change applies only to attached occurrences that have not started. An attached occurrence has occurred when its start has been reached, including while it is still in progress. A series time change and a timezone re-expansion do not move it. This applies to daily, weekly, and monthly series. (DEC-019, DEC-029)

The creator may later make one occurrence or the whole series public or private. Changing one occurrence's visibility detaches it. A series visibility change updates every occurrence still attached, including occurrences that have started, and does not change a detached occurrence. For an occurrence that has started, a series save that changes visibility and does not change title, location, or description updates visibility only and leaves its time and other content unchanged. A series change to title, location, or description updates every still-attached occurrence, including one that has started, and that started occurrence keeps its time. A detached occurrence keeps its own text, time, and visibility. In one series save, each field follows its own rule. A started occurrence that is still attached receives the new visibility, title, location, and description, and keeps its time. An occurrence that has not started receives the new time, visibility, title, location, and description. (DEC-017, DEC-032, DEC-033, DEC-054)

### 4.6 Repeat

Daily occurs on every calendar day in the user's current calendar timezone, at the start clock time, for the start-to-end duration. Weekly occurs only on the weekday of its start. Monthly occurs on the same date each month, and that date must exist in every month. None of the three ends automatically. The choice among non-repeating, daily, weekly, and monthly is fixed at creation. A later edit cannot change it. An edit that attempts the change writes nothing, and the stored Event remains unchanged. The creator may delete the Event and create another with a different kind. (DEC-035)

If a monthly date does not exist in every month, the preview names the types of month that lack the date and lists the concrete missing dates only inside the same 90 calendar dates used for conflict comparison, starting on the save date and including that date. It does not list every such month for the life of the series. The series is not saved. The product does not move the date to the month's last day and does not skip the month. (DEC-018, DEC-019, DEC-053, DEC-065)

### 4.7 Conflict warning

Saving compares the Event with every other Event that creator still owns. In the first delivery that set is the personal Calendar. The 90 days are 90 calendar dates in the creator's current calendar timezone, starting on the calendar date of the save and including that date. Other repeating Events are expanded across those dates. The occurrence or series being saved is not compared with its own attached occurrences. A detached occurrence is another Event the creator still owns. Saving the series compares it with that occurrence and warns when they overlap. One saved occurrence is compared only with other Events. (DEC-020, DEC-058)

Intervals overlap only when they share a positive length. An end that equals the next start is not an overlap. An overlap is warned when the shared time falls inside the window, including an overlap entirely before the save instant and an overlap with an occurrence that has already started. An occurrence that crosses the far boundary counts when any positive shared length is inside the window. A save with no overlap inside the window lists no overlapping Event and still succeeds. A series save still says the repetition continues after 90 days. That sentence is not a conflict warning. When overlaps exist inside the window, the warning lists each overlapping Event's title, start, and end, does not show an email address, and does not block saving. Saving a series also says the repetition continues after 90 days. That sentence means only that the series continues. It does not mean a conflict was found after 90 days. An overlap entirely after the window is not detected and is not listed. (DEC-030, DEC-036, DEC-053)

### 4.8 Timezone

Registration sets the calendar timezone from the browser. The user may change it. Entry, recurrence, the 90-day window, and displayed clock times use the current timezone. When the timezone changes and the series is not edited, an attached occurrence that has already occurred keeps its absolute instant and changes only its displayed clock time. An attached occurrence that has not yet occurred is expanded again at the same clock time in the new timezone. A future occurrence whose doubled start the creator has already chosen keeps that chosen absolute instant, and the new timezone changes only its displayed clock time. A detached or individually deleted occurrence is unchanged. A non-repeating Event keeps its absolute start and end, and only its displayed clock time changes. (DEC-018, DEC-027, DEC-070)

A local time that does not exist cannot be saved when the user is entering it. A local time that occurs twice must be chosen by the user when the user is entering it. A generated occurrence keeps its clock-face duration. If its generated start does not exist on that date, no occurrence is created, the series remains, and the creator can see that the date was skipped. If its generated start occurs twice, no occurrence is created until the creator chooses one instant in the timezone that applies at the choice. The creator can see that a choice is required. Before that choice, it is not included in conflict comparison. When the generated start exists and the generated end does not, or the interval would cross a missing local hour, that occurrence is skipped, the series remains, and the creator can see that the date was skipped. It is not shortened and is not stored with a nonexistent clock time. After a later timezone change, a skipped date stays skipped, and an unchosen doubled start stays unchosen. A later series time change also leaves that skipped date empty, even when the new clock time exists on that date. Other dates that have not started use the new time. The creator is still offered that start's two original absolute instants, labeled in the timezone that applies at the choice, even when the current timezone no longer doubles the clock time. (DEC-028, DEC-057, DEC-069, DEC-071)

### 4.9 Delete the account

The user may delete the account. The login, the personal Calendar, and every Event on it are deleted immediately and are not restored. Deletion has one result: those three disappear together, or the account stays unchanged. A deletion that stops early does not remove the login while leaving the Events, and does not remove the Events while leaving the login. The username is not assigned again. The email may register a new account with a new username. The new account does not own the deleted Events. What happens when the account still belongs to a team is unresolved and cannot occur in the first delivery. (DEC-022, DEC-039)

## 5. Later confirmed behavior

### 5.1 Search and the personal calendar page

Username search returns one user. Nickname search may return several users. A personal calendar link uses the username. Each search result shows the current nickname and the username. With no nickname, the display name is the username and the result still includes the username. The email is not shown. A username search matches the entire username. A nickname search lists only accounts whose current stored nickname equals the entire searched text. A search for `Sam` finds a nickname saved from ` Sam `. A search for ` Sam ` does not. It does not list a nickname that merely contains that text. Another person's username does not appear in a username search merely because it equals some nickname. A logged-out person cannot search. A logged-in search with no match returns no user and does not say whether the username never existed or was retired. An empty search returns no user and does not list accounts. (DEC-015, DEC-048, DEC-062, DEC-064)

After an account is deleted, username search finds no user. Nickname search does not list that deleted account. Opening its old personal-calendar link opens no Calendar and shows no Event, whether or not the visitor is logged in. A later account that reuses the email has its own username and its own link. The old username and the old link do not open that new account. (DEC-047)

A logged-in user who can open a Calendar sees a public Event's title, start, end, location, description, username, and current nickname. With no nickname, that user sees the username. An empty location or description is shown empty. The email is not shown. A private Event is not visible and does not reveal its existence. Another logged-in viewer sees the same absolute start and end converted to that viewer's current calendar timezone, and the timezone is shown. The creator continues to see the creator's timezone. The stored instant does not change. Whether two Events overlap remains an absolute comparison. Opening another person's public Calendar requires login. (DEC-016, DEC-017, DEC-037, DEC-056)

### 5.2 Sharing links

The user creates and revokes links to that user's personal Calendar. The person who created a team creates and revokes links to that team Calendar. One Calendar may have more than one link. Revoking one link removes only that address. The Calendar, its Events, and the other links remain. A logged-in user who can open that Calendar sees the same public Events through the link. Private Events stay hidden. A logged-out person sees no Events through a live link. A revoked personal link, a team link revoked while its creator remains a member, a team link that stops because its creator left, a team link after dissolution, and a sharing link after account deletion open no Calendar and show no Event to a logged-out or logged-in person. The result does not say whether the Calendar used to exist. (DEC-040, DEC-059, DEC-072)

### 5.3 Teams

A user may create more than one team and belong to more than one team. Each team has exactly one team Calendar. The person who creates a team becomes a member immediately and can create the first team Event. While that person remains a member, that person is the only administrator and handles invitations, removal, dissolution, and creating or revoking the team Calendar's sharing links. The creator invites by username, and the invited person joins only by accepting. (DEC-021, DEC-042)

A member creates Events on that Calendar and may modify or delete only Events that member created. The creator of an Event that remains after the member leaves may still modify or delete it. The creator cannot edit or see another person's private Event. Leaving or removal ends membership and leaves existing Events in place. An Event that remains after its creator leaves stays on the team Calendar until dissolution. An ended team Event stays there until dissolution and continues to participate in its creator's conflict comparison. Dissolution moves that ended Event with the other Events. The rule that an ended occurrence stays on the personal Calendar applies only to an Event stored on that personal Calendar. (DEC-021, DEC-046)

When the creator leaves, membership and administration both end and nobody succeeds. The team and its Calendar remain. Other members remain and may still create their own Events. Pending invitations end and can no longer be accepted. Existing team sharing links stop opening. The Calendar and its Events are not deleted for that reason. (DEC-042)

A current member can open the team Calendar, see every public Event, and see private Events that member created. That member cannot see another person's private Event. Any other logged-in user can open the team Calendar and sees only public Events. A logged-out person cannot open it and sees no Event. (DEC-043)

A former member opens a list in that member's own account containing only Events that member still owns on teams the member has left. From the list, the former member can see, modify, and delete those Events. The former member cannot open the rest of the team Calendar, cannot see another person's Events, and cannot create a team Event or manage the team. Current members still see the retained Event on the team Calendar according to its visibility. Removal uses this same list. When the former member later accepts an invitation and becomes a current member of that team again, the list entry for that team ends. Those Events remain only on the team Calendar, and the member edits them there. (DEC-041, DEC-055)

An unknown username creates no invitation and no account. An unverified username and a retired username do the same. An existing member receives no invitation, and that membership stays unchanged. A pending invitation to the same person for the same team is not duplicated, and the pending invitation remains. Only the invited account can accept or decline, and only while that account is logged in. Another logged-in user cannot accept it and does not become a member. Acceptance after the invitation has ended does not add a member. An invitation ends when it is declined, cancelled by the creator, ended because the creator leaves, or ended because the team is dissolved. A verified invited account sees that invitation in the account after logging in. The administrator sees current members and pending invitations. Each row shows the current nickname and the username, or the username when there is no nickname, and does not show the email. A current member sees the member list with those fields and does not see pending invitations. (DEC-044, DEC-060)

The creator may dissolve the team while that creator is the only current member, and while other members remain. The team Calendar, memberships, and pending invitations end. Each Event moves to its original creator's personal Calendar, including an Event left by a former member. An absence moves with its series. Visibility is unchanged. The original creator can still modify or delete Events that creator owns. This does not allow dissolution after the creator has already left. (DEC-045, DEC-052)

Creating a team and its one team Calendar, accepting an invitation, leaving, removal, and dissolution that moves every Event each finish entirely or leave the prior state unchanged. Dissolution does not leave some Events moved and others still on the team Calendar. An Event is not left in two Calendars, or in none, because a transition stopped halfway. (DEC-063)

Once teams exist, conflict comparison includes team Events the creator still owns. (DEC-020)

## 6. Business rules

The first-delivery rules are BR-P1 through BR-P12. The later rules are BR-L1 through BR-L8. A later rule is not a first-delivery requirement.

| ID | Rule | Decision |
|---|---|---|
| BR-P1 | The first delivery is browser access with server-held business data. It contains registration, login, one personal Calendar, timed Events, public and private visibility, daily, weekly, and monthly repetition, conflict warnings, calendar-timezone changes, and account deletion. | DEC-013, DEC-018, DEC-022 |
| BR-P2 | Another logged-in user cannot open or see the personal Calendar in the first delivery. A logged-out person, including the owner after logout, cannot open it or see any Event on it until that person logs in. | DEC-016, DEC-038 |
| BR-P3 | The username is unique and unchanging. The nickname is optional, changeable, and may be shared by several users. A nickname empty after outer trim counts as no nickname, and the display name is the username. A non-empty nickname is stored without outer whitespace, and display uses that stored value. Internal spaces remain. A nickname change updates that display name immediately. A public Event shows the current nickname, or the username when there is none, without another Event save. | DEC-015, DEC-037, DEC-062 |
| BR-P4 | Login with a verified email and the correct password opens the personal Calendar. Unknown email, unverified registration, and wrong password share one failure result that does not reveal whether an account exists. Only a verified account can set a new password through recovery, after which the old password fails and every session already open ends. A save submitted but not finished when recovery completes writes nothing. A save that finished before recovery is kept. Completion itself does not open the personal Calendar. A later login with the new password opens it. Recovery of an unknown or unverified email uses that same failure result and does not verify the registration. Starting recovery shows that same result for a verified account and does not reveal that the account exists. Starting recovery sends the one-time proof only to a verified account. An unknown email and an unverified registration send nothing. Completing recovery requires the new password and a one-time proof sent only to that verified email. An unknown email, an unverified registration, a mismatched proof, a proof that is no longer valid, and a reused proof share one non-revealing failure and change nothing. A later proof makes every unused earlier proof no longer valid. The newest proof can still complete recovery. The proof lifetime remains open. A taken username, an unverified email, and a verified email share one registration failure that does not say which value is taken. An unverified registration holds its email and username until verification or cancellation. Registration sends a one-time proof only to that email. A matching proof verifies the registration. A mismatched, no-longer-valid, or reused proof does not. The verification-message lifetime remains OPEN. A verified account holds them until account deletion. Cancelling an unverified registration requires its email and password, does not delete a verified account, and fails without revealing anything when the email is unknown, the password is wrong, or the account is already verified. Verification that finishes first keeps the account. Cancellation that finishes first leaves verification with no registration. | DEC-015, DEC-022, DEC-024, DEC-025, DEC-026, DEC-049, DEC-051, DEC-061, DEC-066, DEC-073, DEC-075, DEC-076, DEC-077 |
| BR-P5 | A new Event is private unless the creator chooses public. Changing one occurrence's visibility detaches it. A series visibility change that does not also change title, location, or description updates every still-attached occurrence, including one that has started, and leaves that started occurrence's time and other content unchanged. | DEC-017, DEC-032, DEC-054 |
| BR-P6 | A save requires a non-empty trimmed title, a start, and a later end. Location and description may be empty. No date-only Event exists. An invalid save writes nothing. | DEC-017, DEC-019 |
| BR-P7 | Past, current, and future timed Events may be saved. Ended occurrences remain on the personal Calendar. | DEC-019 |
| BR-P8 | Daily, weekly, and monthly series do not end automatically. Weekly uses only the start weekday. Monthly requires a date that exists in every month. The repetition kind is fixed at creation, and an edit that changes it writes nothing. A rejected monthly preview names month types and lists concrete missing dates only inside 90 calendar dates from the save. | DEC-019, DEC-035, DEC-065 |
| BR-P9 | One modified occurrence detaches. Series edits and series deletion do not affect it. A deleted occurrence stays absent through later series edits until the series is deleted. The absence remembers that occurrence's original start instant. A weekday change does not suppress the new weekday, and timezone re-expansion does not recreate that occurrence. A later clock-time change on the same weekday leaves that date empty. A later clock-time change also leaves a deleted daily date and a deleted monthly date empty. A later series save does not restore that absence or reattach a detached occurrence. If the series save finishes first, a later deletion or detachment wins. A later detachment stores the complete content submitted with that detachment, and the series save's changes are not on that occurrence. Series time edits and timezone re-expansion move only attached occurrences that have not started. An occurrence has occurred when its start has been reached. | DEC-019, DEC-029, DEC-031, DEC-032, DEC-033, DEC-050, DEC-052, DEC-067, DEC-068, DEC-074 |
| BR-P10 | A conflict warning uses 90 calendar dates in the creator's current timezone, starting on the save date and including it. It includes a past overlap and an in-progress overlap inside that window, and counts a partial overlap at the far boundary. It excludes the Event being saved and its own attached occurrences, and includes a detached occurrence as another owned Event. It treats only a shared positive length as an overlap, lists title and times, and does not block saving. No in-window overlap lists no overlapping Event. A series save still says the repetition continues after 90 days, including when nothing overlaps, and that sentence is not a conflict warning. An overlap entirely after the window is not detected. | DEC-020, DEC-030, DEC-036, DEC-053, DEC-058, DEC-078 |
| BR-P11 | Clock times and calendar dates use the user's current calendar timezone. After a timezone change, attached occurrences that have already occurred keep their instants. A non-repeating Event keeps its absolute start and end, and only its displayed clock time changes. A detached occurrence is unchanged. Attached occurrences that have not occurred are expanded again at the same clock time in the new timezone. An entered missing local time cannot be saved, and an entered doubled local time must be chosen. A generated missing start, a missing end, or an interval that crosses a missing local hour skips that occurrence and keeps the series. A skipped date stays skipped after a later timezone change and after a later series time change. A generated doubled start waits for the creator's choice, stays unchosen after a timezone change, and is not compared until chosen. When the current timezone no longer doubles that clock time, the choice still offers the two original absolute instants. A chosen future doubled start keeps its chosen absolute instant after a later timezone change. Duration stays on the clock. | DEC-018, DEC-027, DEC-028, DEC-057, DEC-069, DEC-070, DEC-071 |
| BR-P12 | Account deletion removes the login, personal Calendar, and its Events together, or leaves the account unchanged. A deletion that stops early leaves all three in place. A save that finishes after completed deletion writes nothing. A save that finishes first is still removed when deletion then completes. The username is retired only when deletion completes. The email may be registered again. | DEC-022, DEC-039, DEC-050 |
| BR-L1 | Search is available only to a logged-in user. A username search returns at most one whole-value match. A nickname search returns accounts whose stored nickname equals the whole searched text. Results show the current nickname and username, or the username alone, and never the email. An empty search and a search with no match return no user. A no-match does not say whether the username never existed or was retired. | DEC-048, DEC-062, DEC-064 |
| BR-L2 | A deleted username and its old personal-calendar link reach no account and show no Calendar or Event. A new account that reuses the email has its own username and link. | DEC-047 |
| BR-L3 | A logged-in viewer of a public Event sees its title, time, location, description, username, and current nickname, with the time labeled in the viewer's timezone. The creator sees the creator's timezone. A private Event is not visible. Opening another person's public Calendar requires login. | DEC-016, DEC-037, DEC-056 |
| BR-L4 | A live sharing link shows the same public Events to a logged-in user who can open that Calendar and shows nothing to a logged-out person. A revoked personal link, a team link revoked while its creator remains, a team link stopped because its creator left, a team link after dissolution, and a sharing link after account deletion open no Calendar and show no Event. | DEC-040, DEC-059, DEC-072 |
| BR-L5 | A user may belong to more than one team. Each team has one Calendar. The creator is the only administrator while that creator remains. Leaving ends administration and nobody succeeds. Members edit only their own Events. Private Events stay hidden from other people. | DEC-021, DEC-042, DEC-043 |
| BR-L6 | Invitations are accepted or declined only by the verified invited account while logged in. Unknown, unverified, and retired usernames create nothing. Member and invitation lists show nickname and username and do not show email. Members do not see pending invitations. | DEC-044, DEC-060 |
| BR-L7 | Leaving and removal keep the member's Events on the team Calendar and list them in that member's account. Rejoin ends that list entry. Dissolution moves every Event, including an ended Event and a former member's Event, to its original creator's personal Calendar and moves absences with the series. The creator cannot dissolve after leaving. | DEC-041, DEC-045, DEC-046, DEC-055 |
| BR-L8 | Creating a team and its Calendar, accepting an invitation, leaving, removal, and dissolution each finish entirely or leave the prior state. An Event is not left in two Calendars or in none because a transition stopped halfway. | DEC-063 |

## 7. States

| Object | States | Transitions |
|---|---|---|
| Registration | Unverified; verified; cancelled | Registration sends a one-time proof to the registration email. A matching proof makes it verified. Cancellation removes an unverified registration. The last of verification or cancellation to finish determines the result. |
| Account | Verified; deleted | Deletion removes the login, personal Calendar, and its Events together, or leaves them all in place. |
| Session | Open; ended | Logout or completed recovery ends it. Recovery completion does not open a new session. |
| Event repetition | Non-repeating; daily; weekly; monthly | The kind is chosen at creation and does not change. |
| Occurrence | Attached and not started; attached and started; absent; detached; skipped; waiting for a doubled-start choice | A start instant moves it to started. Deletion makes it absent. Modifying one occurrence detaches it. A missing generated time skips it. An unchosen doubled start waits. |
| Team | Absent; active with its creator; active after the creator left; dissolved | Create makes it active. The creator leaving leaves it active with no administrator. Dissolution ends it and moves its Events. |
| Invitation | Absent; pending; ended | A verified username creates pending. Decline, cancellation, the creator leaving, or dissolution ends it. |
| Sharing link | Live; stopped | Revocation, the creator leaving, dissolution, or account deletion stops that address. Other live links remain. |

## 8. Acceptance criteria

The AC-P criteria apply to the first delivery. The AC-L criteria apply only to the later confirmed delivery. The same observable wording is in the approved baseline for every AC-P row.

| ID | Rule | Criterion |
|---|---|---|
| AC-P01 | BR-P3, BR-P4, DEC-077 | Given a new person, when they submit a username, an email, and a password and leave the nickname empty, then the account exists, it cannot log in before the email is verified, and its display name is the username. Registration sends a one-time proof only to that email. A matching proof verifies the account, and login with that email and password then opens the personal Calendar. A mismatched, no-longer-valid, or reused proof fails without revealing whether a registration exists and does not verify it. |
| AC-P33 | BR-P3, DEC-037, DEC-062 | Given a verified account, when the user saves a nickname that is only spaces and later saves ` Sam `, then the space-only value counts as no nickname and the display name becomes the username, then the stored nickname is `Sam`. A public Event shows `Sam` without being saved again. |
| AC-P02 | BR-P4, DEC-051 | Given a taken username, an email held by an unverified registration, and an email held by a verified account, when another registration uses each one, then all three fail with the same result, none of the results says which value is taken or whether an account is verified, and no second account is created. |
| AC-P24 | BR-P4, DEC-024, DEC-049 | Given an unverified registration, when the registrant submits its email and password without logging in, then the registration is gone and its username and email can be registered again. An unknown email, a wrong password, and a verified account all fail with the same result, reveal nothing, and change nothing. If verification finishes first, cancellation fails and the account stays verified. If cancellation finishes first, verification creates no account. |
| AC-P25 | BR-P4, DEC-025 | Given an unknown email, an unverified registration, and a wrong password, when each is used to log in, then all three attempts fail with the same result and none of the results reveals whether an account exists. A verified email with the correct password opens that user's personal Calendar. |
| AC-P26 | BR-P4, DEC-026, DEC-051, DEC-061, DEC-066, DEC-073, DEC-075, DEC-076 | Given a verified account that is already logged in, when recovery completes with the new password and a matching one-time proof sent only to that account's email, then the previous password fails, the open session ends and cannot continue editing, and completion itself does not open the personal Calendar. A later login with the new password opens it. A save submitted but not finished when recovery completes writes nothing, and the prior state remains. A save that finished before recovery is kept. Starting recovery for that verified account, an unknown email, and an unverified registration produces the same result and does not reveal whether an account exists. Starting recovery sends the proof only to the verified account. The unknown email and the unverified registration send nothing. An unknown email, an unverified registration, a mismatched proof, a proof that is no longer valid, and a second use of the same proof all fail the same way, reveal nothing, and change no password. After a later proof is sent, an earlier unused proof fails the same way, and the newest proof can complete recovery. |
| AC-P03 | BR-P2 | Given user A has a public Event and a private Event, when logged-in user B uses the first delivery, then B cannot open A's Calendar and cannot see either Event. |
| AC-P34 | BR-P2, DEC-038 | Given user A is logged out, when A or any other logged-out person opens A's Calendar, then neither person can see the Calendar or any Event on it. After A logs in, A sees that Calendar. |
| AC-P04 | BR-P5, BR-P6 | Given a verified user, when they save an Event titled `  Focus  ` from 09:00 to 10:00 and do not choose public, then the stored title is `Focus`, the Event is private, and the end is after the start. |
| AC-P05 | BR-P6 | Given a title that is empty after outer trim, or an end that is not after the start, when the user saves, then no Event is written. |
| AC-P30 | DEC-034 | Given a stored non-repeating Event, when the creator successfully edits its title and time, then the Calendar shows the new title and time and does not keep the previous values. When the creator deletes it, the Event is gone, cannot be restored, and is absent from later conflict comparison. A cancelled deletion leaves the stored Event unchanged. |
| AC-P35 | DEC-039, DEC-050 | Given two sessions of the same account both succeed at saving the same Event, when both have finished, then the stored Event is the complete content of the save that finished last. A failed save leaves the stored Event unchanged. A save that finishes after account deletion has completed writes nothing. A save that finishes first is removed when account deletion then completes. |
| AC-P06 | BR-P6 | Given a date-only value and no clock times, when the user saves, then no Event is written. |
| AC-P07 | BR-P7 | Given a verified user, when they save an Event whose end is already past, then the Event is stored and remains on that user's personal Calendar. |
| AC-P08 | BR-P8 | Given a weekly Event starting on Wednesday, when it repeats, then later attached occurrences are on Wednesday only. |
| AC-P09 | BR-P8, DEC-065 | Given a monthly date that does not exist in every month, when the user saves the series, then nothing is written. The preview names the types of month that lack the date and lists concrete missing dates only inside 90 calendar dates starting on the save date. It does not list every future month. Saving on 2026-01-01 for the 31st names months with fewer than 31 days. Within the 90 calendar dates starting that day, February has no 31st, and the preview lists that missing date. |
| AC-P10 | BR-P9, DEC-068 | Given one occurrence is modified, when the creator later changes or deletes the series, then the modified occurrence remains as saved. Given an attached occurrence titled Plan at 09:00, when a detachment submits Solo at 09:00 and a series save to 10:00 finishes first, then the finished detachment is Solo at 09:00 and is no longer attached. |
| AC-P11 | BR-P9 | Given a series has a past attached occurrence and a future attached occurrence, when the creator changes the series start to another weekday and time, then the past occurrence keeps its instant and the future occurrence uses the new weekday and time. An occurrence whose start has been reached and whose end has not keeps its instant. |
| AC-P12 | BR-P10, DEC-058 | Given a new Event overlaps another Event owned by the same creator, when the creator saves, then the save succeeds and the warning shows the other Event's title, start, and end. Changing only the title of an Event does not warn that the Event overlaps itself. An Event that ends when another owned Event starts does not produce a warning. Given a detached occurrence overlaps the series, when the creator saves the series, then the warning includes that detached occurrence. |
| AC-P13 | BR-P10 | Given a series save, when overlaps exist inside the 90 days from the save, then the warning lists those overlaps and says the repetition continues. That sentence does not mean a conflict was found after 90 days. |
| AC-P32 | BR-P10, DEC-036, DEC-053, DEC-078 | Given a save whose only overlap with another owned Event is entirely after the 90 calendar dates, or a save with no overlap, when the creator saves, then no overlapping Event is listed and the save succeeds. A series save still says the repetition continues after 90 days, including when no Event overlaps. That sentence is not a conflict warning. An overlap dated yesterday, an overlap with an Event already in progress, and an overlap that only partly crosses the far boundary are warned when their shared time falls inside the window. |
| AC-P14 | BR-P11 | Given the user changes calendar timezone without editing a series, when an attached occurrence that has already occurred is shown, then its absolute instant is unchanged and its clock label uses the new timezone. An attached occurrence that has not yet occurred is expanded at the same clock time in the new timezone. |
| AC-P15 | BR-P11 | Given the entered local time does not exist, or occurs twice and the user makes no choice, when the user saves, then no Event is written. Entering 02:30 on 2026-03-08 in America/New_York writes nothing. Entering 01:30 on 2026-11-01 in America/New_York and making no choice writes nothing. |
| AC-P27 | BR-P11, DEC-028, DEC-057, DEC-069, DEC-070, DEC-071 | Given a saved weekly series whose generated end does not exist on one later date, or whose interval would cross a missing local hour, when that date is reached by expansion, then that occurrence is absent, the series remains, and the creator can see that the date was skipped. A doubled generated start remains unsaved and out of conflict comparison until the creator chooses one instant. After the creator changes timezone, the skipped date stays absent and the unchosen start stays unchosen. The choice still offers the two original absolute instants, labeled in the timezone at the choice, when that clock time is no longer doubled. A future start the creator has already chosen keeps that absolute instant after another timezone change and remains in conflict comparison. A later series time change leaves the skipped date absent and applies the new time to other dates that have not started. |
| AC-P16 | BR-P12 | Given a user deletes the account, when deletion completes, then the login, personal Calendar, and its Events are gone, the username cannot be registered again, and the email can register a new account that does not contain the deleted Events. When deletion stops early, the login, personal Calendar, and Events all remain. |
| AC-P17 | BR-P3 | Given an account already uses a username, when another registration submits that username, then no second account is created. |
| AC-P18 | BR-P5 | Given one public Event and one private Event on a user's personal Calendar, when that user views the Calendar, then the user can tell which Event is public and which is private. |
| AC-P28 | BR-P5, DEC-032 | Given one occurrence of a private series is made public, when the creator later makes the series private and changes its time, then the detached occurrence stays public at its previous time and the not-yet-started attached occurrences become private at the new time. An attached occurrence that has started becomes private and keeps its time. |
| AC-P29 | DEC-033, DEC-054 | Given a series has a started occurrence and a not-yet-started occurrence, when the creator changes the series title, location, description, and visibility in one save, then the started occurrence shows the new text and visibility and keeps its time. The not-yet-started occurrence shows the new text, visibility, and time. A detached occurrence is unchanged. |
| AC-P19 | BR-P8 | Given a daily Event, when the series repeats, then an attached occurrence exists on each later calendar day at the start clock time in the user's current calendar timezone. |
| AC-P20 | BR-P8 | Given a monthly date that exists in every month, when the user saves the series, then the series is stored. |
| AC-P31 | BR-P8, DEC-035 | Given a saved daily Event, when the creator edits it and selects monthly, then nothing is written and the stored Event remains daily. |
| AC-P21 | BR-P9, DEC-031, DEC-050, DEC-052, DEC-067, DEC-074 | Given a weekly series, when the creator deletes one Wednesday occurrence and later changes the series to Thursday, then that original start stays absent and the Thursday occurrences appear. A timezone re-expansion does not recreate the deleted occurrence at the new clock instant. A series save that finishes after the deletion does not restore it. If the series save finishes first and the deletion finishes later, the occurrence stays absent. When the deleted occurrence is Wednesday 09:00 and the series later changes to Wednesday 15:00 before that date starts, that date stays empty and other Wednesdays that have not started use 15:00. When a daily 09:00 on 12 May or a monthly 12th at 09:00 is deleted and the series later changes to 15:00 before that date starts, that date stays empty and other dates that have not started use 15:00. |
| AC-P22 | BR-P9 | Given one detached occurrence and other attached occurrences, when the creator deletes the series, then the attached occurrences are gone and the detached occurrence remains. |
| AC-P23 | BR-P11 | Given a local time that occurs twice, when the user chooses one occurrence and saves, then the Event stores that chosen instant. Choosing the earlier 01:30 on 2026-11-01 in America/New_York stores that instant. |
| AC-L01 | BR-L1 | Given a logged-in user, when that user searches a whole username, then at most that one account is returned with its current nickname and username and without its email. A whole stored nickname returns every account with that nickname. A search for ` Sam `, an empty search, and a search with no match return no user. A logged-out person cannot search. |
| AC-L02 | BR-L2 | Given a deleted account, when a logged-in user searches its username or nickname or opens its old personal-calendar link, then no account, Calendar, or Event from that deleted account is opened. A new account that reuses the email has a different username and link. |
| AC-L03 | BR-L3 | Given user A has a public Event and a private Event, when logged-in user B opens A's public Calendar, then B sees the public Event's title, time, location, description, username, and current nickname in B's timezone, and B does not see the private Event or A's email. Logged-out B sees neither Event. |
| AC-L04 | BR-L4 | Given a live personal sharing link, when a logged-in user who can open that Calendar opens it, then that user sees the Calendar's public Events and not its private Events. A logged-out person sees no Event. A revoked personal link, a team link revoked while its creator remains, a team link stopped because its creator left, a team link after dissolution, and a link after account deletion open no Calendar and show no Event. |
| AC-L05 | BR-L5, BR-L6 | Given a user creates a team, when that user invites a verified username and that account accepts while logged in, then both are members, the team has one Calendar, and the creator is the only administrator. An unknown, unverified, or retired username creates no invitation. The member list shows nickname and username and does not show email. |
| AC-L06 | BR-L7, DEC-041 | Given a member leaves or is removed, when the transition finishes, then that person's Events remain on the team Calendar and appear in that person's retained-Event list. From that list, the former member can see, modify, and delete only those Events, and cannot invite, remove, dissolve, or manage sharing links. When that person rejoins, the list entry for that team ends and the Events are edited on the team Calendar. |
| AC-L07 | BR-L7, BR-L8 | Given the creator dissolves the team, when dissolution finishes, then every Event, including an ended Event and a former member's Event, is on its original creator's personal Calendar, absences moved with their series, and no Event remains on the team Calendar. A dissolution that stops halfway leaves the prior state. |
| AC-L08 | BR-L5 | Given the team creator leaves while other members remain, when the leave finishes, then the creator is no longer a member or administrator, nobody succeeds, pending invitations cannot be accepted, existing team links open nothing, and the team Calendar and its Events remain. |
| AC-P36 | BR-P11, DEC-018 | Given a non-repeating Event, when the user changes calendar timezone and does not edit the Event, then its absolute start and end stay the same and its clock label uses the new timezone. A detached occurrence stays unchanged. |
| AC-P37 | BR-P5, BR-P7, DEC-017, DEC-019 | Given a verified user, when they choose public before saving a new Event, then the stored Event is public. An Event that crosses the current instant, and a series whose start is already past, are stored. |
| AC-P38 | BR-P11, DEC-028 | Given a generated start that does not exist on that date, when the series expands, then that occurrence is absent, the series remains, and the creator can see that the date was skipped. A deleted occurrence is not shown as a cancelled Event. |
| AC-P39 | BR-P3, BR-P4, DEC-025, DEC-062 | Given a nickname saved as `Sam Lee`, when it is shown, then the internal space remains. Starting recovery for an unknown email produces the same failure result as a failed login. |
| AC-P40 | BR-P10, DEC-020 | Given a warning for an overlapping owned Event, when it is shown, then it lists title, start, and end and does not show an email address. |
| AC-L09 | BR-L5, DEC-020, DEC-043 | Given a team Calendar, when a logged-in non-member opens it, then that person sees only public Events. A current member sees every public Event and private Events that member created, and can modify or delete only Events that member created. A logged-out person sees no Calendar and no Event. The conflict warning is shown only to the owning creator and includes team Events that creator still owns. A member who is not the administrator cannot invite, remove, dissolve, or manage sharing links. The creator can create the first team Event. |
| AC-L10 | BR-L6, DEC-044, DEC-060 | Given a team, when the administrator invites an existing member or invites the same pending person again, then no new invitation is created and the existing membership or pending invitation remains. A different logged-in user cannot accept or decline it. The invited account can decline, and cannot accept after the invitation has ended. The administrator sees the pending row. A current member sees the member list and does not see pending invitations. |
| AC-L11 | BR-L4, BR-L7, BR-L8 | Given one Calendar with two sharing links, when one link is revoked, then the Calendar, its Events, and the other link remain. A former member sees, modifies, and deletes only that member's retained Events, cannot open the rest of the team Calendar, cannot see another person's Events, cannot create a team Event, and cannot invite, remove, dissolve, or manage sharing links. An ended team Event stays on the team Calendar until dissolution and remains in its creator's conflict comparison. Creating a team, accepting, leaving, or removal that stops halfway leaves the prior state. |
| AC-L12 | BR-L1, BR-L2, BR-L3 | Given a nickname stored from ` Sam `, when a logged-in user searches `Sam`, then that account is returned. A search for ` Sam ` returns no user. A username search for text that equals only another person's nickname returns no user. A logged-out person who opens a deleted account's old personal-calendar link sees no Calendar and no Event. A public Event with an empty location shows that field empty, and the viewer's timezone label is shown while the stored instant is unchanged. |
| AC-L13 | DEC-013, DEC-083, DEC-084 | Given an Event saved in the browser, when the same account uses the desktop app, then that account sees the same Calendar and Event. |

## 9. Traceability

| Flow | Rules | Criteria |
|---|---|---|
| Register and log in | BR-P3, BR-P4 | AC-P01, AC-P02, AC-P17, AC-P24, AC-P25, AC-P26, AC-P33 |
| See own visibility | BR-P5 | AC-P18, AC-P28 |
| Personal Calendar privacy in the first delivery | BR-P1, BR-P2 | AC-P03, AC-P34 |
| Save an Event | BR-P5, BR-P6, BR-P7, DEC-034, DEC-039 | AC-P04, AC-P05, AC-P06, AC-P07, AC-P30, AC-P35, AC-P37, AC-P39, AC-P40 |
| Repeat and series edits | BR-P8, BR-P9, DEC-033 | AC-P08, AC-P09, AC-P10, AC-P11, AC-P19, AC-P20, AC-P21, AC-P22, AC-P29, AC-P31 |
| Conflict warning | BR-P10 | AC-P12, AC-P13, AC-P32 |
| Timezone | BR-P11 | AC-P14, AC-P15, AC-P23, AC-P27, AC-P36, AC-P38 |
| Delete the account | BR-P12 | AC-P16 |
| Search and public Calendar | BR-L1, BR-L2, BR-L3 | AC-L01, AC-L02, AC-L03, AC-L12 |
| Sharing links | BR-L4 | AC-L04, AC-L11 |
| Teams | BR-L5, BR-L6, BR-L7, BR-L8 | AC-L05, AC-L06, AC-L07, AC-L08, AC-L09, AC-L10, AC-L11 |
| Desktop | DEC-083, DEC-084 | AC-L13 |

## 10. Open questions

| Item | Status | Effect |
|---|---|---|
| Username characters and length, password rules, verification-message lifetime, recovery-proof lifetime, and changing the account email | OPEN, DEC-023 | Not a requirement. Registration still requires a username, email, and password. Recovery still requires the one-time email proof. |
| Deleting an account that still belongs to a team | Unresolved for the later team delivery, DEC-022 | Cannot occur in the first delivery. |
| How many personal Calendars one user may own beyond the personal calendar page | Not decided, DEC-014 | The first delivery uses the personal Calendar confirmed for that user. |
| Web, server, and desktop technology | Not selected, DEC-013 | No implementation choice is authorized. |
| How long a login session lasts | Not decided, DEC-038 | Login is still required before a Calendar opens. Recovery still ends sessions that are already open. |
| Performance, availability, and accessibility | OPEN, DEC-079 | Not a requirement. No response time, availability proportion, or accessibility standard is set. |

## 11. Non-functional scope

Performance, availability, and accessibility remain unresolved. This PRD sets no response time, availability proportion, or accessibility standard. (DEC-079)

A named save, deletion, recovery, team transition, or account deletion that does not finish leaves the prior state. (DEC-039, DEC-049, DEC-050, DEC-063, DEC-073) The email address is not shown in search results, public Events, conflict warnings, or team member and invitation lists. (DEC-015, DEC-020, DEC-048, DEC-060)

## 12. Approval

This PRD version 0.1 is APPROVED. The user approved it on 2026-11-24. See DEC-080. The requirements baseline approval and the PRD quality audit did not approve it. Section 2A is APPROVED. The user approved it on 2026-11-26. See DEC-084. No PRD quality audit reviewed section 2A. Neither approval authorizes technical design or implementation.
