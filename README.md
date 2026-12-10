# Lorem Ipsum Inserter (Firefox)

Fügt Lorem Ipsum und Testdaten in `<input>`, `<textarea>` und `contenteditable`-Elemente ein (auch in iframes und offenen Shadow-DOMs).

## Rechtsklick-Menü

```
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

<kbd>Alt</kbd>+<kbd>I</kbd> fügt die zuletzt im Menü gewählte Variante erneut ein (Standard: 1 Absatz). Änderbar unter `about:addons` → Zahnrad → *Erweiterungs-Tastenkombinationen verwalten*.

## Build

```sh
npm install
npm run build      # → dist/ (TS-Check + Vite-Minify, IIFE-Bundle)
npm start          # Firefox mit Extension starten (web-ext)
npm run zip        # → lorem-ipsum.xpi
```

## Struktur

| Datei               | Zweck                                              |
| ------------------- | -------------------------------------------------- |
| `src/background.ts` | Menü-/Shortcut-Handler, Injection, Zwischenablage  |
| `src/menu.ts`       | Aufbau des Kontextmenüs, IDs ↔ Spezifikation       |
| `src/lorem.ts`      | Text- und Testdaten-Generator                      |
| `src/insert.ts`     | In die Seite injizierte Funktion (eigenständig!)   |
| `src/settings.ts`   | Einstellungen + letzte Auswahl (`storage.local`)   |
| `src/types.ts`      | Gemeinsame Typen                                   |
