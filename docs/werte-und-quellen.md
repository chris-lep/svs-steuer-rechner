# Werte und Quellen

Alle Zahlenwerte, die der Rechner verwendet, mit Status und Herkunft. Recherchiert am 03.07.2026 (Version 1.0.0) und am 19.12.2026 (Version 2.0.0; am selben Tag für Version 2.1.0 erneut geprüft: Tarifstufen 2026 und 2027, Unfallversicherung 2026, SV-Werte 2027 laut KPMG). Im Code stehen sie im Objekt `YEARS` und in den Konstanten oben im Script von `src/svs-steuer-rechner.html`.

## Sozialversicherung (SVS, Neue Selbständige)

| Wert | 2026 | 2027 | Status 2027 |
|---|---:|---:|---|
| Pensionsversicherung | 18,5 % | 18,5 % | unverändert |
| Krankenversicherung | 6,8 % | 6,8 % | unverändert |
| Selbständigenvorsorge | 1,53 % | 1,53 % | unverändert |
| Unfallversicherung pro Monat | €12,96 | €13,56 | voraussichtlich, geschätzt |
| Versicherungsgrenze pro Jahr | €6.613,20 | €6.613,20 | endgültig (eingefroren) |
| Mindestbeitragsgrundlage pro Monat | €551,10 | €551,10 | endgültig (eingefroren) |
| Höchstbeitragsgrundlage pro Monat | €8.085 | €8.645 | voraussichtlich |
| Höchstbeitragsgrundlage pro Jahr | €97.020 | €103.740 | voraussichtlich |

Anmerkungen:

- **Unfallversicherung 2026:** Die SVS nennt €12,96, einige andere Quellen (WKO, Rechnerseiten) €12,95. Der Rechner folgt der SVS.
- **Unfallversicherung 2027:** noch nicht veröffentlicht. €13,56 ist der SVS-Wert 2026 (€12,96) mal Aufwertungszahl 1,046 (= 13,556). Andere Rechner nennen €13,55, weil sie von €12,95 ausgehen. Abweichung zum endgültigen Wert: wenige Cent im Monat. Bis Version 2.0.1 stand hier €13,55.
- **Mindestbeitragsgrundlage und Versicherungsgrenze 2027:** Sie hängen an der Geringfügigkeitsgrenze, die das Budgetbegleitgesetz 2027–2028 auf €551,10 einfriert.
- **Höchstbeitragsgrundlage 2027:** ASVG-Wert €7.410 im Monat (Aufwertung plus zusätzlich €150), für Selbständige × 14 / 12 = €8.645. Noch nicht kundgemacht.
- **Selbständigenvorsorge:** wird nicht nachbemessen; die vorläufige Grundlage gilt als endgültig. Für die Schätzung der endgültigen Jahresbelastung ist das unerheblich, solange die vorläufige Grundlage dem tatsächlichen Einkommen entspricht.

## Einkommensteuer (§ 33 EStG)

Obergrenzen der Tarifstufen in Euro:

| Stufe | 2026 | 2027 |
|---|---:|---:|
| 0 % bis | 13.539 | 13.846 |
| 20 % bis | 21.992 | 22.491 |
| 30 % bis | 36.458 | 37.285 |
| 40 % bis | 70.365 | 71.960 |
| 48 % bis | 104.859 | 107.236 |
| 50 % bis | 1.000.000 | 1.000.000 |
| 55 % darüber | | |

2026: Anhebung um 1,733 % (zwei Drittel der Inflation von 2,6 %). 2027: Anhebung um 2,27 % (zwei Drittel der Inflation von 3,4 %), verordnet mit BGBl. II Nr. 260/2026 (Beträge am 27.12.2026 mit dem Verordnungstext verglichen). Einzelne Grenzen weichen um wenige Euro von „Wert 2026 × 1,0227“ ab; maßgeblich sind die Beträge der Verordnung. Die Stufe von 1 Mio. € wird nicht valorisiert; der 55-%-Satz ist bis 2029 befristet.

## Gewinnfreibetrag (§ 10 EStG)

