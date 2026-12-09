// node --test repo/tests
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  stapel, istTrio, merkmalStatus, fehlendeKarte, findeTrio, gibtEsTrio, alleTrios, mischen, zufall, schluessel,
} from '../js/trio.js?v=1';

// Merkmale: [Tier, Farbe, Anzahl, Hintergrund]; Tier 0 Fisch, 1 Seestern, 2 Qualle
const kombis = (arr) => {
  const out = [];
  for (let i = 0; i < arr.length; i++)
    for (let j = i + 1; j < arr.length; j++)
      for (let l = j + 1; l < arr.length; l++) out.push([arr[i], arr[j], arr[l]]);
  return out;
};

test('Handliste: Beispiele aus SPIELIDEE.md', () => {
  // 1 roter Fisch, 2 rote Seesterne, 3 rote Quallen → Trio
  assert.equal(istTrio([0, 0, 0], [1, 0, 1], [2, 0, 2]), true);
  // 1 roter Fisch, 2 rote Fische, 3 blaue Fische → Farbe zwei gleich → kein Trio
  assert.equal(istTrio([0, 0, 0], [0, 0, 1], [0, 1, 2]), false);
  assert.deepEqual(merkmalStatus([0, 0, 0], [0, 0, 1], [0, 1, 2]), ['gleich', 'zweiGleich', 'verschieden']);
  assert.deepEqual(merkmalStatus([0, 0, 0], [1, 0, 1], [2, 0, 2]), ['verschieden', 'gleich', 'verschieden']);
});

test('Weitere Handbeispiele', () => {
  assert.equal(istTrio([0, 1], [0, 1], [0, 1]), true); // drei gleiche Karten (gibt es im Stapel nicht, Regel stimmt trotzdem)
  assert.equal(istTrio([0, 0], [1, 1], [2, 2]), true);
  assert.equal(istTrio([0, 0], [1, 1], [2, 1]), false);
  assert.equal(istTrio([2, 1, 0, 2], [2, 0, 1, 2], [2, 2, 2, 2]), true);
  assert.equal(istTrio([2, 1, 0, 2], [2, 0, 1, 2], [2, 2, 2, 1]), false);
});

test('Stapel: 3^k verschiedene Karten', () => {
  for (const k of [2, 3, 4]) {
    const s = stapel(k);
    assert.equal(s.length, 3 ** k);
    assert.equal(new Set(s.map(schluessel)).size, 3 ** k);
    assert.ok(s.every((c) => c.length === k && c.every((v) => v >= 0 && v <= 2)));
  }
  assert.throws(() => stapel(0));
  assert.throws(() => stapel(5));
});

test('Anzahl Trios = 3^k·(3^k−1)/6 (MATHEMATIK.md: 12 / 117 / 1080)', () => {
  const erwartet = { 2: 12, 3: 117, 4: 1080 };
  for (const k of [2, 3, 4]) {
    const n = kombis(stapel(k)).filter(([a, b, c]) => istTrio(a, b, c)).length;
    assert.equal(n, erwartet[k]);
    assert.equal(alleTrios(stapel(k)).length, erwartet[k]);
  }
});

test('Summen-Trick stimmt mit der Wortregel überein', () => {
  for (const [a, b, c] of kombis(stapel(3))) {
    const wort = a.every((_, i) => new Set([a[i], b[i], c[i]]).size !== 2);
    assert.equal(istTrio(a, b, c), wort);
  }
});

test('Zu zwei Karten gibt es genau eine dritte', () => {
  const s = stapel(3);
  for (let i = 0; i < s.length; i++)
    for (let j = i + 1; j < s.length; j++) {
      const passend = s.filter((c, l) => l !== i && l !== j && istTrio(s[i], s[j], c));
      assert.equal(passend.length, 1);
      assert.deepEqual(passend[0], fehlendeKarte(s[i], s[j]));
    }
});

test('findeTrio / gibtEsTrio', () => {
  assert.equal(findeTrio([[0, 0], [1, 1], [0, 1], [1, 0]]), null); // trio-freie Menge mit 4 Karten
  assert.equal(gibtEsTrio([[0, 0], [1, 1], [0, 1], [1, 0]]), false);
  const t = findeTrio([[0, 1], [0, 0], [1, 1], [2, 1]]);
  assert.deepEqual(t, [0, 2, 3]);
  assert.equal(findeTrio([]), null);
});

test('Garantie: jede Menge mit 5 (k=2) bzw. 10 (k=3) Karten enthält ein Trio', () => {
  // k=2: alle 126 Fünfer-Mengen vollständig
  const s2 = stapel(2);
  const fuenfer = [];
  const rek = (start, akt) => {
    if (akt.length === 5) { fuenfer.push(akt.slice()); return; }
    for (let i = start; i < s2.length; i++) { akt.push(s2[i]); rek(i + 1, akt); akt.pop(); }
  };
  rek(0, []);
  assert.equal(fuenfer.length, 126);
  assert.ok(fuenfer.every(gibtEsTrio));
  // k=3: Stichprobe (vollständig im Python-Skript tools/pruefe_mathematik.py)
  const rnd = zufall(7);
  for (let n = 0; n < 20000; n++) assert.ok(gibtEsTrio(mischen(stapel(3), rnd).slice(0, 10)));
});

test('mischen: gleiche Karten, fester Zufall wiederholbar', () => {
  const a = mischen(stapel(3), zufall(1));
  const b = mischen(stapel(3), zufall(1));
  assert.deepEqual(a, b);
  assert.deepEqual(a.map(schluessel).sort(), stapel(3).map(schluessel).sort());
});
