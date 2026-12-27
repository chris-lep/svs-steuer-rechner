# Checkliste: neues Jahr einpflegen

Einmal im Jahr (oder wenn voraussichtliche Werte kundgemacht werden) die Werte aktualisieren. Beispiel unten für 2028.

## Wann die Werte erscheinen

| Wert | üblicher Zeitpunkt | wo |
|---|---|---|
| Tarifstufen der Einkommensteuer | Herbst (Inflationsanpassungsverordnung, BGBl. II) | bmf.gv.at, usp.gv.at, ris.bka.gv.at |
| Voraussichtliche SV-Werte (Höchstbeitragsgrundlage, Aufwertungszahl) | Oktober/November | ÖGK, Steuerberatungs-Newsletter |
| Kundgemachte SV-Werte | Dezember | sozialversicherung.at, svs.at |
| Unfallversicherung Selbständige | Dezember/Jänner | svs.at |
| Geringfügigkeitsgrenze, Versicherungsgrenze | mit den SV-Werten; 2026 und 2027 eingefroren | sozialversicherung.at |
| Gewinnfreibetrag | nur bei Gesetzesänderung | § 10 EStG, wko.at |

## Ablauf

1. **Werte recherchieren** und in [werte-und-quellen.md](werte-und-quellen.md) eintragen: Wert, Status (voraussichtlich oder endgültig), Quelle mit Link, Abrufdatum.
2. **`YEARS` ergänzen** in `src/svs-steuer-rechner.html`:
   ```js
   2028: { minBgl: …, maxBgl: …, uvMonth: …, prelim: true,
           brackets: [ …, …, …, …, …, 1000000] },
   ```
   `maxBgl` und `minBgl` als **Jahreswerte** (Monatswert × 12). `brackets` sind die Obergrenzen der Stufen 0 / 20 / 30 / 40 / 48 / 50 %.
3. **Prüfen, ob sich Sätze geändert haben** (PV 18,5 %, KV 6,8 %, SV 1,53 %, Steuersätze, Grundfreibetrag). Falls ja: Konstanten anpassen und die Prozentangaben in den Beschriftungen der Detailtabelle mitziehen.
4. **Jahresumschalter** im Markup um einen Button erweitern, Listener ergänzen und den Standard in `state.year` setzen. `setYear` vergleicht derzeit nur 2026/2027 über `setPressed`; bei mehr als zwei Jahren auf eine Schleife über alle Buttons umstellen.
5. **Footer-Tabelle** und den Satz zu voraussichtlichen Werten anpassen; älteste Spalte bei Bedarf entfernen.
6. **Versionsvermerk** im Footer und **CHANGELOG.md** aktualisieren (neues Jahr: MINOR, nur endgültige Werte: PATCH). Danach Tag und Release wie in [veroeffentlichung.md](veroeffentlichung.md#versionen-und-releases).
7. **Tests:** Referenzbeispiel für das neue Jahr in `tests/rechenlogik.test.mjs` ergänzen (vorher von Hand nachrechnen, wie in [berechnung.md](berechnung.md)), Tarif-Test für die neuen Grenzen, Schleifen über `[2026, 2027]` erweitern.
8. `node --test` und `python3 tools/build_offline.py` ausführen.
9. Seite öffnen und das Referenzbeispiel gegen die Doku prüfen.

## Wenn voraussichtliche Werte endgültig werden

Nur Schritte 1, 2 (Werte ersetzen, `prelim: false`), 5 (Sternchen entfernen), 6, 7 (Referenzzahlen) und 8.
