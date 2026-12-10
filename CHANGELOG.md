# Changelog

All notable changes to Loremfox (formerly *Lorem Ipsum Inserter*) are documented in this file.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) ·
Versioning: [Semantic Versioning](https://semver.org/).

## [1.2.0] – 2026-12-10

Renamed to **Loremfox** and prepared for publishing on addons.mozilla.org.

### Added

- **English UI** (default) next to German via `public/_locales/` (`browser.i18n`), typed keys in
  `src/shared/i18n.ts`. Menu texts follow the browser language.
- PNG icons (16–512 px) generated from `public/icons/icon.svg` (`npm run icons`, sharp).
- `data_collection_permissions: none`, `homepage_url` and `author` in the manifest.
- `npm` scripts as in Lightfox and Pickfox: `build`, `dev`, `icons`, `typecheck`, `lint`,
  `check`, `start`, `package`, `source`, `release`.
- `store/`: AMO listing texts (EN/DE) and notes for reviewers.
- `README.md` (English), `README.de.md` (German) and this changelog.

### Changed

- **Renamed** from *Lorem Ipsum Inserter* to **Loremfox** (repository `akaDeyve/loremfox`, npm
  package `loremfox`), part of the -fox family next to Lightfox and Pickfox.
- **Add-on ID** is now `loremfox@akadeyve.github.io` (was `lorem-ipsum-inserter@local`).
- **Minimum Firefox version is now 142** (was 128): the first version that supports
  `data_collection_permissions` on desktop and Android, so AMO validates without warnings.
- Project layout like Lightfox and Pickfox: `src/background/` (main, menu, lorem, settings),
  `src/content/insert.ts`, `src/shared/` (types, i18n), `scripts/`.
- Build with esbuild (`scripts/build.mjs`) instead of Vite; same output (one IIFE
  `background.js`).
- Stricter `tsconfig.json` (same as the other two, incl. `noUncheckedIndexedAccess`).

### Removed

- Vite (`vite.config.ts`) and `@types/node`.
- `npm run zip` (needed the `zip` tool, missing on Windows); use `npm run package`.

## [1.1.0]

First public version as *Lorem Ipsum Inserter*: context menu with words, sentences, paragraphs,
exact character counts and test data, settings submenu, Alt+I to repeat the last choice.
