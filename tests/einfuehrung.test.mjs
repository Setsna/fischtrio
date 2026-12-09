// node --test repo/tests
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { beispielTrio, beispielKeinTrio, ergaenzeAufgabe, findeAufgabe } from '../js/einfuehrung.js?v=1';
import { istTrio, merkmalStatus, gibtEsTrio, schluessel, zufall } from '../js/trio.js?v=1';

// gültige Karten (jeder Wert 0, 1 oder 2) und keine doppelten
const verschieden = (karten) => karten.every((k) => k.every((v) => v === 0 || v === 1 || v === 2))
  && new Set(karten.map(schluessel)).size === karten.length;

test('A: Beispiel-Trio ist ein Trio mit „gleich“ und „verschieden“', () => {
  const rnd = zufall(1);
  for (const k of [2, 3, 4]) for (let n = 0; n < 500; n++) {
    const t = beispielTrio(k, rnd);
    assert.ok(verschieden(t));
    assert.ok(istTrio(...t));
    const st = merkmalStatus(...t);
    assert.ok(st.includes('gleich') && st.includes('verschieden'), st.join());
  }
});

test('A: Beispiel ohne Trio hat genau ein Merkmal „zwei gleich, eins anders“', () => {
  const rnd = zufall(2);
  for (const k of [2, 3, 4]) for (let n = 0; n < 500; n++) {
    const t = beispielKeinTrio(k, rnd);
    assert.ok(verschieden(t));
    assert.equal(istTrio(...t), false);
    assert.equal(merkmalStatus(...t).filter((s) => s === 'zweiGleich').length, 1);
  }
});

test('B: genau eine der drei Antworten ergänzt das Trio, alle Karten verschieden', () => {
  const rnd = zufall(3);
  for (const k of [2, 3, 4]) for (let n = 0; n < 500; n++) {
    const { paar, optionen, richtig } = ergaenzeAufgabe(k, rnd);
    assert.equal(optionen.length, 3);
    assert.ok(verschieden([...paar, ...optionen]));
    const passend = optionen.map((o, i) => (istTrio(paar[0], paar[1], o) ? i : -1)).filter((i) => i >= 0);
    assert.deepEqual(passend, [richtig]);
  }
});

test('C: Tisch mit 6 verschiedenen Karten und mindestens einem Trio', () => {
  const rnd = zufall(4);
  for (const k of [2, 3, 4]) for (let n = 0; n < 300; n++) {
    const t = findeAufgabe(k, 6, rnd);
    assert.equal(t.length, 6);
    assert.ok(verschieden(t));
    assert.ok(gibtEsTrio(t));
  }
});

test('Duell: Ende-Text je Seite (Sieg, Niederlage, Unentschieden)', async () => {
  const { endeSchluessel } = await import('../js/duell.js?v=1');
  assert.equal(endeSchluessel({ oben: 5, unten: 3 }, 'oben'), 'duell.sieg');
  assert.equal(endeSchluessel({ oben: 5, unten: 3 }, 'unten'), 'duell.niederlage');
  assert.equal(endeSchluessel({ oben: 4, unten: 4 }, 'unten'), 'duell.unentschieden');
});
