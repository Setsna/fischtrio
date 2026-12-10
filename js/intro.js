// Fischtrio – geführte Einführung: A „Schau genau hin“, B „Ergänze das Trio“, C „Finde ein Trio“.
import { t, onLangChange } from './i18n.js?v=5';
import { STUFEN } from './partie.js?v=5';
import { merkmalStatus, istTrio, MERKMALE } from './trio.js?v=5';
import { karteElement } from './karte.js?v=5';
import { bestesRaster } from './layout.js?v=5';
import { beispielTrio, beispielKeinTrio, ergaenzeAufgabe, findeAufgabe } from './einfuehrung.js?v=5';

const STATUS = ['gleich', 'verschieden', 'zweiGleich'];

export class Einfuehrung {
  constructor(screen, { onFertig }) {
    this.screen = screen;
    this.onFertig = onFertig;
    this.q = (sel) => screen.querySelector(sel);
    this.buehne = this.q('.intro-buehne');
    this.weiterBtn = this.q('[data-action="weiter"]');
    this.weiterBtn.addEventListener('click', () => this.weiter());
    new ResizeObserver(() => this.groesse()).observe(this.buehne);
    onLangChange(() => { if (this.aufgabe) this.zeichnen(); });
  }

  start(stufe) {
    const k = STUFEN[stufe].k;
    this.k = k;
    this.liste = [
      { schritt: 1, art: 'a', karten: beispielTrio(k) },
      { schritt: 1, art: 'a', karten: beispielKeinTrio(k) },
      ...[0, 1, 2].map(() => ({ schritt: 2, art: 'b', ...ergaenzeAufgabe(k) })),
      ...[0, 1].map(() => ({ schritt: 3, art: 'c', tisch: findeAufgabe(k, 6) })),
    ];
    this.nr = 0;
    this.neueAufgabe();
  }

  neueAufgabe() {
    this.aufgabe = this.liste[this.nr];
    // Zustand der Aufgabe
    this.merkmal = 0;          // A: welches Merkmal wird gerade gefragt
    this.antworten = [];       // A: schon richtig beantwortete Merkmale
    this.falscheAntwort = null;
    this.trioGefragt = false;
    this.geloest = false;
    this.rm = '';
    this.chips = null;         // Begründung als Chips
    this.auswahl = [];         // C
    this.falsch = [];          // B/C: zuletzt falsch gewählte Karten
    this.zeichnen();
  }

  weiter() {
    if (this.nr === this.liste.length - 1) { this.onFertig(); return; }
    this.nr += 1;
    this.neueAufgabe();
  }

  // ---------- Zeichnen ----------
  zeichnen() {
    const a = this.aufgabe;
    const imSchritt = this.liste.filter((x) => x.schritt === a.schritt);
    const index = imSchritt.indexOf(a) + 1;
    this.q('.intro-schritt').textContent = t('intro.schritt', { n: a.schritt });
    this.q('.intro-titel').textContent = t(`intro.${a.art}.titel`);
    this.q('.intro-aufgabe').textContent = t('intro.aufgabe', { n: index, m: imSchritt.length });

    if (a.art === 'a') this.zeichneA();
    if (a.art === 'b') this.zeichneB();
    if (a.art === 'c') this.zeichneC();

    this.q('.intro-rm').textContent = this.rm;
    this.zeichneChips();
    const letzte = this.nr === this.liste.length - 1;
    this.weiterBtn.hidden = !this.geloest;
    this.weiterBtn.querySelector('span').textContent = letzte ? t('btn.los') : t('btn.weiter');
    this.groesse();
  }

  zeichneChips() {
    const ul = this.q('.intro-merkmale');
    if (!this.chips) { ul.replaceChildren(); return; }
    ul.replaceChildren(...this.chips.map((st, i) => {
      const li = document.createElement('li');
      if (st === null) { li.textContent = t(`merkmal.${MERKMALE[i]}`); return li; }
      li.textContent = `${t(`merkmal.${MERKMALE[i]}`)}: ${t(`status.${st}`)}`;
      li.className = st === 'zweiGleich' ? 'nein' : 'ok';
      const z = document.createElement('span');
      z.className = 'zeichen';
      z.setAttribute('aria-hidden', 'true');
      z.textContent = st === 'zweiGleich' ? '✗' : '✓';
      li.append(z);
      return li;
    }));
  }

  reihe(karten, { klick, klassen } = {}) {
    const div = document.createElement('div');
    div.className = 'intro-reihe';
    karten.forEach((k, i) => {
      if (k === '+' || k === '=') {
        const s = document.createElement('span');
        s.className = 'intro-zeichen';
        s.textContent = k;
        s.setAttribute('aria-hidden', 'true');
        div.append(s);
        return;
      }
      if (k === '?') {
        const f = document.createElement('div');
        f.className = 'karte fragezeichen';
        f.textContent = '?';
        f.setAttribute('aria-hidden', 'true');
        div.append(f);
        return;
      }
      const el = karteElement(k);
      if (klassen?.[i]) el.classList.add(...klassen[i].split(' '));
      if (klick) el.addEventListener('click', () => klick(i));
      else el.tabIndex = -1;
      div.append(el);
    });
    return div;
  }

  // A: Merkmal für Merkmal einordnen, dann „Trio?“
  zeichneA() {
    const a = this.aufgabe;
    this.buehne.replaceChildren(this.reihe(a.karten));
    const status = merkmalStatus(...a.karten);
    this.chips = MERKMALE.slice(0, this.k).map((_, i) => (i < this.antworten.length ? status[i] : null));
    const antw = this.q('.intro-antworten');
    if (this.merkmal < this.k) {
      this.q('.intro-frage').textContent = t(`intro.a.frage.${MERKMALE[this.merkmal]}`);
      antw.replaceChildren(...STATUS.map((st) => this.antwortKnopf(t(`status.${st}`), st, () => this.antwortA(st))));
    } else {
      this.q('.intro-frage').textContent = t('intro.a.trioFrage');
      antw.replaceChildren(
        this.antwortKnopf(t('confirm.yes'), 'ja', () => this.trioA(true)),
        this.antwortKnopf(t('confirm.no'), 'nein', () => this.trioA(false)),
      );
    }
  }

