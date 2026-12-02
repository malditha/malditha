# Day 083 — Loading State Lab

A small browser lab for reviewing pending, success, error and cancellation states before connecting a UI to a real service. It uses synthetic sample items and local timers, with no network calls or persistent storage.

## Run
Serve the directory with `python3 -m http.server 8000`, then open http://localhost:8000.

## Test
Run `node --test test.mjs` with Node.js 18+. No dependencies.

## Try it
Choose a delay and outcome. Start a simulation, cancel a pending request, retry a failed one and compare the feedback. Outcome and delay are captured when starting. The start button prevents duplicate pending requests.

## Accessibility
Visible labels, native controls, a polite status outside the busy region, an aria-busy result section, and reduced-motion CSS are included. Cancellation returns focus to Start. This is not a browser or screen-reader conformance audit.

## Skills practiced
Explicit state transitions, stale-result guards, request cancellation, accessible feedback, responsive CSS and Node tests.

## Next improvement
Add browser interaction tests covering timer completion, focus and status announcements.
