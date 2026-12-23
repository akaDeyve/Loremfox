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

Lizenz: [MIT](LICENSE)

## Screenshots

<p align="center">
  <img src="docs/screenshot.png" width="640" alt="Demoformular, von Loremfox mit E-Mail, URL, Zahl und Lorem Ipsum gefüllt">
  <br><sub>Mit Alt+I gefülltes Demoformular</sub>
</p>

## Schnellstart

```bash
npm install
npm start          # bauen + Firefox mit der Extension starten
```

Oder nach `npm run build` manuell laden: `about:debugging` → **Dieser Firefox** → **Temporäres Add-on laden** →
`dist/manifest.json`. Nach jedem Build dort auf **Neu laden** klicken.

| Befehl | Beschreibung |
| --- | --- |
| `npm run dev` | Build im Watch-Modus |
| `npm run check` | Typecheck + Build + `web-ext lint` |
| `npm run icons` | PNG-Icons aus `public/icons/icon.svg` neu erzeugen |
| `npm run release` | Prüfen, dann AMO-Paket und Quellcode-Archiv bauen |

## Benutzung

1. Rechtsklick auf ein Feld und einen Eintrag unter **Lorem Ipsum einfügen** wählen.
2. <kbd>Alt</kbd>+<kbd>I</kbd> fügt dieselbe Auswahl erneut ein.

## Optionen

Im Kontextmenü unter **Einstellungen**:

| Option | Standard |
| --- | --- |
| Mit „Lorem ipsum dolor sit amet…“ beginnen | an |
| Feldinhalt ersetzen | aus |
| maxlength des Feldes beachten | an |
| Passende Daten für E-Mail-/URL-/Tel-/Zahl-Felder | an |
| Rich-Text: Absätze als `<p>`, Listen als `<ul>` | an |

Den Shortcut änderst du unter `about:addons` → Zahnrad → *Erweiterungs-Tastenkombinationen verwalten*.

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
