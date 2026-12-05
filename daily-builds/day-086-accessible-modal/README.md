# Day 086 — Accessible Modal

A dependency-free example for editing a synthetic project title without losing track of focus or accidentally applying cancelled drafts. It uses a named native HTML dialog opened with showModal.

## Run
Serve with `python3 -m http.server 8000` and open http://localhost:8000.

## Test
Run `node --test test.mjs` with Node.js 18+. No dependencies.

## Try
Open the dialog, edit and save. Reopen, change the draft and Cancel or Escape: the saved value stays unchanged. Submit whitespace to see the linked validation error. Use Tab and Shift+Tab to inspect native modal navigation.

## Accessibility behavior
Explicit accessible name/description, a labeled input with help and error associations, aria-invalid on rejected input, an alert for errors, initial field focus and focus return to the opener. showModal supplies native modal behavior instead of a custom focus trap. The dialog scrolls when its content exceeds the viewport.

## Scope
No network or persistence. Unit tests verify validation and close outcomes, not browser focus or screen-reader behavior. The project name describes its intent, not a conformance certification. Real browser and assistive-technology testing is still required.

## Skills practiced
Native dialog semantics, focus lifecycle, draft-versus-saved state, validation feedback, responsive CSS and Node tests.

## Next improvement
Add browser tests for Tab order, Escape, validation focus and return focus, followed by screen-reader checks.
