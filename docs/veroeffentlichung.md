# Checkliste vor dem Veröffentlichen

Diese Punkte sind eine Orientierung und keine Rechtsberatung. Bei Unsicherheit, und jedenfalls bevor der Rechner kommerziell genutzt oder beworben wird, eine Anwältin, einen Anwalt oder die Wirtschaftskammer fragen.

## 1. Haftung

- `HAFTUNGSAUSSCHLUSS.md` liegt im Projekt, und die Seite selbst trägt im Footer einen Haftungsausschluss. Beide bleiben bei jeder Änderung erhalten.
- Nach österreichischem Recht lässt sich die Haftung für **leichte Fahrlässigkeit** begrenzen. Haftung für **Vorsatz, grobe Fahrlässigkeit und Personenschäden** lässt sich nicht ausschließen; gegenüber Verbraucher:innen gelten zusätzlich die Grenzen des Konsumentenschutzgesetzes. Der Haftungsausschluss ist deshalb mit „soweit gesetzlich zulässig“ formuliert.
- Das wirksamste Mittel gegen Haftungsrisiken ist ein korrekter, aktueller und klar eingegrenzter Rechner: Werte mit Quellen, voraussichtliche Werte gekennzeichnet, Annahmen sichtbar auf der Seite, Stand-Datum angegeben. Das ist umgesetzt; beim Jahreswechsel pflegen ([jahreswechsel.md](jahreswechsel.md)).
- Den Rechner unentgeltlich und ohne Vertragsbeziehung anbieten (kein Login, keine Bezahlung, keine individuelle Auskunft).

## 2. Lizenz

- `LICENSE` nennt Christopher Lepenik als Rechteinhaber.
- MIT erlaubt anderen, den Code frei zu nutzen und zu verändern, schließt Gewährleistung aus und verlangt nur den Copyright-Hinweis. Wer Nachbauten ohne Quellcode verhindern will, wählt stattdessen eine Copyleft-Lizenz (z. B. AGPL-3.0).

## 3. Impressum (Offenlegung nach Mediengesetz)

- Eine Website in Österreich ist ein Medium im Sinn des Mediengesetzes. Für kleine Websites verlangt § 25 Abs. 5 MedienG nach Auskunft des Unternehmensserviceportals Name, Gegenstand der Tätigkeit und Wohnort bzw. Sitz, ständig leicht auffindbar.
- Die Offenlegungspflicht hängt nicht an journalistischen Inhalten: Jede Website ist ein Medium. § 25 Abs. 5 senkt für kleine Websites nur den Umfang. Der Footer der Seite enthält deshalb eine kurze Offenlegung (Medieninhaber mit Wohnort, grundlegende Richtung), wie in derstandard-feeds. Ein Impressum nach § 5 ECG ist nur für kommerzielle Dienste nötig.
- Quellen: [USP: Offenlegungspflicht § 25 MedienG](https://www.usp.gv.at/themen/brancheninformationen/information-und-kommunikation/offenlegungspflicht-gemaess-para-25-mediengesetz.html), [WKO: Informationspflichten nach dem Mediengesetz](https://www.wko.at/internetrecht/informationspflichten-nach-dem-mediengesetz-fuer-websites).

## 4. Datenschutz

- Für eine öffentliche Website die Datei aus `dist/` verwenden. Sie lädt nichts von fremden Servern; die Quelldatei in `src/` lädt Google Fonts, wodurch die IP-Adresse der Besucher:innen an Google übertragen wird. Das ist in Österreich und Deutschland wiederholt beanstandet worden.
- Der Rechner speichert keine Eingaben und sendet keine Daten. Keine Analyse- oder Tracking-Werkzeuge ergänzen, ohne eine Datenschutzerklärung und gegebenenfalls eine Einwilligung vorzusehen.
- Der Hosting-Anbieter (GitHub Pages) verarbeitet Zugriffsdaten. Der Footer nennt das in einem kurzen Datenschutzhinweis mit Link zur Datenschutzerklärung von GitHub.

## 5. Inhaltlich

- Auf der Seite stehen: Annahmen, Werte-Tabelle mit Status, Quellen, Versionsvermerk mit Recherchedatum. Vor jeder Veröffentlichung prüfen, ob die Werte noch aktuell sind.
- Keine Formulierungen, die nach Beratung oder Garantie klingen („So viel zahlst du“, „exakt“). Die Seite spricht durchgehend von Schätzung.

## 6. Hosting mit GitHub Pages

Öffentliche Adresse: https://chris-lep.github.io/svs-steuer-rechner/

Der Workflow `.github/workflows/pages.yml` läuft bei jedem Push und Pull Request:

1. `node --test`,
2. `python3 tools/build_offline.py`,
3. bricht ab, wenn das committete `dist/` nicht zum Build passt (also nach Änderungen an `src/` neu bauen und mitcommitten),
4. auf `main`: veröffentlicht `dist/svs-steuer-rechner-offline.html` als `index.html` auf GitHub Pages.

Einmalig in den Repository-Einstellungen: Pages → Source „GitHub Actions“ (oder `gh api -X POST repos/chris-lep/svs-steuer-rechner/pages -f build_type=workflow`).

Dependabot (`.github/dependabot.yml`) hält die per Commit-Hash fixierten Actions monatlich aktuell.
