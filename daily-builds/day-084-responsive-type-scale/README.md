# Day 084 — Responsive Type Scale

Generate a bounded CSS clamp expression and explore its linear interpolation with a local browser tool. It solves the small problem of calculating a fluid font size between two chosen viewport widths.

## Run
Serve this directory with `python3 -m http.server 8000` and open http://localhost:8000.

## Tests
Use Node.js 18+ and run `node --test test.mjs`. No packages are required.

## How to use
Choose minimum/maximum font sizes (12–96px) and increasing viewport endpoints (240–3840px), then generate CSS. Move the model-width slider to inspect the calculated size. Select the read-only output to copy it.

## Limits
The generated rem conversion assumes a 16px root. The slider renders a pixel-sized specimen, not an embedded browser viewport. Root preference changes and zoom are not simulated. Validate exported CSS with real content and accessibility settings; this tool does not certify readable or accessible typography.

## Skills practiced
Linear interpolation, CSS clamp/rem/vw, responsive forms, finite-number validation, semantic labels and Node tests.

## Next improvement
Add an iframe-based live CSS preview with editable root size and browser interaction tests.
