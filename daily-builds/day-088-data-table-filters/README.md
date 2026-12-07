# Day 088 — Data Table Filters

A dependency-free browser table for narrowing six synthetic project records by name, category and status. It solves a focused UI problem: combining text and facet filters while making the result count and empty state clear.

## Run
Serve with `python3 -m http.server 8000` and open http://localhost:8000.

## Tests
Run `node --test test.mjs` with Node.js 18+. No dependencies.

## Try
Search for a name, select a category and status, and observe their intersection. Search terms must all appear in the name. Clear filters restores every row. A no-results message suggests broadening or clearing the filters.

## Accessibility intent
Native labeled controls, column and row headers, a table caption, a polite result count and a keyboard-focusable horizontal scroll region. Real browser and screen-reader testing remains necessary.

## Scope
Fixed synthetic data only; no network, persistence, sorting or pagination. Logic tests verify filtering and stable order, not browser interaction or accessibility conformance.

## Skills practiced
Pure filtering, intersection semantics, immutable data handling, semantic tables, responsive overflow and Node tests.

## Next improvement
Add browser tests for resetting filters, keyboard scrolling and result announcements.
