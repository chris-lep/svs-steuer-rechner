# CLAUDE.md

Anleitung für Claude-Code-Sessions in diesem Projekt. Zuerst diese Datei lesen, dann je nach Aufgabe die passende Datei in `docs/`.

## Worum es geht

Ein Rechner (eine einzelne HTML-Datei mit CSS und JavaScript, ohne Framework) für Neue Selbständige in Österreich, also Selbständige ohne Gewerbeschein und ohne eigene Kammer (nicht berufsspezifisch; Physiotherapie war nur der Ausgangsfall). Aus dem Gewinn vor SVS und Steuer berechnet er endgültige SVS-Beiträge, Einkommensteuer und Netto für 2026 oder 2027. Sprache der Oberfläche und der Doku: Deutsch (Österreich).

## Befehle

```bash
node --test                     # alle Tests (tests/*.test.mjs), Node 20+
python3 tools/build_offline.py  # baut dist/svs-steuer-rechner-offline.html aus src/
```

## Dateien und ihre Rolle

- `src/svs-steuer-rechner.html`: **einzige Quelle.** Alle Änderungen an Rechner, Texten und Design hier.
- `dist/svs-steuer-rechner-offline.html`: wird gebaut, nie von Hand bearbeiten. Nach jeder Änderung an `src/` neu bauen.
- `tests/rechenlogik.test.mjs`: schneidet die Rechenfunktionen aus `src/` aus und testet sie in Node.
- `docs/`: fachliche und technische Erklärung. Bei fachlichen Änderungen mitpflegen.

## Feste Regeln

1. **Markierungen im Script erhalten.** Die Rechenlogik steht zwischen `// ---- Konstanten ----` und `// ---- Zustand und DOM ----`. Die Tests laden genau diesen Abschnitt. Alles dort muss ohne DOM laufen.
2. **Zahlenwerte nur in `YEARS` und den Konstanten oben im Script.** Im Rest des Codes keine Beträge oder Sätze. Ausnahme: die Werte-Tabelle im Footer und die Hinweistexte, die beim Jahreswechsel mitgepflegt werden (siehe `docs/jahreswechsel.md`).
3. **Jeder Zahlenwert braucht eine Quelle.** Offizielle Quellen zuerst: svs.at, sozialversicherung.at, wko.at, usp.gv.at, bmf.gv.at, ris.bka.gv.at. Neue Werte in `docs/werte-und-quellen.md` mit Quelle und Abrufdatum eintragen.
4. **Noch nicht kundgemachte Werte kennzeichnen:** `prelim: true` im Jahresobjekt und ein Sternchen in der Footer-Tabelle.
5. **Bei Änderungen der Rechenlogik:** Test zuerst anpassen oder ergänzen, dann Code, dann `docs/berechnung.md` und das Referenzbeispiel (42.000 € Jahresgewinn) in Doku und Tests aktualisieren.
6. **Jede Änderung in `CHANGELOG.md`**, mit Datum. Den Versionsvermerk im Footer von `src/` mitziehen. Ablauf: „Versionen und Releases“ unten.
7. **Keine externen Anfragen** außer Google Fonts in `src/` (die der Build entfernt). Keine Tracker, keine Speicherung von Eingaben.
8. **Haftungsausschluss, Datenschutzhinweis und Offenlegung (§ 25 MedienG)** im Footer der Seite immer erhalten, den Haftungsausschluss auch in `HAFTUNGSAUSSCHLUSS.md`.
9. **Ein- und Ausblenden nur über `el.hidden`.** Die Regel `[hidden]{display:none!important}` im CSS muss bleiben; ohne sie überstimmt jede eigene `display`-Regel das Attribut (Fehler in 2.0.0, behoben in 2.0.1). Die claude.ai-Vorschau ergänzt diese Regel selbst, die Offline-Datei nicht; deshalb Änderungen an der Sichtbarkeit immer in `dist/` prüfen.

## Das fachliche Modell in fünf Zeilen

