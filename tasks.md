# tasks.md: small steps in order

Write 5 to 8 tasks. Each one needs its rule numbers and a check.

- [x] Task 1 (R1, R6): Add clinic creation and booking validation for name and phone. Check: missing name or phone is refused clearly and does not change tokens.
- [ ] Task 2 (R1, R4): Assign sequential token numbers and preserve cancelled numbers. Check: the first token is 1 and later bookings never reuse a cancelled or missing number.
- [ ] Task 3 (R2): Prevent duplicate waiting phone numbers. Check: a duplicate waiting phone is refused, while a phone can book again after call or cancellation.
- [ ] Task 4 (R3, R6): Enforce the 20-patient limit. Check: a 21st active or called patient is refused and cancelled patients do not count toward the limit.
- [ ] Task 5 (R4, R6): Implement cancellation for waiting tokens only. Check: waiting tokens are cancelled; called, already cancelled, or unknown tokens are refused clearly.
- [ ] Task 6 (R5, R6): Implement call next. Check: the lowest waiting token becomes called, and an empty waiting queue is refused without changes.
- [ ] Task 7 (R7): Connect ui.js to localStorage and render token status. Check: refreshing the page restores saved tokens and the page displays waiting, called, and cancelled states.
