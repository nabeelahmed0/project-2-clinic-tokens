# spec.md: WHAT we are building

## Goal
Provide a simple one-day clinic token page so staff can issue, view, cancel, and call patient tokens without desk crowding or turn disputes.

## Features
- Book a patient token by name and phone number.
- Cancel an existing waiting token.
- Call the lowest-numbered waiting token.
- Show every token with its patient details and status: waiting, called, or cancelled.
- Persist token data locally so it remains after a page refresh.

## Rules
(Use the same numbers as client-brief.md.)
- R1: A booking requires a name and a phone number. Tokens start at 1 and increase by 1.
- R2: A phone number cannot have more than one waiting token. After its token is called or cancelled, the phone number may be used again.
- R3: The daily limit is 20 patients. Cancelled tokens do not count toward the limit; called patients do count.
- R4: Only a waiting token can be cancelled. A cancelled token number is never reused.
- R5: Call next selects the lowest waiting token and changes it to called.
- R6: Refused actions and an empty waiting queue do not change data and display a clear message.
- R7: Token data remains available after refreshing the page.

## Edge cases
(What can go wrong? What should the app do then?)
- Missing name: refuse the booking with a clear message.
- Missing phone number: refuse the booking with a clear message.
- Duplicate waiting phone number: refuse the booking without changing the token list.
- Booking at the 20-patient limit: refuse the booking without changing the token list.
- Cancelling a cancelled or already-called token: refuse the action without changing the token.
- Calling next when nobody is waiting: return a clear message without changing the tokens.
- Invalid or unknown token cancellation: refuse the action without changing the token list.
- Restoring saved data: load it when the page opens; preserve the saved waiting, called, and cancelled statuses.

## Not included
(What are we NOT building?)
- Login or user accounts.
- SMS or other patient notifications.
- Automatic day rollover or reset.
- Editing patient details after booking.
- Multi-clinic or multi-day queue management.

## Change log
- Version 1: first version
