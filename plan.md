# plan.md: HOW we will build it

## Files
(What does each file do?)
- index.html: contains the page structure and loads logic.js and ui.js with normal script tags.
- logic.js: owns the clinic rules and token state transitions; it must not access the DOM or localStorage.
- ui.js: handles page buttons, form input, rendering, messages, and saving/loading token data through localStorage.
- test-tool.js, tests.html, and tests.js: existing test infrastructure that must not be changed.

## Data
(What do we save, and what does it look like?)
- Save a token array in localStorage under one application key.
- Each token object has this shape: `{ token: number, name: string, phone: string, status: "waiting" | "called" | "cancelled" }`.
- The active clinic limit is the normal limit of 20 unless createClinic receives a custom limit.
- The next token number continues to increase for every successful booking, including after cancellations.

## Functions
(Which function follows which rule?)
- `createClinic({ limit, tokens })`: creates the clinic model with the supplied limit and saved tokens, or the defaults.
- `book({ name, phone })`: implements R1, R2, R3, and R6 by validating input and adding the next waiting token only when allowed.
- `cancel(token)`: implements R4 and R6 by cancelling only a matching waiting token.
- `callNext()`: implements R5 and R6 by marking the lowest waiting token as called.
- `getTokens()`: implements R7's in-page data view by returning the full token list.
- ui.js: maps button actions to these functions, renders status changes, shows clear refusal messages, and calls localStorage for R7.

## How we will test
- Run the existing T1 to T8 tests in tests.html without modifying test-tool.js or tests.js.
- Verify successful booking, duplicate-phone refusal, cancellation rules, limit enforcement, call-next ordering, and persistence behavior.
- Verify that refused actions and an empty call-next queue leave token data unchanged.
