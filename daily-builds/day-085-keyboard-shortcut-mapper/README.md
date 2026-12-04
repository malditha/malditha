# Day 085 — Keyboard Shortcut Mapper

Plan up to 50 action/shortcut pairs, normalize supported modifier aliases and flag duplicate combinations. Remove entries and select the read-only JSON export to copy the reviewed map.

## Run
Serve this directory with `python3 -m http.server 8000` and open http://localhost:8000.

## Test
With Node.js 18+, run `node --test test.mjs`. No dependencies.

## Scope
The app plans mappings only. It never installs shortcuts, listens for key combinations, calls a network service or persists data. Supported syntax is shown next to the input. Duplicate detection is limited to this map, not the browser, OS, assistive technology or keyboard layout. Single-character shortcuts require further accessibility design before implementation.

## Skills practiced
Normalization, duplicate detection, bounded input validation, semantic forms/tables, polite feedback and Node tests.

## Next improvement
Add explicit platform and context fields so separate shortcut scopes can be reviewed without implying universal compatibility.
