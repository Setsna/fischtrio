// Fischtrio – eine Karte als DOM-Element zeichnen.
// Karte = [tier, farbe, anzahl, hintergrund] mit Werten 0–2 (bei k < 4 fehlen hintere Merkmale:
// Anzahl dann 1, Hintergrund dann weiß).

import { karteLabel } from './i18n.js?v=4';

export const TIERE = ['fisch', 'seestern', 'qualle'];
export const FARBEN = ['rot', 'gelb', 'blau'];
export const HINTERGRUENDE = ['weiss', 'sand', 'tuerkis'];

/** Werte einer Karte als Namen, fehlende Merkmale mit Standardwerten. */
export function beschreibe(karte) {
  return {
    tier: TIERE[karte[0]],
    farbe: FARBEN[karte[1]],
    anzahl: karte.length > 2 ? karte[2] + 1 : 1,
    hintergrund: karte.length > 3 ? HINTERGRUENDE[karte[3]] : null, // null = Stufe ohne Hintergrund-Merkmal (weiß)
  };
}

/** Karte als <button>. Die Bilder sind Dekoration, der Name steht im aria-label.
 *  bildpfad: Ordner der Bilder relativ zur Seite (Standard 'img/'). */
export function karteElement(karte, bildpfad = 'img/') {
  const b = beschreibe(karte);
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `karte hg-${b.hintergrund || 'weiss'} n${b.anzahl}`;
  el.dataset.karte = karte.join('-');
  el.setAttribute('aria-label', karteLabel(b));
  for (let i = 0; i < b.anzahl; i++) {
    const img = document.createElement('img');
    img.src = `${bildpfad}${b.tier}-${b.farbe}.png`;
    img.alt = '';
    img.draggable = false;
    img.className = `tier t${i + 1}`;
    el.append(img);
  }
  return el;
}
