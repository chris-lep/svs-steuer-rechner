# Veröffentlichung

## Hosting mit GitHub Pages

Öffentliche Adresse: https://chris-lep.github.io/svs-steuer-rechner/

Der Workflow `.github/workflows/pages.yml` läuft bei jedem Push und Pull Request:

1. `node --test`,
2. `python3 tools/build_offline.py`,
3. bricht ab, wenn das committete `dist/` nicht zum Build passt (also nach Änderungen an `src/` neu bauen und mitcommitten),
4. auf `main`: veröffentlicht `dist/svs-steuer-rechner-offline.html` als `index.html` auf GitHub Pages.

Einmalig in den Repository-Einstellungen: Pages → Source „GitHub Actions“ (oder `gh api -X POST repos/chris-lep/svs-steuer-rechner/pages -f build_type=workflow`).

Dependabot (`.github/dependabot.yml`) hält die per Commit-Hash fixierten Actions monatlich aktuell.

Veröffentlicht wird immer die Datei aus `dist/`. Sie lädt nichts von anderen Servern; die Quelldatei in `src/` lädt Schriften von Google.

## Versionen und Releases

Versionen haben immer drei Teile, MAJOR.MINOR.PATCH ([Semantic Versioning](https://semver.org/lang/de/)):

- **PATCH** (2.1.0 → 2.1.1): Korrekturen, aktualisierte oder endgültig kundgemachte Werte, Textänderungen.
- **MINOR** (2.1.x → 2.2.0): neue Funktionen oder ein neues Jahr.
- **MAJOR** (2.x → 3.0.0): grundlegend anderes Rechenmodell oder andere Bedienung.

Ablauf:

1. `src/`, Tests und Doku ändern.
2. Oben in `CHANGELOG.md` einen Eintrag `## X.Y.Z · TT.MM.JJJJ` anlegen und im Footer von `src/` `Version X.Y.Z` setzen. Ein Test prüft, dass beide übereinstimmen.
3. `node --test`, `python3 tools/build_offline.py`, alles committen, auch `dist/`.
4. Tag setzen: `git tag -a vX.Y.Z -m "Version X.Y.Z"`.
5. Pushen: `git push origin main vX.Y.Z`. Der Workflow veröffentlicht die Seite.
6. GitHub Release mit dem CHANGELOG-Eintrag als Text und der Offline-Datei als Download:
   ```bash
   awk '/^## /{n++} n==1' CHANGELOG.md | tail -n +2 > /tmp/notes.md
   gh release create vX.Y.Z dist/svs-steuer-rechner-offline.html --title "X.Y.Z" --notes-file /tmp/notes.md
   ```
