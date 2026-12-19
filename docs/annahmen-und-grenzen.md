# Annahmen und Grenzen

Der Rechner deckt einen klar umrissenen Fall ab. Dieses Dokument beschreibt ihn, listet alles, was er bewusst weglässt, und sagt, in welche Richtung das Ergebnis dadurch abweicht.

## Der abgedeckte Fall

- Eine natürliche Person, versichert als **Neue Selbständige** nach § 2 Abs. 1 Z 4 GSVG (Selbständige ohne Gewerbeschein und ohne eigene Kammer, zum Beispiel Physio-, Psycho- und Ergotherapie, Logopädie, Diätologie, Hebammen, Vortragende, Trainer:innen, Journalist:innen, Kunstschaffende, Sachverständige). Die Rechnung ist für alle diese Berufe gleich; nichts darin ist berufsspezifisch.
- **Einnahmen-Ausgaben-Rechnung** mit tatsächlichen Betriebsausgaben.
- **Keine anderen Einkünfte** im Jahr: kein Dienstverhältnis, keine Pension, keine Vermietung, kein Kapitalertrag über die Endbesteuerung hinaus.
- Ganzjährige Tätigkeit, Gewinn gleichmäßig über das Jahr.
- Ergebnis sind die **endgültigen** Beiträge und die Steuer für das Jahr, also die Werte, die nach dem Steuerbescheid feststehen.

## Für wen der Rechner nicht passt

| Gruppe | Was anders ist |
|---|---|
| Gewerbetreibende mit Gewerbeschein (WKO-Mitglieder) | pflichtversichert ab dem ersten Euro, keine Versicherungsgrenze, Unfallversicherung immer; unter etwa €7.780 Jahresgewinn zeigt der Rechner deshalb fälschlich keine SVS. Zusätzlich gibt es Ausnahmen wie die Kleinunternehmer-Befreiung. |
| Kammerberufe (Ärzt:innen, Rechtsanwält:innen, Notar:innen, Apotheker:innen, Ziviltechniker:innen, Tierärzt:innen, Patentanwält:innen) | eigene Versorgungseinrichtungen der Kammern oder Opting-out, teils andere Gesetze (FSVG) |
| Land- und Forstwirtschaft | Versicherung nach BSVG |
| Kunstschaffende | Rechnung passt, aber Zuschüsse des Künstler-Sozialversicherungsfonds sind nicht berücksichtigt |

## Was nicht abgebildet ist

| Thema | Wirkung auf das Ergebnis | Hinweis für eine Erweiterung |
|---|---|---|
| Dienstverhältnis oder Pension neben der Selbständigkeit | Steuer zu niedrig (höhere Progression), SVS evtl. zu hoch (gemeinsame Höchstbeitragsgrundlage, keine Mindestbeitragsgrundlage) | Gesamteinkommen versteuern, einbehaltene Lohnsteuer abziehen; Mehrfachversicherung: Mindestbeitragsgrundlage entfällt, wenn die ASVG-Einkünfte die Geringfügigkeitsgrenze erreichen; gemeinsame Höchstbeitragsgrundlage (2026: €97.020); 13./14. Gehalt mit festen Sätzen. Am 19.12.2026 bewusst zurückgestellt. |
| Investitionsbedingter Gewinnfreibetrag | Steuer und SVS zu hoch, wenn investiert wird | Eingabe „begünstigte Investitionen“, Staffel 13 % / 7 % / 4,5 % über €33.000; Wertpapiere 2027 bis 2029 nicht begünstigt |
| Absetzbeträge (Familienbonus Plus, Alleinverdiener, Unterhalt) | Steuer zu hoch | Werden von der Tarifsteuer abgezogen, nicht vom Einkommen; Familienbonus ist auf die Steuer begrenzt |
| Sonderausgaben, außergewöhnliche Belastungen, Kirchenbeitrag | Steuer zu hoch | mindern das Einkommen vor dem Tarif |
| Betriebsausgabenpauschalierung (Basispauschalierung, Kleinunternehmerpauschalierung) | abhängig vom Fall | Eingabe Umsatz statt Gewinn; nur Grundfreibetrag möglich |
| Umsatzsteuer | keine, wenn der Gewinn ohne Umsatzsteuer eingegeben wird | Heilbehandlungen (z. B. Physiotherapie) sind in der Regel unecht befreit; andere Berufe sind bis zur Kleinunternehmergrenze befreit oder verrechnen Umsatzsteuer. Für den Rechner zählen in jedem Fall Einnahmen und Ausgaben ohne Umsatzsteuer. |
| Vorläufige Beitragsvorschreibung der ersten drei Jahre | Liquidität: anfangs geringere Vorschreibung, später Nachzahlung | Zahlungsverlauf mit Mindestvorschreibung und Nachbemessung darstellen; Selbständigenvorsorge wird nicht nachbemessen. Am 19.12.2026 bewusst zurückgestellt. |
| Einkommensteuer-Vorauszahlungen | nur Zeitpunkt der Zahlung | Vorauszahlungen richten sich nach dem letzten Bescheid |
| Beitragszuschlag bei verspäteter Meldung (9,3 %) | SVS zu niedrig, falls die Überschreitung der Versicherungsgrenze nicht rechtzeitig gemeldet wird | als Hinweis im Rechner enthalten |
| Teiljahr (Beginn oder Ende unterm Jahr) | SVS zu niedrig oder zu hoch | Grenzen und Unfallversicherung monatsweise, Versicherungsgrenze anteilig |
| Freiwillige Versicherung unter der Grenze (Opting-in), Höherversicherung | SVS zu niedrig | als Hinweis im Rechner enthalten |
| Selbständigenvorsorge bei Ärztinnen/Ärzten nach FSVG | nicht relevant für den Zielfall | |

## Vereinfachungen innerhalb des abgedeckten Falls

- **Hinzurechnung der Beiträge:** Die SVS rechnet den Einkünften die im Jahr *vorgeschriebenen* PV- und KV-Beiträge hinzu. Der Rechner nimmt an, dass diese den endgültigen Beiträgen entsprechen. Das stimmt im eingeschwungenen Zustand; im Gründungsjahr und bei stark schwankendem Gewinn weicht die tatsächliche Nachbemessung davon ab.
- **Rundung:** Gerechnet wird mit vollen Nachkommastellen, angezeigt in ganzen Euro. Bescheide runden auf Cent.
- **Voraussichtliche Werte 2027:** siehe [werte-und-quellen.md](werte-und-quellen.md).

## Bekanntes Verhalten, das richtig ist

- **Netto sinkt knapp über der Versicherungsgrenze.** Ab €7.780,24 Jahresgewinn fallen sofort Beiträge auf die Mindestbeitragsgrundlage an (rund €1.940 im Jahr). Erst ab etwa €10.310 bleibt wieder mehr Netto als direkt unter der Grenze. Erklärung in [berechnung.md](berechnung.md#schritt-1-besteht-pflichtversicherung).
- **Die Beitragsgrundlage liegt unter dem Gewinn.** Selbständigenvorsorge, Unfallversicherung und Gewinnfreibetrag mindern sie.
