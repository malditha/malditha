# Day 087 — Toast Queue

A small dependency-free browser demo for presenting short non-critical messages in FIFO order. Up to five messages are held in memory; only the current message is announced and it stays visible until dismissed.

## Run
Serve with `python3 -m http.server 8000` and open http://localhost:8000.

## Test
Run `node --test test.mjs` with Node.js 18+. No packages.

## Try
Add several messages, dismiss them in order, fill all five slots and dismiss one before adding another. Inputs are trimmed and bounded to 120 characters.

## Accessibility intent
Native labeled controls, a polite atomic status region, no automatic dismissal and no focus stealing on arrival. Dismissing the final message returns focus to the input because its dismiss button becomes disabled. Critical errors or required actions need a durable interface, not only a toast.

## Scope
No timers, animation, network or persistence. Unit tests cover the queue model, not live-region or browser focus behavior. Screen-reader and browser interaction testing remain necessary.

## Skills practiced
Immutable queue operations, FIFO state, capacity validation, deliberate notification lifetime, semantic UI and Node tests.

## Next improvement
Add browser tests and screen-reader checks for repeated text, queue transitions and final-dismiss focus.
