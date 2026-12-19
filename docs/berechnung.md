# Rechenweg

Dieses Dokument erklärt jeden Rechenschritt, die Formel dahinter und warum sie so aussieht. Alle Beträge sind Jahresbeträge; die Monatsanzeige teilt am Ende durch 12.

## Begriffe

| Zeichen | Bedeutung |
|---|---|
| `G` | Jahresgewinn vor SVS und vor Einkommensteuer (die Eingabe; bei Monatseingabe × 12) |
| `PV`, `KV`, `SV`, `UV` | Pensions-, Krankenversicherung, Selbständigenvorsorge, Unfallversicherung |
| `SVS` | Summe der vier Beiträge |
| `BGL` | SVS-Beitragsgrundlage |
| `GFB(x)` | Grundfreibetrag zum Gewinn `x`: `0,15 · min(max(x, 0), 33.000)` |
| `zvE` | zu versteuerndes Einkommen |

Warum `G` „vor SVS“: Wer seinen Gewinn schätzt, kennt Einnahmen und laufende Ausgaben, aber die SVS-Beiträge sind genau das, was der Rechner ermitteln soll. Steuerlich sind sie Betriebsausgaben und mindern den Gewinn; der Rechner zieht sie deshalb selbst ab.

## Schritt 1: Besteht Pflichtversicherung?

**Regel:** Neue Selbständige (§ 2 Abs. 1 Z 4 GSVG) sind pflichtversichert, wenn ihre Einkünfte aus der Tätigkeit die Versicherungsgrenze übersteigen (2026 und 2027: €6.613,20 im Jahr).

**Formel im Code:**

```
pflicht = G − GFB(G) > 6.613,20
```

**Warum so:** Maßgeblich sind die Einkünfte laut Einkommensteuerbescheid. Ohne Pflichtversicherung gibt es keine Beiträge, die man abziehen könnte; die Einkünfte sind dann der Gewinn minus Gewinnfreibetrag. Daraus folgt die Schwelle `6.613,20 / 0,85 ≈ 7.780,24` € Jahresgewinn, die auch in der Fachliteratur so genannt wird.

**Unfallversicherung:** Sie entsteht für Neue Selbständige aus der Pflichtversicherung nach GSVG. Unter der Grenze fällt deshalb auch keine Unfallversicherung an (anders als bei Gewerbetreibenden mit Kammermitgliedschaft).

**Sprungstelle:** Wer die Grenze knapp überschreitet, zahlt sofort Beiträge auf die Mindestbeitragsgrundlage. Bei €7.780 Jahresgewinn bleiben netto €7.780, bei €7.781 nur €5.841,96 (SVS €1.939,04). Erst ab etwa €10.310 Jahresgewinn bleibt wieder mehr als €7.780. Das ist eine Eigenschaft des Rechts, kein Rechenfehler; der Test „Netto steigt“ prüft deshalb erst ab €8.000.

## Schritt 2: Beitragsgrundlage

**Regel:** Die endgültige Beitragsgrundlage sind die Einkünfte laut Einkommensteuerbescheid, plus die im Jahr vorgeschriebenen Beiträge zur Pensions- und Krankenversicherung (§ 25 GSVG, „Hinzurechnung“). Sie liegt mindestens bei der Mindest- und höchstens bei der Höchstbeitragsgrundlage.

**Herleitung:** Die Einkünfte laut Bescheid sind der Gewinn nach allen Betriebsausgaben und nach Gewinnfreibetrag:

```
Einkünfte = G − PV − KV − SV − UV − GFB
BGL       = Einkünfte + PV + KV
          = G − SV − UV − GFB
```

PV und KV heben sich weg, weil sie erst abgezogen und dann wieder hinzugerechnet werden. Selbständigenvorsorge und Unfallversicherung werden abgezogen, aber nicht hinzugerechnet; deshalb bleiben sie in der Formel. Mit `SV = 0,0153 · BGL`:

```
BGL = (G − UV − GFB) / 1,0153
```

**Die Abhängigkeit im Kreis:** Der Gewinnfreibetrag wird vom steuerlichen Gewinn `G − SVS` berechnet, und `SVS` hängt von `BGL` ab. Der Code löst das als Fixpunkt:

```
SVS₀ = 0
wiederhole:
  GFB  = GFB(G − SVSₙ)
  BGL  = clamp((G − UV − GFB) / 1,0153, Mindest-BGL, Höchst-BGL)
  SVSₙ₊₁ = BGL · 0,2683 + UV
```

