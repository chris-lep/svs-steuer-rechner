# Changelog

Versionen nach [Semantic Versioning](https://semver.org/lang/de/): MAJOR.MINOR.PATCH. Jede Version hat ein Git-Tag `vX.Y.Z` und ein GitHub Release. Ältere Einträge hießen bis 2.0.1 teils nur „2.0“ und „1.0“.

## Unveröffentlicht

### Geändert
- Quellenliste in `docs/werte-und-quellen.md`: Link zu steuerboard.pro entfernt, weil manche Netzwerkfilter die Seite sperren. Die Werte sind durch die übrigen Quellen belegt.
- `docs/veroeffentlichung.md` beschreibt jetzt Hosting, Versionen und Releases.

## 2.1.2 · 27.12.2026

### Korrigiert
- Beträge mit Tausenderpunkt oder Dezimalkomma werden richtig gelesen. Bisher wurde aus `3.500` ein Gewinn von €3,50. Das Feld zeigt Beträge jetzt selbst mit Tausenderpunkt an und markiert ungültige Eingaben.
- Umschalten zwischen Eingabe pro Monat und pro Jahr ändert den Gewinn nicht mehr. Bisher wurde auf die Schrittweite des Reglers gerundet, aus €3.450 im Monat wurden €41.500 statt €41.400 im Jahr.
- Der Regler zeigt den Tastaturfokus auch in Firefox.
- Das Ocker der Einkommensteuer ist im hellen Design etwas dunkler, damit Text darauf besser lesbar ist.

### Geändert
- Der Build entpackt die Schriftpakete mit dem sicheren `data`-Filter und braucht dafür Python 3.12+.
- Dokumentation gestrafft. Die Rechnung ändert sich nicht.

## 2.1.1 · 19.12.2026

### Geändert
- Die Seite richtet sich an alle Neuen Selbständigen, nicht nur an die Physiotherapie: Kopfzeile, Beschreibung und README nennen mehrere Berufe als Beispiele. Die Rechnung ändert sich nicht.
- Footer und `docs/annahmen-und-grenzen.md` sagen ausdrücklich, für wen der Rechner nicht passt: Gewerbetreibende mit Gewerbeschein, Kammerberufe, Landwirtschaft.
- Hinweis zur Umsatzsteuer gilt jetzt allgemein, nicht nur für Heilbehandlungen.

## 2.1.0 · 19.12.2026

### Neu
- Öffentlich auf GitHub Pages: https://chris-lep.github.io/svs-steuer-rechner/. Ein GitHub-Actions-Workflow testet, baut, prüft, dass `dist/` aktuell ist, und veröffentlicht die Seite.
- Footer: Datenschutzhinweis, Link zum Quellcode und Offenlegung nach § 25 Mediengesetz.
- Meta-Beschreibung für Suchmaschinen; der Build übernimmt sie in die Offline-Datei.

### Geändert
- Unfallversicherung 2027 (voraussichtlich) €13,56 statt €13,55: Fortschreibung des SVS-Werts 2026 (€12,96) statt des WKO-Werts (€12,95). Referenzbeispiel 2027 bei €42.000: SVS 9.948,02, Steuer 3.154,96, Netto 28.897,03.
- Der Hinweis unter der Versicherungsgrenze nimmt den Betrag aus den Jahreswerten statt aus festem Text.
- `LICENSE` nennt den Rechteinhaber.
- Versionen haben jetzt immer drei Teile; ein Test prüft, dass Footer und CHANGELOG dieselbe Version nennen. Der Ablauf für Releases ist dokumentiert.

## 2.0.1 · 19.12.2026

### Korrigiert
- Der Hinweis „Unter der Versicherungsgrenze“ war in der Offline-Datei immer sichtbar, auch bei ausreichendem Gewinn. Ursache: `.note{display:flex}` hat das `hidden`-Attribut überstimmt. Die Seite enthält jetzt `[hidden]{display:none!important}`; ein Test sichert das ab. Die Rechenwerte waren nicht betroffen.

## 2.0.0 · 19.12.2026

### Neu
- Gewinn wahlweise pro Monat oder pro Jahr eingeben; beim Umschalten wird der Wert umgerechnet und der Regler angepasst.
- Umschalter für das Jahr 2026/2027 (Standard 2027). Voraussichtliche Werte 2027 sind gekennzeichnet.
- Kennzahl „Jeder weitere €100 Gewinn bringt netto“.
- Dunkles Design passend zur Systemeinstellung.
- Werte-Tabelle 2026/2027 und erweiterte Quellenliste im Footer.
- Ausführlicherer Haftungsausschluss und Versionsvermerk im Footer.
- Projektstruktur mit Dokumentation, Tests und Build-Skript für die Offline-Datei.

### Korrigiert
- Der Gewinnfreibetrag mindert jetzt auch die SVS-Beitragsgrundlage, weil die SVS mit den Einkünften laut Steuerbescheid rechnet. Die Beitragsgrundlage wird dafür als Fixpunkt berechnet. Bei €3.500 Monatsgewinn sinkt die SVS-Schätzung dadurch um etwa €106 im Monat.
- Die Versicherungsgrenze wird mit den Einkünften nach Gewinnfreibetrag verglichen und greift damit ab etwa €7.780 Jahresgewinn.
- Unter der Versicherungsgrenze fällt keine Unfallversicherung an.

## 1.0.0 · 03.07.2026

- Erste Version: monatlicher Gewinn, SVS-Beiträge und Einkommensteuer 2026, Anzeige pro Monat oder Jahr.