  antwortKnopf(text, wert, fn) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn';
    b.textContent = text;
    if (this.falscheAntwort === wert) b.classList.add('falsch');
    if (this.geloest && this.loesung === wert) b.classList.add('richtig');
    b.disabled = this.geloest;
    b.addEventListener('click', fn);
    return b;
  }

  antwortA(st) {
    const richtig = merkmalStatus(...this.aufgabe.karten)[this.merkmal];
    if (st !== richtig) { this.falscheAntwort = st; this.rm = t('intro.a.nochmal'); this.zeichnen(); return; }
    this.antworten.push(st);
    this.merkmal += 1;
    this.falscheAntwort = null;
    this.rm = t('intro.a.richtig');
    this.zeichnen();
  }

  trioA(ja) {
    const trio = istTrio(...this.aufgabe.karten);
    const wert = ja ? 'ja' : 'nein';
    if (ja !== trio) { this.falscheAntwort = wert; this.rm = t('intro.a.nochmal'); this.zeichnen(); return; }
    this.falscheAntwort = null;
    this.geloest = true;
    this.loesung = wert;
    // Kein Trio: genau ein Merkmal ist „zwei gleich, eins anders“ (beispielKeinTrio) – das wird genannt.
    const m = merkmalStatus(...this.aufgabe.karten).indexOf('zweiGleich');
    this.rm = trio ? t('intro.a.trioJa') : t('intro.a.trioNein', { bei: t(`intro.a.bei.${MERKMALE[m]}`) });
    this.zeichnen();
  }

  // B: zwei Karten + ?, darunter drei Karten zur Wahl
  zeichneB() {
    const a = this.aufgabe;
    const oben = this.reihe([a.paar[0], '+', a.paar[1], '=', this.geloest ? a.optionen[a.richtig] : '?']);
    const klassen = a.optionen.map((_, i) => {
      if (this.geloest && i === a.richtig) return 'gewaehlt richtig';
      if (this.falsch.includes(i)) return 'war-falsch';
      return '';
    });
    const unten = this.reihe(a.optionen, { klick: (i) => this.waehleB(i), klassen });
    unten.classList.add('intro-optionen');
    this.buehne.replaceChildren(oben, unten);
    this.q('.intro-frage').textContent = this.geloest ? '' : t('intro.b.aufgabe');
    this.q('.intro-antworten').replaceChildren();
  }

  waehleB(i) {
    if (this.geloest) return;
    const a = this.aufgabe;
    this.chips = merkmalStatus(a.paar[0], a.paar[1], a.optionen[i]);
    if (i === a.richtig) {
      this.geloest = true;
      this.falsch = [];
      this.rm = t('intro.b.richtig');
    } else {
      this.falsch = [i];
      this.rm = t('intro.b.falsch');
    }
    this.zeichnen();
  }

  // C: freie Suche auf 6 Karten
  zeichneC() {
    const a = this.aufgabe;
    const klassen = a.tisch.map((_, i) => {
      if (this.auswahl.includes(i)) return this.geloest ? 'gewaehlt richtig' : 'gewaehlt';
      if (this.falsch.includes(i)) return 'war-falsch';
      return '';
    });
    const r = this.reihe(a.tisch, { klick: (i) => this.waehleC(i), klassen });
    r.classList.add('intro-tisch');
    this.buehne.replaceChildren(r);
    this.q('.intro-frage').textContent = this.geloest ? '' : t('intro.c.aufgabe');
    this.q('.intro-antworten').replaceChildren();
  }

  waehleC(i) {
    if (this.geloest) return;
    this.falsch = [];
    const j = this.auswahl.indexOf(i);
    if (j >= 0) this.auswahl.splice(j, 1); else this.auswahl.push(i);
    if (this.auswahl.length === 3) {
      const karten = this.auswahl.map((x) => this.aufgabe.tisch[x]);
      this.chips = merkmalStatus(...karten);
      if (istTrio(...karten)) {
        this.geloest = true;
        this.rm = this.nr === this.liste.length - 1 ? `${t('fb.trio')} ${t('intro.fertig')}` : t('fb.trio');
      } else {
        this.falsch = this.auswahl;
        this.auswahl = [];
        this.rm = t('fb.keinTrio');
      }
    }
    this.zeichnen();
  }

  // ---------- Größe ----------
  groesse() {
    const { width, height } = this.buehne.getBoundingClientRect();
    if (!width || !this.aufgabe) return;
    const gap = 12;
    let g;
    if (this.aufgabe.art === 'a') g = Math.min((width - 2 * gap) / 3, height - 20, 230);
    if (this.aufgabe.art === 'b') g = Math.min((width - 4 * gap - 80) / 5, (height - 40 - 20) / 2, 190);
    if (this.aufgabe.art === 'c') {
      const r = bestesRaster(width, height - 20, 6, gap);
      g = Math.min(r.groesse, 210);
      const tisch = this.buehne.querySelector('.intro-tisch');
      if (tisch) {
        tisch.style.display = 'grid';
        tisch.style.gridTemplateColumns = `repeat(${r.spalten}, var(--karte))`;
      }
    }
    this.buehne.style.setProperty('--karte', `${Math.max(60, Math.floor(g))}px`);
  }
}
