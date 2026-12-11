// Fischtrio – Ablauf einer Partie (ohne DOM, mit node --test geprüft).
// Tisch, Nachlegen, Trio entfernen, Tipp, Ende. Nichts wird gespeichert.

import { stapel, mischen, istTrio, merkmalStatus, findeTrio, gibtEsTrio } from './trio.js?v=6';

/** k = Anzahl Merkmale, tisch = Karten, die normalerweise offen liegen. */
export const STUFEN = {
  1: { k: 2, tisch: 6 },
  2: { k: 3, tisch: 9 },
  3: { k: 4, tisch: 12 },
};

export class Partie {
  constructor(stufe, rnd = Math.random) {
    const s = STUFEN[stufe];
    if (!s) throw new RangeError('Stufe muss 1, 2 oder 3 sein');
    this.stufe = stufe;
    this.k = s.k;
    this.basis = s.tisch;
    this.rnd = rnd;
    this.gefunden = 0;   // Trios in dieser Partie (alle Runden)
    this.runde = 0;
    this.nachgelegt = 0; // wie oft 3 Extra-Karten kamen (für Simulation)
    this.neueRunde();
  }

  /** Frisch mischen und austeilen. In Stufe 1 nach jeder aufgegangenen Runde. */
  neueRunde() {
    this.runde += 1;
    this.stapel = mischen(stapel(this.k), this.rnd);
    this.tisch = this.stapel.splice(0, this.basis);
    this.tippTrio = null;
    this.sicherstellen();
  }

  /** Solange kein Trio liegt und der Stapel noch Karten hat: 3 Karten nachlegen. */
  sicherstellen() {
    while (!gibtEsTrio(this.tisch) && this.stapel.length > 0) {
      this.tisch.push(...this.stapel.splice(0, 3));
      this.nachgelegt += 1;
    }
  }

  /** Stapel leer und kein Trio mehr auf dem Tisch. */
  get vorbei() {
    return this.stapel.length === 0 && !gibtEsTrio(this.tisch);
  }

  /**
   * Drei Positionen prüfen. Gibt { trio, status } zurück; status = je Merkmal
   * 'gleich' | 'verschieden' | 'zweiGleich'. Bei einem Trio werden die Karten entfernt.
   */
  versuch(positionen) {
    const p = [...new Set(positionen)];
    if (p.length !== 3 || p.some((i) => !Number.isInteger(i) || i < 0 || i >= this.tisch.length)) {
      throw new RangeError('Genau drei verschiedene Karten vom Tisch wählen');
    }
    const [a, b, c] = p.map((i) => this.tisch[i]);
    const status = merkmalStatus(a, b, c);
    const trio = istTrio(a, b, c);
    if (trio) {
      this.entfernen(p);
      this.gefunden += 1;
    }
    return { trio, status, karten: [a, b, c] };
  }

  /**
   * Trio wegnehmen. Liegen danach weniger als `basis` Karten, rücken neue Karten
   * an die freien Plätze (das Bild bleibt ruhig). Sonst schließen sich die Lücken.
   */
  entfernen(positionen) {
    const frei = [...positionen].sort((x, y) => x - y);
    let anzahl = this.tisch.length - 3;
    const weg = new Set();
    for (const i of frei) {
      if (anzahl < this.basis && this.stapel.length > 0) {
        this.tisch[i] = this.stapel.shift();
        anzahl += 1;
      } else {
        weg.add(i);
      }
    }
    this.tisch = this.tisch.filter((_, i) => !weg.has(i));
    this.tippTrio = null;
    this.sicherstellen();
  }

  /** Tipp in Stufen: n = 1 oder 2 Positionen eines Trios, immer dasselbe Trio bis sich der Tisch ändert. */
  tipp(n = 1) {
    if (!this.tippTrio) this.tippTrio = findeTrio(this.tisch);
    if (!this.tippTrio) return [];
    return this.tippTrio.slice(0, Math.min(Math.max(n, 1), 2));
  }
}
