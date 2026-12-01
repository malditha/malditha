# Day 082 — Empty State Gallery

An interactive, dependency-free browser gallery that helps distinguish first-use, no-results and error states. Recovery actions add synthetic sample items, clear the search or dismiss a simulated failure. It performs no network requests and stores nothing persistently.

## Run
Serve this directory with `python3 -m http.server 8000`, then open http://localhost:8000.

## Test
Run `node --test test.mjs` with Node.js 18+.

## Skills practiced
Semantic headings and labels, polite status feedback, focus return after recovery, responsive CSS, pure state selection and Node tests.

## Try it
Start empty, add samples, search for an absent word, clear the query, and simulate an error. Retry preserves the existing in-memory samples. Reset returns to first use.

## Next improvement
Add screen-reader and browser interaction tests for the recovery actions.
