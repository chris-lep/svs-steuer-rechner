# SVS- und Steuerrechner für Neue Selbständige (Österreich)

**Rechner öffnen: [chris-lep.github.io/svs-steuer-rechner](https://chris-lep.github.io/svs-steuer-rechner/)**

Ein Rechner im Browser, der für Neue Selbständige in Österreich (zum Beispiel in Physio-, Psycho- oder Ergotherapie, als Vortragende, Trainer:innen, Journalist:innen oder Kunstschaffende) aus dem Gewinn schätzt:

- die **endgültigen SVS-Beiträge** (Pensions-, Kranken- und Unfallversicherung, Selbständigenvorsorge),
- die **Einkommensteuer** und
- was **netto** bleibt.

Neue Selbständige sind Selbständige ohne Gewerbeschein und ohne eigene Kammer (§ 2 Abs. 1 Z 4 GSVG). Für Gewerbetreibende, Kammerberufe und die Landwirtschaft gelten andere Regeln; dafür passt der Rechner nicht, siehe [docs/annahmen-und-grenzen.md](docs/annahmen-und-grenzen.md).

Der Gewinn lässt sich pro Monat oder pro Jahr eingeben, das Ergebnis pro Monat oder pro Jahr anzeigen. Gerechnet wird wahlweise mit den Werten für 2026 oder 2027.

> **Haftungsausschluss:** Der Rechner liefert eine Schätzung zur Orientierung. Er ersetzt keine Steuer-, Rechts- oder Finanzberatung. Alle Angaben ohne Gewähr; die Nutzung erfolgt auf eigene Verantwortung. Details in [HAFTUNGSAUSSCHLUSS.md](HAFTUNGSAUSSCHLUSS.md).

## Benutzen

Online unter [chris-lep.github.io/svs-steuer-rechner](https://chris-lep.github.io/svs-steuer-rechner/), oder offline: die Datei [`dist/svs-steuer-rechner-offline.html`](dist/svs-steuer-rechner-offline.html) herunterladen und im Browser öffnen. Sie ist vollständig eigenständig: Schriften sind eingebettet, es gibt keine Anfragen an andere Server, und alle Eingaben bleiben im Browser.

Eingabe ist der **Gewinn vor SVS und vor Steuer**, also Einnahmen minus Betriebsausgaben, aber noch ohne die SVS-Beiträge selbst.

## Was gerechnet wird, kurz

1. Pflichtversichert ist man, wenn die Einkünfte nach Gewinnfreibetrag die Versicherungsgrenze (€6.613,20 im Jahr) übersteigen. Das entspricht etwa €7.780 Jahresgewinn.
2. SVS-Beitragsgrundlage = Gewinn − Selbständigenvorsorge − Unfallversicherung − Gewinnfreibetrag, begrenzt durch Mindest- und Höchstbeitragsgrundlage. Weil der Gewinnfreibetrag von den Beiträgen abhängt, wird die Grundlage als Fixpunkt berechnet.
3. Beiträge: 18,5 % PV + 6,8 % KV + 1,53 % Selbständigenvorsorge der Grundlage, plus fixe Unfallversicherung.
4. Einkommensteuer: Gewinn minus SVS-Beiträge minus Grundfreibetrag (15 % bis €33.000 Gewinn), darauf der Einkommensteuertarif des gewählten Jahres.
5. Netto = Gewinn − SVS − Einkommensteuer.

Die ausführliche Herleitung mit durchgerechnetem Beispiel steht in [docs/berechnung.md](docs/berechnung.md).

## Projektstruktur

```
svs-steuer-rechner/
├── README.md                    Überblick (diese Datei)
├── CLAUDE.md                    Hinweise für die Arbeit mit Claude Code
├── HAFTUNGSAUSSCHLUSS.md        Haftungsausschluss (Deutsch)
├── LICENSE                      MIT-Lizenz
├── .github/
│   ├── workflows/pages.yml      Tests, Build-Prüfung, Veröffentlichung auf GitHub Pages
│   └── dependabot.yml           hält die Actions aktuell
├── CHANGELOG.md                 Versionsgeschichte
├── src/
│   └── svs-steuer-rechner.html  Quelle (einzige Stelle für Änderungen)
├── dist/
│   └── svs-steuer-rechner-offline.html   gebaute, eigenständige Datei
├── tools/
│   └── build_offline.py         baut dist/ aus src/
├── tests/
│   └── rechenlogik.test.mjs     Tests der Rechenlogik
└── docs/
    ├── berechnung.md            Rechenweg Schritt für Schritt, mit Begründung
    ├── werte-und-quellen.md     alle Zahlenwerte je Jahr, Rechtsgrundlagen, Quellen
    ├── annahmen-und-grenzen.md  was der Rechner abdeckt und was nicht
    ├── code-aufbau.md           wie der Code aufgebaut ist
    ├── jahreswechsel.md         Checkliste: neues Jahr einpflegen
    └── veroeffentlichung.md     Hosting, Versionen und Releases
```

## Entwickeln

Voraussetzungen: Node.js 20+, Python 3.12+, npm (nur für den Build).

```bash
node --test                     # Rechenlogik testen
python3 tools/build_offline.py  # dist/ neu bauen (lädt die Schriften von npm)
```

Geändert wird immer nur `src/svs-steuer-rechner.html`. Danach Tests laufen lassen, `dist/` neu bauen, mitcommitten und die Doku nachziehen. Bei jedem Push prüft GitHub Actions Tests und Build und bricht ab, wenn `dist/` nicht zu `src/` passt; von `main` wird die Seite automatisch veröffentlicht. Jede Version hat ein Tag `vX.Y.Z` und ein [Release](https://github.com/chris-lep/svs-steuer-rechner/releases) mit der Offline-Datei; Änderungen stehen im [CHANGELOG](CHANGELOG.md). Den Ablauf beschreibt [docs/veroeffentlichung.md](docs/veroeffentlichung.md).

## Stand der Werte

Recherchiert am 19.12.2026. Für 2026 sind alle Werte endgültig. Für 2027 sind die Steuerstufen verordnet; SVS-Höchstbeitragsgrundlage und Unfallversicherung sind voraussichtliche Werte und im Rechner so gekennzeichnet. Übersicht und Quellen: [docs/werte-und-quellen.md](docs/werte-und-quellen.md).

## Lizenz

Der Code steht unter der [MIT-Lizenz](LICENSE). Zusätzlich gilt der [Haftungsausschluss](HAFTUNGSAUSSCHLUSS.md).

Fehler gefunden oder ein Wert veraltet? Bitte ein [Issue](https://github.com/chris-lep/svs-steuer-rechner/issues) anlegen, am besten mit Quelle.
