<p align="center">
  <img src="public/icons/icon.svg" width="120" alt="Loremfox logo: the letters Li on an indigo square">
</p>

<h1 align="center">Loremfox</h1>

<p align="center"><b>English</b> · <a href="README.de.md">Deutsch</a></p>

## Tech stack

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Firefox 142+](https://img.shields.io/badge/Firefox-142%2B-FF7139?logo=firefoxbrowser&logoColor=white)
![Manifest V3](https://img.shields.io/badge/manifest-v3-blue)
![esbuild](https://img.shields.io/badge/esbuild-FFCF00?logo=esbuild&logoColor=black)

## Version

**1.2.0** · [Changelog](CHANGELOG.md)

## Description

Lorem ipsum and test data for any form field. Right-click a field and pick words, sentences,
paragraphs, an exact length or test data such as names, emails and addresses (German-style).
<kbd>Alt</kbd>+<kbd>I</kbd> repeats the last choice. Outside of a field the text goes to the clipboard.

**Privacy:** no network requests, no data collection.

Build and start: `npm install`, then `npm start` opens Firefox with the extension.

License: [MIT](LICENSE)

## Screenshots

<p align="center">
  <img src="docs/screenshot.png" width="640" alt="Demo form filled by Loremfox with an email, a URL, a number and lorem ipsum">
  <br><sub>Demo form filled with Alt+I</sub>
</p>

## Code structure

```mermaid
flowchart LR
    main["src/background/main.ts<br/>menu + shortcut handlers"] --> menu["menu.ts<br/>context menu"]
    main --> lorem["lorem.ts<br/>text + test data"]
    main --> settings["settings.ts<br/>last choice, options"]
    main -->|executeScript| insert["src/content/insert.ts<br/>inserts into the field"]
    shared["src/shared/<br/>types · i18n"] -.-> main
    shared -.-> menu
```
