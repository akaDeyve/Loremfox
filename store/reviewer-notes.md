# Notes to reviewer – Loremfox

Paste the section below into "Notes to Reviewer" when uploading a version.

---

**Build from source**

The uploaded package is built from the attached source archive with esbuild (bundled + minified).

- Tested on: Windows 11, Node.js 26.14, npm 11.21 (any OS with Node.js ≥ 20.19 works)
- Commands, run in the root of the source archive:
  1. `npm ci`
  2. `npm run build`
- Output: `dist/` (exactly the content of the uploaded package). `scripts/build.mjs` copies
  `public/` (manifest, locales, icons) and bundles `src/background/main.ts` → `background.js`.
  The function `insertIntoPage` (`src/content/insert.ts`) is part of that bundle and is injected
  with `scripting.executeScript({ func, args })`.

**Third-party code:** none at runtime (dev dependencies only: esbuild, TypeScript, web-ext, sharp).

**Permissions**

- `menus`: the context menu with all insert options.
- `activeTab` + `scripting`: after the user picks a menu entry or presses Alt+I, `insertIntoPage`
  is injected into the active tab to insert the generated text into the focused/clicked field.
  No host permissions, no static content scripts.
- `clipboardWrite`: when the menu is used outside of an editable field, the text is copied instead.
- `storage`: the settings checkboxes and the last menu choice (`storage.local`).

**Data:** no network requests, no remote code, no data collection (`data_collection_permissions: none`).
The `document.execCommand('insertText' | 'insertHTML')` calls insert generated lorem ipsum
(HTML-escaped), never page or remote content.

**How to test**

1. Open a page with a form, e.g. https://httpbin.org/forms/post
2. Right-click the field → "Insert Lorem Ipsum" → "1 paragraph"
3. Press Alt+I in another field: the last choice is inserted again