- Grundfreibetrag: 15 % des Gewinns bis €33.000, höchstens €4.950, automatisch und ohne Investition. 2026 und 2027 unverändert.
- Investitionsbedingter Gewinnfreibetrag: nicht im Rechner. Ab der Veranlagung 2027 bis 2029 können Wertpapiere ihn nicht mehr decken, nur noch körperliche Wirtschaftsgüter.

## Rechtsgrundlagen

| Thema | Grundlage |
|---|---|
| Pflichtversicherung Neuer Selbständiger | § 2 Abs. 1 Z 4 GSVG |
| Beitragsgrundlage und Hinzurechnung | § 25 GSVG |
| Selbständigenvorsorge | §§ 52 ff. BMSVG |
| SVS-Beiträge als Betriebsausgaben | § 4 Abs. 4 Z 1 EStG |
| Gewinnfreibetrag | § 10 EStG |
| Einkommensteuertarif | § 33 EStG |

## Quellen

Offizielle Stellen:

- SVS: [Vorläufige Beitragsgrundlage in den ersten drei Jahren, Unfallversicherung 2026](https://www.svs.at/cdscontent/?contentid=10007.816638)
- SVS: [Aktuelle Werte, Versicherungsgrenze 2026](https://www.svs.at/cdscontent/?contentid=10007.816718&portal=svsportal)
- WKO: [Gewerbliche Sozialversicherungsbeiträge, Ausmaß](https://www.wko.at/sozialversicherung/gewerbliche-sozialversicherungsbeitraege-ausmass)
- WKO: [Endgültige Beitragsgrundlage](https://www.wko.at/sozialversicherung/gewerbliche-sozialversicherungsbeitraege-grundlage)
- WKO: [Mehrfachversicherung](https://www.wko.at/sozialversicherung/mehrfachversicherung) (für eine spätere Erweiterung)
- RIS: [Inflationsanpassungsverordnung 2027, BGBl. II Nr. 260/2026](https://ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2026_II_260/BGBLA_2026_II_260.pdf)
- USP (BMF): [Tarifstufen](https://www.usp.gv.at/themen/steuern-finanzen/einkommensteuer-ueberblick/weitere-informationen-est/tarifstufen.html)
- USP (BMF): [Gewinnfreibetrag](https://www.usp.gv.at/themen/steuern-finanzen/steuerliche-gewinnermittlung/weitere-informationen-zur-steuerlichen-gewinnermittlung/betriebseinnahmen-und-ausgaben/gewinnfreibetrag.html)
- WKO: [Gewinnfreibetrag](https://www.wko.at/steuern/der-gewinnfreibetrag) und [Neuerungen ab 2027](https://www.wko.at/steuern/neuerungen-gewinnfreibetrag-ab-2027)
- OGH: [Unfallversicherungsschutz für Neue Selbständige](https://www.ogh.gv.at/entscheidungen/entscheidungen-ogh/unfallversicherungsschutz-fuer-neue-selbstaendige/)

Weitere Quellen (Fachmedien und Beratungskanzleien):

- KPMG: [Sozialversicherungswerte 2027](https://kpmg.com/at/de/media/newsletter/tax-news/2026/10/tn-kmu-sozialversicherungswerte-2027.html)
- steuerservice.at: [Steuerstufen und Absetzbeträge 2027](https://www.steuerservice.at/steuerstufen-und-absetzbetraege-2027-steigen-um-227-prozent/)
- finanzinfo.at: [SVS-Rechner, Beitragsgrundlage mit Gewinnfreibetrag](https://finanzinfo.at/business/svs-rechner/)
- finanzinfo.at: [Sozialversicherung 2026 und Werte 2027](https://finanzinfo.at/steuern/sozialversicherung/)
- gruendungslotse.at: [SVS-Beiträge 2027](https://www.gruendungslotse.at/blog/svs-beitraege-2027/)
- steuerboard.pro: [SVS-Beiträge 2026 und 2027](https://steuerboard.pro/steuerwissen/svs-beitraege-werte)

Sobald die Sozialversicherung die Werte 2027 kundmacht (üblicherweise auf sozialversicherung.at unter „Werte“), die voraussichtlichen Werte damit ersetzen und `prelim` auf `false` setzen. Ablauf: [jahreswechsel.md](jahreswechsel.md).