Eingabe `G` = Jahresgewinn vor SVS und Steuer. `GFB(x) = 0,15 · min(max(x,0), 33.000)`.

1. Pflichtversichert, wenn `G − GFB(G) > 6.613,20`. Sonst: keine SVS-Beiträge, auch keine Unfallversicherung.
2. `BGL = clamp((G − UV − GFB(G − SVS)) / 1,0153, Mindest-BGL, Höchst-BGL)`, Fixpunkt-Iteration über `SVS`.
3. `SVS = BGL · (18,5 % + 6,8 % + 1,53 %) + UV`.
4. `zvE = (G − SVS) − GFB(G − SVS)`, Steuer nach Tarif (§ 33 EStG) des Jahres.
5. `Netto = G − SVS − Steuer`.

Warum das so ist: `docs/berechnung.md`.

## Bewusst nicht abgebildet

Andere Einkünfte (Dienstverhältnis, Pension) und Mehrfachversicherung, investitionsbedingter Gewinnfreibetrag, Absetzbeträge wie Familienbonus, Sonderausgaben, Umsatzsteuer, vorläufige Beitragsvorschreibung der ersten Jahre. Der Nutzer hat am 19.12.2026 entschieden, ein Dienstverhältnis vorerst nicht als Eingabe aufzunehmen. Details und Hinweise für eine spätere Erweiterung: `docs/annahmen-und-grenzen.md`.

## Veröffentlichte Version

Öffentlich auf GitHub Pages: https://chris-lep.github.io/svs-steuer-rechner/ (Repository chris-lep/svs-steuer-rechner). Der Workflow `.github/workflows/pages.yml` testet, baut, prüft, dass das committete `dist/` aktuell ist, und veröffentlicht es von `main`. Details: `docs/veroeffentlichung.md`.

`src/` ist im claude.ai-Artifact-Format geschrieben, also ohne `<html>/<head>/<body>`. Der Build ergänzt das Grundgerüst.

Keine Links zu Claude-Sessions oder claude.ai-Artifacts in Dateien, Commits oder Pull Requests: Das Repository ist öffentlich.

## Versionen und Releases

Versionen haben immer drei Teile, MAJOR.MINOR.PATCH ([Semantic Versioning](https://semver.org/lang/de/)):

- **PATCH** (2.1.0 → 2.1.1): Korrekturen, aktualisierte oder endgültig kundgemachte Werte, Textänderungen.
- **MINOR** (2.1.x → 2.2.0): neue Funktionen oder ein neues Jahr.
- **MAJOR** (2.x → 3.0.0): grundlegend anderes Rechenmodell oder andere Bedienung.

Ablauf:

1. Änderung in `src/`, Tests und Doku wie oben.
2. Oben in `CHANGELOG.md` einen Eintrag `## X.Y.Z · TT.MM.JJJJ` anlegen und im Footer von `src/` `Version X.Y.Z` setzen. Ein Test prüft, dass beide übereinstimmen.
3. `node --test`, `python3 tools/build_offline.py`, alles committen, auch `dist/`.
4. Tag setzen: `git tag -a vX.Y.Z -m "Version X.Y.Z"`.
5. Pushen: `git push origin main vX.Y.Z`. Der Workflow veröffentlicht die Seite.
6. GitHub Release mit dem CHANGELOG-Eintrag als Text und der Offline-Datei als Download:
   ```bash
   awk '/^## /{n++} n==1' CHANGELOG.md | tail -n +2 > /tmp/notes.md
   gh release create vX.Y.Z dist/svs-steuer-rechner-offline.html --title "X.Y.Z" --notes-file /tmp/notes.md
   ```

## Prüfen nach Änderungen

- `node --test` grün.
- `python3 tools/build_offline.py` läuft durch.
- `dist/` im Browser öffnen: Regler, Umschalter (Jahr, Eingabe pro Monat/Jahr, Anzeige pro Monat/Jahr), Hinweis unter der Versicherungsgrenze, helles und dunkles Systemdesign, Breite 400 px ohne seitliches Scrollen.
