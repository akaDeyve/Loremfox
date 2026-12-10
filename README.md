<p align="center">
  <img src="public/icons/icon.svg" width="120" alt="Loremfox logo: the letters Li on an indigo square">
</p>

<h1 align="center">Loremfox</h1>

<p align="center">
  <b>Lorem ipsum and test data for any form field, one right-click away.</b><br>
  Words · Sentences · Paragraphs · Exact length · Names, emails, addresses …
</p>

<p align="center">
  <img alt="Version 1.2.0" src="https://img.shields.io/badge/version-1.2.0-blue">
  <img alt="Firefox 142+" src="https://img.shields.io/badge/Firefox-142%2B-FF7139?logo=firefoxbrowser&logoColor=white">
  <img alt="Manifest V3" src="https://img.shields.io/badge/manifest-v3-blue">
  <img alt="Languages: English, German" src="https://img.shields.io/badge/i18n-EN%20%7C%20DE-informational">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-green"></a>
</p>

<p align="center"><b>English</b> · <a href="README.de.md">Deutsch</a></p>

Right-click a field and Loremfox inserts lorem ipsum or test data into `<input>`, `<textarea>`
and `contenteditable` elements, also inside iframes and open shadow DOMs. Outside of a field the
menu copies the text to the clipboard instead. Menu texts follow the browser language (English
or German); the test data (names, addresses, phone numbers, dates) is German-style.

**Privacy:** no network requests, no data collection. Loremfox only touches a page when you
pick a menu entry or press the shortcut (`activeTab`).

Part of the **-fox** family of small Firefox developer tools:
[Lightfox](https://github.com/akaDeyve/lightfox) (page audits) ·
[Pickfox](https://github.com/akaDeyve/pickfox) (DOM context for LLMs) ·
**Loremfox** (lorem ipsum & test data).

## Context menu

```text
Insert Lorem Ipsum               (outside of fields: "Copy" → clipboard)
├─ Repeat: 1 paragraph   Alt+I
├─ 1 sentence
├─ 1 paragraph
├─ Words        ▸ 1 · 3 · 5 · 10 · 25 · 50 · 100
├─ Sentences    ▸ 2 · 3 · 5 · 10
├─ Paragraphs   ▸ 2 · 3 · 5 · 10
├─ Characters   ▸ 10 · 50 · 100 · 255 · 500 · 1000 · 5000  (exact length)
├─ Test data    ▸ Heading · Bullet list | Name · Email · Phone · URL · Address · Date · Number
└─ Settings ▸
   ☑ Start with "Lorem ipsum dolor sit amet…"
   ☐ Replace the field's content
   ☑ Respect the field's maxlength
   ☑ Matching data for email/URL/phone/number fields
   ☑ Rich text: paragraphs as <p>, lists as <ul>
```

## Shortcut

<kbd>Alt</kbd>+<kbd>I</kbd> inserts the last choice from the menu again (default: 1 paragraph).
Change it under `about:addons` → gear icon → *Manage Extension Shortcuts*.

## Quick start

```bash
npm install
npm run build      # → dist/
npm start          # build + start Firefox with the extension (web-ext)
```

Or load it manually: `about:debugging` → **This Firefox** → **Load Temporary Add-on** →
`dist/manifest.json`. After every build click **Reload** there.

| Command | Description |
| --- | --- |
| `npm run dev` | Build in watch mode |
| `npm run check` | Typecheck + build + `web-ext lint` |
| `npm run icons` | Regenerate PNG icons from `public/icons/icon.svg` |
| `npm run release` | Check, then build the AMO package and source archive (see [Publishing](#publishing-on-addonsmozillaorg)) |

## How it works

```mermaid
sequenceDiagram
    participant U as User
    participant B as Background
    participant P as Page (field)
    U->>B: context menu entry / Alt+I
    B->>B: generate text (lorem.ts), remember choice
    B->>P: executeScript(insertIntoPage, payload)
    P-->>B: inserted / no-field / no-focus
    B->>U: not inserted? → copy to clipboard
```

```text
src/
  background/   event page: main.ts (menu + shortcut handlers, injection, clipboard)
                menu.ts (context menu, IDs ↔ spec) · lorem.ts (text + test data) · settings.ts
  content/      insert.ts: function injected into the page (must be self-contained!)
  shared/       types.ts · i18n.ts (browser.i18n, typed keys)
public/         manifest.json · _locales/ (en, de) · icons/
scripts/        build.mjs (esbuild → 1 IIFE bundle) · build-icons.mjs
store/          AMO listing texts (EN/DE) · notes for AMO reviewers
```

`insertIntoPage` is serialized by `scripting.executeScript({ func })`, so it may not use imports
or anything outside its own body.

## Publishing on addons.mozilla.org

```bash
npm ci
npm run release    # typecheck + build + lint → web-ext-artifacts/loremfox-<version>.zip
                   #                             + web-ext-artifacts/loremfox-source.zip
```

The bundle is minified, so AMO needs the source code too: upload `loremfox-<version>.zip` as
the add-on and `loremfox-source.zip` (a `git archive` of `HEAD`, so commit first) as the
source. Listing texts and the notes for reviewers are in [`store/`](store/).

Changes: [CHANGELOG.md](CHANGELOG.md) · License: [MIT](LICENSE)
