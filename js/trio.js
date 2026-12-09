// Fischtrio – reine Logik (ohne DOM, mit node --test geprüft).
//
// Eine Karte ist ein Array mit k Werten 0, 1 oder 2 – ein Wert pro Merkmal.
// Reihenfolge der Merkmale: [Tierart, Farbe, Anzahl, Hintergrund].
// Trio: bei jedem Merkmal sind die drei Werte alle gleich oder alle verschieden.
// Rechentrick: Das gilt genau dann, wenn die Summe der drei Werte durch 3 teilbar ist
// (0+0+0, 1+1+1, 2+2+2, 0+1+2). Zwei gleich, eins anders ergibt nie ein Vielfaches von 3.

export const MERKMALE = ['tier', 'farbe', 'anzahl', 'hintergrund'];

/** Alle 3^k Karten, jede genau einmal. */
export function stapel(k) {
  if (!Number.isInteger(k) || k < 1 || k > MERKMALE.length) throw new RangeError('k muss 1 bis 4 sein');
  const karten = [];
  for (let n = 0; n < 3 ** k; n++) {
    const karte = [];
    let rest = n;
    for (let i = 0; i < k; i++) {
      karte.push(rest % 3);
      rest = Math.floor(rest / 3);
    }
    karten.push(karte);
  }
  return karten;
}

/** Eindeutiger Schlüssel einer Karte, z. B. "0-2-1". */
export const schluessel = (karte) => karte.join('-');

/** Pro Merkmal: 'gleich', 'verschieden' oder 'zweiGleich' (= kein Trio). */
export function merkmalStatus(a, b, c) {
  return a.map((x, i) => {
    const y = b[i];
    const z = c[i];
    if (x === y && y === z) return 'gleich';
    if (x !== y && y !== z && x !== z) return 'verschieden';
    return 'zweiGleich';
  });
}

export function istTrio(a, b, c) {
  return merkmalStatus(a, b, c).every((s) => s !== 'zweiGleich');
}

/** Die eine Karte, die zwei Karten zum Trio ergänzt. */
export function fehlendeKarte(a, b) {
  return a.map((x, i) => (6 - x - b[i]) % 3);
}

/** Erstes Trio auf dem Tisch als Positionen [i, j, l] (i < j < l) oder null. */
export function findeTrio(tisch) {
  const pos = new Map(tisch.map((k, i) => [schluessel(k), i]));
  for (let i = 0; i < tisch.length; i++) {
    for (let j = i + 1; j < tisch.length; j++) {
      const l = pos.get(schluessel(fehlendeKarte(tisch[i], tisch[j])));
      if (l !== undefined && l > j) return [i, j, l];
    }
  }
  return null;
}

export const gibtEsTrio = (tisch) => findeTrio(tisch) !== null;

/** Alle Trios auf dem Tisch als Positions-Tripel. */
export function alleTrios(tisch) {
  const pos = new Map(tisch.map((k, i) => [schluessel(k), i]));
  const trios = [];
  for (let i = 0; i < tisch.length; i++) {
    for (let j = i + 1; j < tisch.length; j++) {
      const l = pos.get(schluessel(fehlendeKarte(tisch[i], tisch[j])));
      if (l !== undefined && l > j) trios.push([i, j, l]);
    }
  }
  return trios;
}

/** Mischen (Fisher-Yates). rnd = Zufallsfunktion wie Math.random. */
export function mischen(arr, rnd = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Fester Zufall für Tests und Simulation (mulberry32). */
export function zufall(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
