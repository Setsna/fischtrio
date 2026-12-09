// node --test repo/tests
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bestesRaster } from '../js/layout.js?v=1';

test('Raster passt immer in den Platz (kein Scrollen)', () => {
  const plaetze = [
    [1100, 560], [740, 860], [1300, 700], [960, 600], [600, 900], [360, 500],
  ];
  for (const [b, h] of plaetze) {
    for (let n = 1; n <= 21; n++) {
      const r = bestesRaster(b, h, n, 12);
      assert.ok(r.spalten * r.zeilen >= n);
      assert.ok(r.spalten * r.groesse + 12 * (r.spalten - 1) <= b + 0.01, `${b}x${h}, n=${n}: zu breit`);
      assert.ok(r.zeilen * r.groesse + 12 * (r.zeilen - 1) <= h + 0.01, `${b}x${h}, n=${n}: zu hoch`);
    }
  }
});

test('iPad (ca. 1180×820 quer, 820×1180 hoch): auch 18 Karten bleiben groß genug', () => {
  // Platz für den Tisch nach Kopf-, Rückmelde- und Knopfleiste (grob geschätzt)
  const quer = bestesRaster(1140, 540, 18, 12);
  const hoch = bestesRaster(780, 900, 18, 12);
  assert.ok(quer.groesse >= 140, `quer: ${JSON.stringify(quer)}`);
  assert.ok(hoch.groesse >= 140, `hoch: ${JSON.stringify(hoch)}`);
});

test('Sonderfälle', () => {
  assert.equal(bestesRaster(500, 500, 0).groesse, 0);
  assert.equal(bestesRaster(0, 500, 5).groesse, 0);
  const r = bestesRaster(300, 300, 1, 12);
  assert.deepEqual([r.spalten, r.zeilen, r.groesse], [1, 1, 300]);
});
