// Fischtrio – Aufgaben für die Einführung (ohne DOM, mit node --test geprüft).
//
// A „Schau genau hin“: drei Karten, das Kind sagt je Merkmal gleich / verschieden / zwei gleich.
// B „Ergänze das Trio“: zwei Karten + drei Karten zur Wahl, genau eine passt.
// C „Finde ein Trio“: kleiner Tisch mit mindestens einem Trio.

import { stapel, merkmalStatus, fehlendeKarte, mischen, gibtEsTrio, schluessel } from './trio.js?v=6';

const gleicheKarte = (a, b) => schluessel(a) === schluessel(b);

function zufallsPaar(k, rnd) {
  const s = mischen(stapel(k), rnd);
  return [s[0], s[1]];
}

/** Trio, bei dem (ab 2 Merkmalen) mindestens ein Merkmal gleich und eins verschieden ist. */
export function beispielTrio(k, rnd = Math.random) {
  for (;;) {
    const [a, b] = zufallsPaar(k, rnd);
    const c = fehlendeKarte(a, b);
    const st = merkmalStatus(a, b, c);
    if (k < 2 || (st.includes('gleich') && st.includes('verschieden'))) return mischen([a, b, c], rnd);
  }
}

/** Kein Trio, bei dem genau EIN Merkmal „zwei gleich, eins anders“ ist (klare Begründung). */
export function beispielKeinTrio(k, rnd = Math.random) {
  for (;;) {
    const karten = beispielTrio(k, rnd).map((x) => x.slice());
    const m = Math.floor(rnd() * k);
    const j = Math.floor(rnd() * 3);
    const andere = karten.filter((_, i) => i !== j);
    // Merkmal war „alle gleich“: irgendein anderer Wert → zwei gleich, eins anders.
    // Merkmal war „alle verschieden“: Wert einer der anderen Karten übernehmen → zwei gleich, eins anders.
    const kandidaten = [0, 1, 2].filter((v) => v !== karten[j][m]
      && (andere.every((x) => x[m] === karten[j][m]) || andere.some((x) => x[m] === v)));
    karten[j][m] = kandidaten[Math.floor(rnd() * kandidaten.length)];
    if (new Set(karten.map(schluessel)).size === 3) return karten; // keine doppelte Karte
  }
}

/** Zwei Karten, drei Antworten (eine richtig, zwei knapp daneben: genau ein Merkmal anders). */
export function ergaenzeAufgabe(k, rnd = Math.random) {
  const [a, b] = zufallsPaar(k, rnd);
  const richtig = fehlendeKarte(a, b);
  const falsche = [];
  let schutz = 0;
  while (falsche.length < 2 && schutz++ < 1000) {
    const x = richtig.slice();
    const m = Math.floor(rnd() * k);
    x[m] = (x[m] + 1 + Math.floor(rnd() * 2)) % 3;
    if ([a, b, richtig, ...falsche].some((y) => gleicheKarte(x, y))) continue;
    falsche.push(x);
  }
  const optionen = mischen([richtig, ...falsche], rnd);
  return { paar: [a, b], optionen, richtig: optionen.findIndex((x) => gleicheKarte(x, richtig)) };
}

/** n verschiedene Karten, unter denen mindestens ein Trio liegt. */
export function findeAufgabe(k, n = 6, rnd = Math.random) {
  for (;;) {
    const tisch = mischen(stapel(k), rnd).slice(0, n);
    if (gibtEsTrio(tisch)) return tisch;
  }
}

