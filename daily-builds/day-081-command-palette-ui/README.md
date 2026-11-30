# Day 081 — Command Palette UI

Command Palette UI is a small browser interface for finding and selecting a command without hunting through menus. It demonstrates filtering, wraparound keyboard navigation, an accessible modal dialog and reliable focus return. The six included commands are inert examples; selecting one only updates an on-page status message.

## Run

Serve the directory with any static web server. Python is one convenient option:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`, select **Open command palette**, or press `Ctrl+K`/`Command+K`.

## Test

Requires Node.js 18 or newer and no installed packages:

```bash
node --test test_palette.mjs
```

The tests cover query normalization, label and group matching, multi-term searches, empty results, wraparound navigation, Home/End behavior, invalid navigation input and command lookup.

## Accessibility behavior

- Native modal dialog with an explicit accessible name
- Search input exposes combobox, listbox and active-option relationships
- Arrow keys, Home, End, Enter and Escape are supported
- Closing returns focus to the opener
- Visible high-contrast focus styles and a polite selection announcement
- Mouse and touch selection remain available

This focused demo is not a complete application shell. A production palette would need commands tied to real routes or actions, authorization checks, localization and browser-assisted accessibility testing.

## Skills practiced

- Accessible dialog and listbox semantics
- Keyboard interaction and focus management
- Responsive neo-brutalist UI design
- Pure JavaScript search and navigation logic
- Node's built-in test runner

## Next improvement

Add grouped results with recent-command ranking while preserving predictable keyboard order and announcements.
