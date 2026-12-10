# AMO listing – Loremfox

Copy these into the fields on addons.mozilla.org (Developer Hub → Edit Product Page).

| Field | Value |
| --- | --- |
| Name | `Loremfox – Lorem Ipsum & Test Data` |
| Add-on URL (slug) | `loremfox` |
| Categories | Web Development |
| Homepage | https://github.com/akaDeyve/loremfox |
| Support site | https://github.com/akaDeyve/loremfox/issues |
| License | MIT |
| Privacy policy | not needed: no data is collected or sent (`data_collection_permissions: none`) |
| Source code | required (minified bundle), see [reviewer-notes.md](reviewer-notes.md) |
| Compatibility | Firefox for desktop only (the `menus` API isn't available on Android) |

## English (en-US)

### Summary (max. 250 characters)

Fill form fields with lorem ipsum or test data from the right-click menu: words, sentences,
paragraphs, an exact number of characters, names, emails, addresses and more. Alt+I repeats
your last choice.

### Description

Right-click any text field and pick what to insert. Works with inputs, textareas and rich-text
editors (contenteditable), also inside iframes and open shadow DOMs. Outside of a field, the
same menu copies the text to the clipboard.

**What you can insert**
• 1 sentence, 1 paragraph, or 1–100 words, 2–10 sentences, 2–10 paragraphs
• An exact number of characters (10 – 5,000) to test length limits
• Test data: heading, bullet list, name, email, phone, URL, address, date, number

**Smart details**
• Alt+I repeats your last choice (shortcut can be changed)
• Respects the field's maxlength
• Email, URL, phone and number fields get matching data
• Rich-text editors get real paragraphs and lists
• Uses the editor's own undo history and input events, so React, Vue & co. notice the change

Menus in English and German. The test data (names, addresses, phone numbers) is German-style.

**Privacy:** no network requests, no data collection. Loremfox only touches a page when you pick
a menu entry or press the shortcut.

Open source (MIT): https://github.com/akaDeyve/loremfox

## Deutsch (de)

### Zusammenfassung (max. 250 Zeichen)

Formularfelder per Rechtsklick mit Lorem Ipsum oder Testdaten füllen: Wörter, Sätze, Absätze,
exakte Zeichenanzahl, Namen, E-Mails, Adressen und mehr. Alt+I wiederholt die letzte Auswahl.

### Beschreibung

Rechtsklick auf ein Textfeld und auswählen, was eingefügt werden soll. Funktioniert mit
Eingabefeldern, Textareas und Rich-Text-Editoren (contenteditable), auch in iframes und offenen
Shadow-DOMs. Außerhalb von Feldern kopiert dasselbe Menü den Text in die Zwischenablage.

**Was du einfügen kannst**
• 1 Satz, 1 Absatz oder 1–100 Wörter, 2–10 Sätze, 2–10 Absätze
• Eine exakte Zeichenanzahl (10 – 5.000), um Längenbegrenzungen zu testen
• Testdaten: Überschrift, Aufzählung, Name, E-Mail, Telefon, URL, Adresse, Datum, Zahl

**Durchdachte Details**
• Alt+I wiederholt die letzte Auswahl (Shortcut änderbar)
• Beachtet das maxlength des Feldes
• E-Mail-, URL-, Telefon- und Zahlenfelder bekommen passende Daten
• Rich-Text-Editoren bekommen echte Absätze und Listen
• Nutzt die Undo-Historie und Input-Events des Editors, damit React, Vue & Co. die Änderung
  mitbekommen

Menüs auf Deutsch und Englisch, die Testdaten (Namen, Adressen, Telefonnummern) sind deutsch.

**Datenschutz:** keine Netzwerkanfragen, keine Datenerhebung. Loremfox greift erst auf eine
Seite zu, wenn du einen Menüeintrag wählst oder den Shortcut drückst.

Open Source (MIT): https://github.com/akaDeyve/loremfox

## Screenshots (TODO)

AMO shows screenshots at 1280×800 (min. 1000×750). Suggested:

1. Context menu open on a form field, "Paragraphs" submenu expanded
2. "Test data" submenu next to a filled-in sign-up form
3. Settings submenu with its checkboxes
