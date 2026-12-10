<p align="center">
  <img src="public/icons/icon.svg" width="120" alt="Loremfox-Logo: die Buchstaben Li auf indigoblauem Quadrat">
</p>

<h1 align="center">Loremfox</h1>

<p align="center">
  <b>Lorem Ipsum und Testdaten für jedes Formularfeld, einen Rechtsklick entfernt.</b><br>
  Wörter · Sätze · Absätze · Exakte Länge · Namen, E-Mails, Adressen …
</p>

<p align="center">
  <img alt="Version 1.2.0" src="https://img.shields.io/badge/version-1.2.0-blue">
  <img alt="Firefox 142+" src="https://img.shields.io/badge/Firefox-142%2B-FF7139?logo=firefoxbrowser&logoColor=white">
  <img alt="Manifest V3" src="https://img.shields.io/badge/manifest-v3-blue">
  <img alt="Sprachen: Englisch, Deutsch" src="https://img.shields.io/badge/i18n-EN%20%7C%20DE-informational">
  <a href="LICENSE"><img alt="Lizenz: MIT" src="https://img.shields.io/badge/license-MIT-green"></a>
</p>

<p align="center"><a href="README.md">English</a> · <b>Deutsch</b></p>

Rechtsklick auf ein Feld, und Loremfox fügt Lorem Ipsum oder Testdaten in `<input>`-,
`<textarea>`- und `contenteditable`-Elemente ein, auch in iframes und offenen Shadow-DOMs.
Außerhalb von Feldern kopiert das Menü den Text stattdessen in die Zwischenablage. Die
Menütexte folgen der Browsersprache (Deutsch oder Englisch); die Testdaten (Namen, Adressen,
Telefonnummern, Datum) sind deutsch.

**Datenschutz:** keine Netzwerkanfragen, keine Datenerhebung. Loremfox greift erst auf eine
Seite zu, wenn du einen Menüeintrag wählst oder den Shortcut drückst (`activeTab`).

Teil der **-fox**-Familie kleiner Firefox-Entwicklerwerkzeuge:
[Lightfox](https://github.com/akaDeyve/lightfox) (Seiten-Audits) ·
[Pickfox](https://github.com/akaDeyve/pickfox) (DOM-Kontext für LLMs) ·
**Loremfox** (Lorem Ipsum & Testdaten).

## Rechtsklick-Menü

```text
Lorem Ipsum einfügen            (außerhalb von Feldern: „kopieren“ → Zwischenablage)
├─ Wiederholen: 1 Absatz   Alt+I
├─ 1 Satz
├─ 1 Absatz
├─ Wörter      ▸ 1 · 3 · 5 · 10 · 25 · 50 · 100
├─ Sätze       ▸ 2 · 3 · 5 · 10
├─ Absätze     ▸ 2 · 3 · 5 · 10
├─ Zeichen     ▸ 10 · 50 · 100 · 255 · 500 · 1000 · 5000  (exakte Länge)
├─ Testdaten   ▸ Überschrift · Aufzählung | Name · E-Mail · Telefon · URL · Adresse · Datum · Zahl
└─ Einstellungen ▸
   ☑ Mit „Lorem ipsum dolor sit amet…“ beginnen
   ☐ Feldinhalt ersetzen
   ☑ maxlength des Feldes beachten
   ☑ Passende Daten für E-Mail-/URL-/Tel-/Zahl-Felder
   ☑ Rich-Text: Absätze als <p>, Listen als <ul>
```

## Shortcut

<kbd>Alt</kbd>+<kbd>I</kbd> fügt die zuletzt im Menü gewählte Variante erneut ein (Standard:
1 Absatz). Änderbar unter `about:addons` → Zahnrad → *Erweiterungs-Tastenkombinationen verwalten*.

## Schnellstart

```bash
npm install
npm run build      # → dist/
npm start          # bauen + Firefox mit der Extension starten (web-ext)
```

Oder manuell laden: `about:debugging` → **Dieser Firefox** → **Temporäres Add-on laden** →
`dist/manifest.json`. Nach jedem Build dort auf **Neu laden** klicken.

| Befehl | Beschreibung |
| --- | --- |
| `npm run dev` | Build im Watch-Modus |
| `npm run check` | Typecheck + Build + `web-ext lint` |
| `npm run icons` | PNG-Icons aus `public/icons/icon.svg` neu erzeugen |
| `npm run release` | Prüfen, dann AMO-Paket und Quellcode-Archiv bauen (siehe [Veröffentlichen](#veröffentlichen-auf-addonsmozillaorg)) |

## Aufbau

```mermaid
sequenceDiagram
    participant U as Nutzer
    participant B as Background
    participant P as Seite (Feld)
    U->>B: Menüeintrag / Alt+I
    B->>B: Text erzeugen (lorem.ts), Auswahl merken
    B->>P: executeScript(insertIntoPage, payload)
    P-->>B: inserted / no-field / no-focus
    B->>U: nicht eingefügt? → in die Zwischenablage
```

```text
src/
  background/   Event-Page: main.ts (Menü- und Shortcut-Handler, Injektion, Zwischenablage)
                menu.ts (Kontextmenü, IDs ↔ Spezifikation) · lorem.ts (Text + Testdaten) · settings.ts
  content/      insert.ts: in die Seite injizierte Funktion (muss eigenständig sein!)
  shared/       types.ts · i18n.ts (browser.i18n, typisierte Schlüssel)
public/         manifest.json · _locales/ (en, de) · icons/
scripts/        build.mjs (esbuild → 1 IIFE-Bundle) · build-icons.mjs
store/          AMO-Listing-Texte (EN/DE) · Hinweise für AMO-Reviewer
```

`insertIntoPage` wird von `scripting.executeScript({ func })` serialisiert und darf daher weder
Imports noch etwas außerhalb des eigenen Funktionskörpers verwenden.

## Veröffentlichen auf addons.mozilla.org

```bash
npm ci
npm run release    # Typecheck + Build + Lint → web-ext-artifacts/loremfox-<version>.zip
                   #                          + web-ext-artifacts/loremfox-source.zip
```

Das Bundle ist minifiziert, deshalb verlangt AMO zusätzlich den Quellcode: `loremfox-<version>.zip`
als Add-on hochladen, `loremfox-source.zip` (ein `git archive` von `HEAD`, also vorher committen)
als Quellcode. Listing-Texte und Hinweise für Reviewer liegen in [`store/`](store/).

Änderungen: [CHANGELOG.md](CHANGELOG.md) · Lizenz: [MIT](LICENSE)
