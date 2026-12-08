# Day 089 — Kanban Mini

A small browser board for tracking tasks from Todo to Doing to Done. Native column selectors let people move tasks without dragging.

## Run
From this directory, run `python3 -m http.server 8000`, then open http://localhost:8000.
Run logic tests with `node --test test.mjs` (Node.js 18+).

## Use
Add a task (1–120 characters), choose its destination column, or remove it. Tasks exist only in memory; reloading clears them. Do not use this as durable task storage.

## Skills practiced
Semantic HTML, responsive CSS, native keyboard controls, focus restoration after updates, polite status announcements, immutable JavaScript state, and Node's built-in test runner.

Eight tests cover title validation, unique identifiers, movement, removal, invalid operations, and immutability. Browser and screen-reader testing are still needed.

## Next improvement
Add an explicit export/import workflow so users can retain a board without introducing a server.
