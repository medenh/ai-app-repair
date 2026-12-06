# A form that claims success when nothing saved

An original, synthetic before/after demonstration by medenh. The defect was deliberately introduced for this example. It is not a customer case, a recovered revenue claim, or a run inside Lovable, Bolt or Supabase.

## Expected behavior

A nonempty request is confirmed only after a successful response with a record ID. An unsuccessful save keeps the entered text and allows a retry. Rapid submission while a save is pending must not create a second request.

## Reproduction

Open [the interactive demo](https://medenh.github.io/ai-app-repair/demo/). Each panel has a separate in-memory save stub. The first attempt returns a simulated 503 response; the next can succeed.

1. Submit the before form. It claims success, clears the input and ends with zero stored requests.
2. Submit the repaired form. It displays an error, retains the input and shows zero stored requests.
3. Retry the repaired form. It confirms DEMO-1 and shows one stored request.

The counters refer only to the page's in-memory stub. Reload/reset clears them. No network request or real database is used.

## Repair

Compare [before.mjs](site/demo/before.mjs) with [after.mjs](site/demo/after.mjs). The repair awaits the response, checks its success flag and confirmation ID, preserves failed input, handles thrown errors, and guards pending/completed submissions. User-visible values are written as text.

## Verification

Seven Node tests passed with zero failures. See [the executed output](evidence/node-tests.txt) and [test source](tests/repair.test.mjs).

| Check | Executed result |
| --- | --- |
| Reproduce the intentionally faulty version | False success, cleared text, zero stored rows |
| Failed save after repair | Error visible; text retained; no saved ID |
| Retry | One saved record with the original text and confirmation ID |
| Rapid double-submit / completed submit | One save attempt and one stored row |
| Thrown exception | Error state; text retained |
| Blank input | No save attempt |
| Success-shaped response without an ID | Error state; text retained |

Re-run from the repository root with Node 20+: `node --test tests/repair.test.mjs`.
Preview with Python 3: `python3 -m http.server 4193 --bind 127.0.0.1 --directory site`.

These tests verify this small JavaScript demonstration. They do not establish behavior in a customer's app, a production integration, a real database, or every browser/platform. A real engagement requires its own reproduction and acceptance check.

## Service

[One accepted app bug, US$149](https://medenh.github.io/ai-app-repair/). Start with a scope check, agree the issue and delivery date before payment. AI assistance is used; client data-processing restrictions must be agreed before source is shared. Private client code is not published as a case study without permission.