**Warum das konvergiert:** Eine Änderung von `SVS` um 1 € ändert `GFB` um höchstens 0,15 € und damit `SVS` um höchstens `0,15 · 0,2683 / 1,0153 ≈ 0,04` €. Die Iteration ist also eine starke Kontraktion; der Fehler schrumpft pro Schritt auf etwa 4 %. Nach fünf Schritten ist das Ergebnis auf den Cent genau. Der Code macht 40 Schritte, das kostet nichts und ist robust. Oberhalb von €33.000 steuerlichem Gewinn ist `GFB` konstant (€4.950) und die Iteration nach einem Schritt fertig.

**Vereinfachung:** Die SVS rechnet mit den im Jahr *vorgeschriebenen* PV/KV-Beiträgen. Der Rechner setzt dafür die endgültigen Beiträge an, also einen eingeschwungenen Zustand, in dem Vorschreibung und endgültiger Betrag übereinstimmen. In den ersten Jahren weichen die beiden ab; siehe [annahmen-und-grenzen.md](annahmen-und-grenzen.md).

## Schritt 3: Beiträge

```
PV  = BGL · 18,5 %
KV  = BGL · 6,8 %
SV  = BGL · 1,53 %
UV  = Fixbetrag pro Monat · 12   (2026: 12,96 €; 2027: voraussichtlich 13,56 €)
SVS = PV + KV + SV + UV
```

Zusammen also 26,83 % der Beitragsgrundlage plus Unfallversicherung.

## Schritt 4: Einkommensteuer

```
Gewinn_steuerlich = G − SVS                      (§ 4 Abs. 4 Z 1 EStG: Pflichtbeiträge sind Betriebsausgaben)
GFB               = GFB(Gewinn_steuerlich)       (§ 10 EStG, nur Grundfreibetrag)
zvE               = max(0, Gewinn_steuerlich − GFB)
Steuer            = Tarif(zvE)                   (§ 33 EStG, Grenzen je Jahr)
```

Der Tarif ist stufenweise: Jeder Teil des Einkommens wird mit dem Satz seiner Stufe besteuert (0 / 20 / 30 / 40 / 48 / 50 / 55 %). Der Rechner zeigt dazu:

- **Grenzsteuersatz:** Satz der Stufe, in der `zvE` liegt.
- **Durchschnittssteuersatz:** `Steuer / zvE`.

Absetzbeträge (Familienbonus, Alleinverdiener) sind nicht abgezogen. Der Verkehrsabsetzbetrag steht nur bei Einkünften aus einem Dienstverhältnis zu und fällt daher für reine Selbständige weg.

## Schritt 5: Netto und Kennzahlen

```
Netto           = G − SVS − Steuer
Abgaben gesamt  = (SVS + Steuer) / G
Zur Seite legen = SVS + Steuer   (pro Monat oder Jahr, je nach Anzeige)
Weitere 100 €   = Netto(G + 100) − Netto(G)
```

„Weitere 100 €“ zeigt die kombinierte Grenzbelastung aus Steuer und SVS. Ein Beispiel: Bei €42.000 Gewinn (2026) liegt sie bei rund 43 %, obwohl der Grenzsteuersatz nur 30 % beträgt, weil auf jeden zusätzlichen Euro auch SVS-Beiträge anfallen.

## Durchgerechnetes Beispiel: €42.000 Gewinn im Jahr 2026 (€3.500 im Monat)

**Schritt 1:** `42.000 − 4.950 = 37.050 > 6.613,20`, also pflichtversichert. UV = 12,96 · 12 = 155,52.

**Schritt 2, Iteration:**

| Schritt | GFB | BGL | SVS |
|---|---:|---:|---:|
| 1 | 4.950,00 | 36.338,50 | 9.905,14 |
| 2 | 4.814,23 | 36.472,23 | 9.941,02 |
| 3 | 4.808,85 | 36.477,53 | 9.942,44 |
| 4 | 4.808,63 | 36.477,74 | 9.942,50 |
| 5 | 4.808,63 | 36.477,75 | 9.942,50 |

Probe: `42.000 − 558,11 (SV) − 155,52 (UV) − 4.808,63 (GFB) = 36.477,74` ✓

**Schritt 3:** PV 6.748,38 · KV 2.480,49 · SV 558,11 · UV 155,52 · **SVS 9.942,50** (828,54 im Monat)

**Schritt 4:** Gewinn steuerlich 32.057,50 · GFB 4.808,63 · zvE 27.248,88

```
(21.992 − 13.539) · 20 % = 1.690,60
(27.248,88 − 21.992) · 30 % = 1.577,06
Steuer = 3.267,66   (272,31 im Monat)
```

**Schritt 5:** Netto `42.000 − 9.942,50 − 3.267,66 = 28.789,84` (2.399,15 im Monat), Abgaben gesamt 31,5 %.

Mit den Werten 2027 ergibt derselbe Gewinn: SVS 9.948,02, Steuer 3.154,96, Netto 28.897,03. Diese Zahlen sind als Referenz in `tests/rechenlogik.test.mjs` festgehalten.
