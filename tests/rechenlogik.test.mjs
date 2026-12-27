// Tests der Rechenlogik. Aufruf aus dem Projektordner:  node --test
//
// Die Rechenfunktionen stehen im <script> von src/svs-steuer-rechner.html
// zwischen den Markierungen "// ---- Konstanten ----" und
// "// ---- Zustand und DOM ----". Der Test schneidet diesen Abschnitt aus und
// führt ihn ohne Browser aus. Die Markierungen müssen darum erhalten bleiben.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const SOURCE = new URL("../src/svs-steuer-rechner.html", import.meta.url);
const START_MARKER = "// ---- Konstanten ----";
const END_MARKER = "// ---- Zustand und DOM ----";
const CENT = 0.01;
const EURO = 1;

function loadLogic() {
  const html = readFileSync(SOURCE, "utf8");
  const start = html.indexOf(START_MARKER);
  const end = html.indexOf(END_MARKER);
  assert.ok(start > 0 && end > start, "Markierungen im Script nicht gefunden");
  const code = html.slice(start, end);
  return new Function(`${code}; return { compute, incomeTax, marginalRate, grundfreibetrag, parseAmount, formatAmount, toAnnual, fromAnnual, YEARS };`)();
}

const { compute, incomeTax, marginalRate, grundfreibetrag, parseAmount, formatAmount, toAnnual, fromAnnual, YEARS } = loadLogic();
const near = (actual, expected, tol, msg) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${msg}: ${actual} statt ${expected}`);

test("Steuertarif 2026 stimmt mit Handrechnung überein", () => {
  // 0 % bis 13.539, 20 % bis 21.992, 30 % darüber
  const expected = (21992 - 13539) * 0.20 + (27248.88 - 21992) * 0.30;
  near(incomeTax(27248.88, YEARS[2026].brackets), expected, CENT, "Tarifsteuer");
  assert.equal(incomeTax(13539, YEARS[2026].brackets), 0);
  assert.equal(marginalRate(27248.88, YEARS[2026].brackets), 0.30);
});

test("Steuertarif 2027 hat die verordneten Grenzen", () => {
  assert.deepEqual(YEARS[2027].brackets, [13846, 22491, 37285, 71960, 107236, 1000000]);
  assert.equal(incomeTax(13846, YEARS[2027].brackets), 0);
});

test("Grundfreibetrag: 15 % bis 33.000 Gewinn, höchstens 4.950", () => {
  assert.equal(grundfreibetrag(20000), 3000);
  assert.equal(grundfreibetrag(33000), 4950);
  assert.equal(grundfreibetrag(80000), 4950);
  assert.equal(grundfreibetrag(-500), 0);
});

test("Referenzbeispiel 2026: 42.000 Gewinn im Jahr (3.500 im Monat)", () => {
  const r = compute(42000, YEARS[2026]);
  assert.equal(r.pflicht, true);
  near(r.bgl, 36477.75, CENT, "Beitragsgrundlage");
  near(r.svs, 9942.50, CENT, "SVS gesamt");
  near(r.gfb, 4808.63, CENT, "Gewinnfreibetrag");
  near(r.zve, 27248.88, CENT, "zu versteuern");
  near(r.tax, 3267.66, CENT, "Einkommensteuer");
  near(r.net, 28789.84, CENT, "Netto");
});

test("Referenzbeispiel 2027: 42.000 Gewinn im Jahr", () => {
  const r = compute(42000, YEARS[2027]);
  near(r.svs, 9948.02, CENT, "SVS gesamt");
  near(r.tax, 3154.96, CENT, "Einkommensteuer");
  near(r.net, 28897.03, CENT, "Netto");
});

test("Fixpunkt: Beitragsgrundlage = Gewinn − Vorsorge − Unfallvers. − Gewinnfreibetrag", () => {
  for (const year of [2026, 2027]) {
    for (const G of [9000, 25000, 42000, 60000, 90000]) {
      const r = compute(G, YEARS[year]);
      near(r.bgl, G - r.sv - r.uv - r.gfb, CENT, `Fixpunkt ${year}/${G}`);
    }
  }
});

test("Versicherungsgrenze greift bei Einkünften nach Gewinnfreibetrag (≈ 7.780,24 Gewinn)", () => {
  const below = compute(7780, YEARS[2026]);
  assert.equal(below.pflicht, false);
  assert.equal(below.svs, 0, "unter der Grenze auch keine Unfallversicherung");
  assert.equal(compute(7781, YEARS[2026]).pflicht, true);
});

test("Knapp über der Grenze gilt die Mindestbeitragsgrundlage", () => {
  const r = compute(7781, YEARS[2026]);
  assert.ok(r.bgl >= YEARS[2026].minBgl - CENT);
});

test("Höchstbeitragsgrundlage deckelt die SVS", () => {
  for (const year of [2026, 2027]) {
    const r = compute(250000, YEARS[year]);
    near(r.bgl, YEARS[year].maxBgl, CENT, `Deckel ${year}`);
  }
});

test("Oberhalb der Versicherungsgrenze steigt das Netto mit jedem Euro Gewinn", () => {
  for (const year of [2026, 2027]) {
    let previous = compute(8000, YEARS[year]).net;
    for (let G = 8500; G <= 300000; G += 500) {
      const net = compute(G, YEARS[year]).net;
      assert.ok(net > previous - EURO, `Netto sinkt bei ${G} (${year})`);
      previous = net;
    }
  }
});

test("Netto + SVS + Steuer ergibt immer den Gewinn", () => {
  for (const G of [0, 5000, 7781, 42000, 150000]) {
    const r = compute(G, YEARS[2027]);
    near(r.net + r.svs + r.tax, G, CENT, `Summe bei ${G}`);
  }
});

test("Eingabe: Tausenderpunkte und Dezimalkomma werden richtig gelesen", () => {
  // Regression 2.1.2: „3.500“ wurde als 3,50 € gelesen.
  const cases = {
    "3500": 3500, "3.500": 3500, "3,500": 3500, "3 500": 3500, "€ 3.500": 3500,
    "42.000": 42000, "1.000.000": 1000000, "3500,50": 3500.5, "3500.50": 3500.5,
    "3.500,50": 3500.5, "3,500.50": 3500.5, "3,5": 3.5, "3500,": 3500, "": 0,
  };
  for (const [text, expected] of Object.entries(cases)) {
    assert.equal(parseAmount(text), expected, `Eingabe „${text}“`);
  }
  for (const text of ["-500", "abc", "1e5", "3.50.0", "3.500,50,1", ","]) {
    assert.equal(parseAmount(text), null, `Eingabe „${text}“ ist ungültig`);
  }
});

test("Eingabe: angezeigte Beträge werden wieder gleich gelesen", () => {
  assert.equal(formatAmount(3500), "3.500");
  assert.equal(formatAmount(41500 / 12), "3.458,33");
  for (const v of [0, 50, 999, 3500, 3458.33, 41400, 120000, 1234567.5]) {
    assert.equal(parseAmount(formatAmount(v)), v, `Betrag ${v}`);
  }
});

test("Eingabe: Umschalten Monat/Jahr ändert den Gewinn nicht", () => {
  // Regression 2.1.2: 3.450 im Monat wurden zu 41.500 statt 41.400 im Jahr.
  assert.equal(formatAmount(fromAnnual(toAnnual(3450, "month"), "year")), "41.400");
  assert.equal(formatAmount(fromAnnual(toAnnual(41400, "year"), "month")), "3.450");
});

test("Seite: das hidden-Attribut überstimmt eigene display-Regeln", () => {
  // Regression 2.0.1: .note{display:flex} hat hidden überstimmt, der Hinweis
  // zur Versicherungsgrenze war in der Offline-Datei immer sichtbar.
  const html = readFileSync(SOURCE, "utf8");
  assert.match(html, /\[hidden\]\s*\{\s*display\s*:\s*none\s*!important\s*\}/);
});

test("Versionsvermerk im Footer = neuester Eintrag in CHANGELOG.md", () => {
  // Versionen haben immer drei Teile (MAJOR.MINOR.PATCH), siehe docs/veroeffentlichung.md.
  const html = readFileSync(SOURCE, "utf8");
  const changelog = readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8");
  const footer = html.match(/Version (\S+) · Werte recherchiert am/);
  const newest = changelog.match(/^## (\S+) · (\d{2}\.\d{2}\.\d{4})$/m);
  assert.ok(footer, "Versionsvermerk im Footer nicht gefunden");
  assert.ok(newest, "Kein Eintrag „## X.Y.Z · TT.MM.JJJJ“ in CHANGELOG.md");
  assert.match(newest[1], /^\d+\.\d+\.\d+$/, "Version im CHANGELOG hat nicht drei Teile");
  assert.equal(footer[1], newest[1], "Footer und CHANGELOG nennen verschiedene Versionen");
});
