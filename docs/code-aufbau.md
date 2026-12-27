# Aufbau des Codes

Der Rechner ist eine einzelne HTML-Datei ohne Framework und ohne Build-Schritt für die Logik. Das hält ihn leicht prüfbar, offline nutzbar und einfach zu hosten.

## Zwei Formate derselben Seite

| Datei | Format | Zweck |
|---|---|---|
| `src/svs-steuer-rechner.html` | claude.ai-Artifact-Format: `<title>`, `<meta>`, Google-Fonts-`<link>`, `<style>`, Markup, `<script>`; kein `<html>/<head>/<body>` | Quelle |
| `dist/svs-steuer-rechner-offline.html` | vollständiges HTML-Dokument mit eingebetteten Schriften | zum Öffnen, Weitergeben; wird auf GitHub Pages als `index.html` veröffentlicht |

Browser öffnen auch die Quelldatei problemlos (sie ergänzen das Grundgerüst selbst), laden dann aber die Schriften von Google.

## Aufbau von `src/svs-steuer-rechner.html`

1. **Kopf:** Titel, `description` (übernimmt der Build), `claude:search`-Beschreibung und `claude:viewport-fit-sides` (beide nur für claude.ai), Schrift-Links.
2. **`<style>`:**
   - Farb-Tokens als CSS-Variablen auf `:root`. Hell als Standard, dunkel über `prefers-color-scheme: dark` (solange nicht `data-theme="light"` gesetzt ist) und über `data-theme="dark"`. Bedeutung der Farben: `--netto` Petrol (was bleibt), `--svs` Blau, `--steuer` Ocker.
   - Schriften: Space Grotesk (Überschriften, große Zahl), IBM Plex Sans (Text), JetBrains Mono (Beträge, tabellarische Ziffern).
   - Komponenten: Umschalter (`.seg-toggle`), Eingabekarte, Regler, Aufteilungsbalken (`.flow-bar`), drei Karten, Detailtabelle, Footer.
   - Responsiv bis 400 px Breite; Bewegung aus bei `prefers-reduced-motion`.
   - `[hidden]{display:none!important}` sorgt dafür, dass das `hidden`-Attribut auch Elemente mit eigener `display`-Regel ausblendet. Die claude.ai-Vorschau setzt diese Regel ohnehin; im eigenständigen Dokument ist sie nötig.
3. **Markup:** Kopfzeile mit Jahresumschalter, Eingabekarte, Ergebnis (große Netto-Zahl, Balken, Karten), Hinweis unter der Versicherungsgrenze (`#grenze-note`, per `hidden` gesteuert), Detailtabelle, Footer mit Annahmen, Werte-Tabelle, Quellen und Haftungsausschluss.
4. **`<script>`:** in einem Block `{ … }`, damit keine globalen Namen entstehen. Zwei Abschnitte:

### Abschnitt „Konstanten“ bis „Zustand und DOM“ (reine Rechenlogik)

Ohne Zugriff auf `document`; die Tests laden genau diesen Abschnitt.

| Name | Inhalt |
|---|---|
| `PV`, `KV`, `SV` | Beitragssätze |
| `GFB_RATE`, `GFB_CAP` | Grundfreibetrag 15 % bis €33.000 |
| `YEARS` | je Jahr: `minBgl`, `maxBgl` (Jahreswerte), `uvMonth`, `prelim`, `brackets` (Obergrenzen der Tarifstufen) |
| `RATES` | Steuersätze der Stufen, passend zu `brackets` (eine Stufe mehr für „darüber“) |
| `SLIDER` | Reglerbereich je Eingabeeinheit |
| `FIXPOINT_ITERATIONS` | Anzahl der Iterationen für die Beitragsgrundlage |
| `incomeTax(zve, brackets)` | Tarifsteuer |
| `marginalRate(zve, brackets)` | Grenzsteuersatz |
| `grundfreibetrag(gewinn)` | 15 % bis €33.000 |
| `parseAmount(text)`, `formatAmount(v)` | Betrag aus dem Eingabetext lesen (`3.500`, `3500,50`; `null` bei ungültiger Eingabe) und mit Tausenderpunkt anzeigen |
| `toAnnual(v, unit)`, `fromAnnual(G, unit)` | Umrechnung zwischen Eingabeeinheit und Jahresgewinn |
| `compute(G, Y)` | Hauptfunktion; gibt alle Jahresbeträge zurück (`pflicht`, `bgl`, `pv`, `kv`, `sv`, `uv`, `svs`, `gewinnSt`, `gfb`, `zve`, `tax`, `net`, `marginal`, `avg`) |

### Abschnitt „Zustand und DOM“ (Oberfläche)

- `state = { year, inUnit, outUnit, profit }`: Jahr, Eingabe pro Monat/Jahr, Anzeige pro Monat/Jahr, exakter Jahresgewinn.
- `setYear`, `setInUnit`, `setOutUnit`: setzen den Zustand und die `aria-pressed`-Attribute. `setInUnit` zeigt den unveränderten Jahresgewinn in der neuen Einheit an und passt den Regler an; gerundet wird nur die Anzeige.
- `readAmount`, `showAmount`, `syncSlider`: lesen den Jahresgewinn aus dem Feld, zeigen ihn im Feld an und stellen den Regler danach. Ungültige Eingaben zählen als 0 und sind mit `aria-invalid` markiert.
- `render()`: ruft `compute` mit `state.profit` auf und schreibt alle Werte. Für die Kennzahl „weitere €100“ ruft es `compute` ein zweites Mal mit `G + 100` auf.
- Eingabefeld und Regler sind gekoppelt; das Feld erlaubt Werte über dem Reglermaximum.

## Tests

`tests/rechenlogik.test.mjs` nutzt den eingebauten Testrunner von Node (`node --test`). Er liest die Quelldatei, schneidet den Logik-Abschnitt aus und führt ihn mit `new Function` aus. Geprüft werden das Lesen und Anzeigen von Beträgen, das Umschalten der Eingabeeinheit, Tarif, Grundfreibetrag, die Referenzbeispiele 2026 und 2027, die Fixpunkt-Gleichung, Versicherungsgrenze, Mindest- und Höchstbeitragsgrundlage, steigendes Netto oberhalb der Grenze und dass Netto + SVS + Steuer den Gewinn ergibt.

## Build

`tools/build_offline.py` lädt die drei Schriften als woff2 aus den `@fontsource`-Paketen (npm, Version fixiert), bettet sie als Base64 ein, entfernt Google-Fonts-Links und claude.ai-Metatags, ergänzt das HTML-Grundgerüst und schreibt `dist/`. Das Ergebnis macht keine Anfragen an andere Server (außer beim Klick auf Quellenlinks). Größe etwa 260 KB, fast alles Schriften.
