// node --test repo/tests
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Partie, STUFEN } from '../js/partie.js?v=1';
import { findeTrio, gibtEsTrio, zufall, schluessel } from '../js/trio.js?v=1';

/** Eine Partie mit zufällig gewählten Trios zu Ende spielen; prüft dabei die Garantie. */
function durchspielen(stufe, seed) {
  const rnd = zufall(seed);
  const p = new Partie(stufe, rnd);
  const gesehen = new Set(p.tisch.map(schluessel));
  let maxTisch = p.tisch.length;
  while (!p.vorbei) {
    assert.ok(gibtEsTrio(p.tisch), 'Tisch ohne Trio, obwohl die Partie läuft');
    const r = p.versuch(findeTrio(p.tisch));
    assert.equal(r.trio, true);
    p.tisch.forEach((k) => gesehen.add(schluessel(k)));
    maxTisch = Math.max(maxTisch, p.tisch.length);
    assert.equal(new Set(p.tisch.map(schluessel)).size, p.tisch.length, 'doppelte Karte auf dem Tisch');
  }
  return { p, gesehen, maxTisch };
}

test('Start: Tischgröße und Stapel je Stufe', () => {
  for (const [stufe, s] of Object.entries(STUFEN)) {
    const p = new Partie(Number(stufe), zufall(3));
    assert.ok(p.tisch.length >= s.tisch);
    assert.equal(p.tisch.length + p.stapel.length, 3 ** s.k);
    assert.ok(gibtEsTrio(p.tisch));
  }
  assert.throws(() => new Partie(4));
});

test('Simulation: nie ein Tisch ohne Trio, solange der Stapel Karten hat (je 2000 Partien)', () => {
  const tischMax = { 1: 0, 2: 0, 3: 0 };
  for (const stufe of [1, 2, 3]) {
    for (let seed = 1; seed <= 2000; seed++) {
      const { p, gesehen, maxTisch } = durchspielen(stufe, seed);
      assert.equal(p.stapel.length, 0);
      assert.equal(gesehen.size, 3 ** STUFEN[stufe].k, 'jede Karte kam einmal auf den Tisch');
      tischMax[stufe] = Math.max(tischMax[stufe], maxTisch);
    }
  }
  // Layout muss so viele Karten fassen (Python-Simulation: 6 / 12 / 18)
  assert.ok(tischMax[1] <= 6, `Stufe 1: ${tischMax[1]}`);
  assert.ok(tischMax[2] <= 12, `Stufe 2: ${tischMax[2]}`);
  assert.ok(tischMax[3] <= 21, `Stufe 3: ${tischMax[3]}`); // 21 Karten enthalten sicher ein Trio
});

test('Stufe 1: immer genau 3 Trios, nichts bleibt liegen; neue Runde mischt neu', () => {
  for (let seed = 1; seed <= 500; seed++) {
    const { p } = durchspielen(1, seed);
    assert.equal(p.gefunden, 3);
    assert.equal(p.tisch.length, 0);
    p.neueRunde();
    assert.equal(p.runde, 2);
    assert.equal(p.tisch.length, 6);
    assert.equal(p.gefunden, 3, 'Zähler läuft über Runden weiter');
  }
});

test('Falscher Versuch ändert nichts und liefert die Begründung', () => {
  const p = new Partie(2, zufall(11));
  // drei Karten suchen, die kein Trio sind
  let wahl = null;
  for (let i = 0; i < p.tisch.length && !wahl; i++)
    for (let j = i + 1; j < p.tisch.length && !wahl; j++)
      for (let l = j + 1; l < p.tisch.length && !wahl; l++) {
        const vorher = p.tisch.slice();
        const r = p.versuch([i, j, l]);
        if (!r.trio) {
          wahl = r;
          assert.deepEqual(p.tisch, vorher);
          assert.equal(p.gefunden, 0);
          assert.ok(r.status.includes('zweiGleich'));
          assert.equal(r.status.length, 3);
        }
      }
  assert.ok(wahl);
});

test('Ungültige Auswahl wird abgelehnt', () => {
  const p = new Partie(1, zufall(5));
  assert.throws(() => p.versuch([0, 1]));
  assert.throws(() => p.versuch([0, 0, 1]));
  assert.throws(() => p.versuch([0, 1, 99]));
});

test('Tipp: erst 1, dann 2 Karten desselben Trios, nie alle drei', () => {
  const p = new Partie(2, zufall(9));
  const eins = p.tipp(1);
  const zwei = p.tipp(2);
  assert.equal(eins.length, 1);
  assert.equal(zwei.length, 2);
  assert.equal(zwei[0], eins[0]);
  assert.equal(p.tipp(3).length, 2);
  const t = findeTrio(p.tisch);
  p.versuch(t);
  assert.ok(p.tipp(1).length === 1 || p.vorbei);
});

test('Freie Plätze werden aufgefüllt, übrige Karten bleiben liegen', () => {
  let geprueft = 0;
  for (let seed = 1; seed <= 50; seed++) {
    const p = new Partie(2, zufall(seed));
    if (p.tisch.length !== 9) continue;
    const t = findeTrio(p.tisch);
    const vorher = p.tisch.map(schluessel);
    p.versuch(t);
    if (p.tisch.length !== 9) continue;
    const jetzt = p.tisch.map(schluessel);
    for (let i = 0; i < 9; i++) if (!t.includes(i)) assert.equal(jetzt[i], vorher[i]);
    geprueft += 1;
  }
  assert.ok(geprueft > 30, `nur ${geprueft} Fälle geprüft`);
});
