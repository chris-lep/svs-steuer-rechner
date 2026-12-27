#!/usr/bin/env python3
"""Baut aus src/svs-steuer-rechner.html eine eigenständige Offline-Datei.

Die Quelldatei ist im claude.ai-Artifact-Format geschrieben: Sie enthält nur
<title>, <meta>, <link>, <style>, Markup und <script>, ohne <html>/<head>/<body>.
Dieses Skript

  1. lädt die drei Schriften (Space Grotesk, IBM Plex Sans, JetBrains Mono)
     als woff2 aus den @fontsource-Paketen von npm,
  2. bettet sie als Base64-@font-face direkt ins CSS ein,
  3. übernimmt Titel und Beschreibung, entfernt die Google-Fonts-Links und die
     claude:*-Metatags,
  4. ergänzt das HTML-Grundgerüst und
  5. schreibt dist/svs-steuer-rechner-offline.html.

Aufruf (aus dem Projektordner):  python3 tools/build_offline.py
Voraussetzungen: Python 3.12+, npm im PATH, Netzzugang zur npm-Registry.
"""

import base64
import re
import subprocess
import sys
import tarfile
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "svs-steuer-rechner.html"
DIST = ROOT / "dist" / "svs-steuer-rechner-offline.html"

# Schriftfamilie -> (npm-Paket, Dateipräfix, benötigte Schriftschnitte)
FONTS = {
    "Space Grotesk": ("@fontsource/space-grotesk@5.3.1", "space-grotesk", [500, 600, 700]),
    "IBM Plex Sans": ("@fontsource/ibm-plex-sans@5.3.1", "ibm-plex-sans", [400, 500, 600]),
    "JetBrains Mono": ("@fontsource/jetbrains-mono@5.3.1", "jetbrains-mono", [500, 600, 700]),
}
SUBSET = "latin"  # enthält Umlaute, ß und das Euro-Zeichen

SKELETON = """<!DOCTYPE html>
<html lang="de-AT">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
{title}
{description}
{style}
</head>
<body>
{body}
</body>
</html>
"""


def fetch_package(spec: str, workdir: Path) -> Path:
    """Lädt ein npm-Paket als Tarball und entpackt es; gibt den package-Ordner zurück."""
    result = subprocess.run(
        ["npm", "pack", spec, "--silent"],
        cwd=workdir, check=True, capture_output=True, text=True,
    )
    tarball = workdir / result.stdout.strip().splitlines()[-1]
    target = workdir / tarball.stem
    with tarfile.open(tarball) as tar:
        tar.extractall(target, filter="data")
    return target / "package"


def font_faces(workdir: Path) -> str:
    faces = []
    for family, (spec, prefix, weights) in FONTS.items():
        package = fetch_package(spec, workdir)
        for weight in weights:
            woff2 = package / "files" / f"{prefix}-{SUBSET}-{weight}-normal.woff2"
            data = base64.b64encode(woff2.read_bytes()).decode("ascii")
            faces.append(
                f'@font-face{{font-family:"{family}";font-style:normal;font-weight:{weight};'
                f'font-display:swap;src:url(data:font/woff2;base64,{data}) format("woff2")}}'
            )
    return "\n".join(faces)


def build(faces: str) -> str:
    source = SRC.read_text(encoding="utf-8")
    title = re.search(r"<title>.*?</title>", source, re.S).group(0)
    description = re.search(r'<meta name="description"[^>]*>', source).group(0)
    style_start = source.index("<style>")
    style_end = source.index("</style>") + len("</style>")
    style = source[style_start:style_end].replace("<style>", "<style>\n" + faces + "\n", 1)
    body = source[style_end:].strip()
    html = SKELETON.format(title=title, description=description, style=style, body=body)

    leftovers = [host for host in ("fonts.googleapis.com", "fonts.gstatic.com") if host in html]
    if leftovers:
        sys.exit(f"Fehler: externe Schriftquelle noch enthalten: {leftovers}")
    return html


def main() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        faces = font_faces(Path(tmp))
    html = build(faces)
    DIST.parent.mkdir(parents=True, exist_ok=True)
    DIST.write_text(html, encoding="utf-8")
    print(f"geschrieben: {DIST.relative_to(ROOT)} ({len(html) // 1024} KB)")


if __name__ == "__main__":
    main()
