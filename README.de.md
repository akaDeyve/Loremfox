<p align="center">
  <img src="public/icons/icon.svg" width="120" alt="Loremfox-Logo: die Buchstaben Li auf indigoblauem Quadrat">
</p>

<h1 align="center">Loremfox</h1>

<p align="center"><a href="README.md">English</a> · <b>Deutsch</b></p>

## Techstack

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Firefox 142+](https://img.shields.io/badge/Firefox-142%2B-FF7139?logo=firefoxbrowser&logoColor=white)
![Manifest V3](https://img.shields.io/badge/manifest-v3-blue)
![esbuild](https://img.shields.io/badge/esbuild-FFCF00?logo=esbuild&logoColor=black)

## Version

**1.2.0** · [Changelog](CHANGELOG.md)

## Beschreibung

Lorem Ipsum und Testdaten für jedes Formularfeld. Rechtsklick auf ein Feld, dann Wörter, Sätze,
Absätze, eine exakte Länge oder Testdaten wie Namen, E-Mails und Adressen wählen.
<kbd>Alt</kbd>+<kbd>I</kbd> wiederholt die letzte Auswahl. Außerhalb von Feldern landet der Text in der
Zwischenablage.

**Datenschutz:** keine Netzwerkanfragen, keine Datenerhebung.

Bauen und starten: `npm install`, danach öffnet `npm start` Firefox mit der Extension.

Lizenz: [MIT](LICENSE)

## Screenshots

<p align="center">
  <img src="docs/screenshot.png" width="640" alt="Demoformular, von Loremfox mit E-Mail, URL, Zahl und Lorem Ipsum gefüllt">
  <br><sub>Mit Alt+I gefülltes Demoformular</sub>
</p>

## Codestruktur

```mermaid
flowchart LR
    main["src/background/main.ts<br/>menu + shortcut handlers"] --> menu["menu.ts<br/>context menu"]
    main --> lorem["lorem.ts<br/>text + test data"]
    main --> settings["settings.ts<br/>last choice, options"]
    main -->|executeScript| insert["src/content/insert.ts<br/>inserts into the field"]
    shared["src/shared/<br/>types · i18n"] -.-> main
    shared -.-> menu
```
