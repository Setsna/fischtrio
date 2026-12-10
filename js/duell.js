// Fischtrio – Duell im Tischmodus. Zwei Kinder gegenüber, jede Seite hat einen „Trio!“-Knopf.
// Regeln (Entscheidung Ingo 10.12.2026): wer drückt, hat 15 s für drei Karten; richtig = 1 Punkt;
// falsch oder Zeit vorbei = kein Minuspunkt, aber 3 s Pause für diese Seite. Am Ende gibt es einen Sieger.
import { t, onLangChange } from './i18n.js?v=4';
import { Partie } from './partie.js?v=4';
import { merkmalStatus, istTrio, MERKMALE, schluessel } from './trio.js?v=4';
import { karteElement } from './karte.js?v=4';
import { bestesRaster } from './layout.js?v=4';

export const ZEIT_WAEHLEN = 15000; // ms
export const ZEIT_PAUSE = 3000;    // ms
const PAUSE_ERGEBNIS = 1000;       // ms: Karten leuchten grün/rot, dann geht es weiter
const SEITEN = ['oben', 'unten'];
const anderer = (s) => (s === 'oben' ? 'unten' : 'oben');

/** Ende-Text für eine Seite (ohne DOM, getestet). */
export function endeSchluessel(punkte, seite) {
  const du = punkte[seite];
  const gegen = punkte[anderer(seite)];
  if (du > gegen) return 'duell.sieg';
  if (du < gegen) return 'duell.niederlage';
  return 'duell.unentschieden';
}

export class DuellModus {
  constructor(screen, { onBeenden, frage }) {
    this.screen = screen;
    this.onBeenden = onBeenden;
    this.frage = frage;
    this.tisch = screen.querySelector('.tisch');
    this.platz = screen.querySelector('.tisch-platz');
    this.endeEl = screen.querySelector('.duell-ende');
    this.leisten = Object.fromEntries(SEITEN.map((s) => [s, screen.querySelector(`.duell-leiste.${s}`)]));

    for (const s of SEITEN) {
      const l = this.leisten[s];
      l.querySelector('[data-action="trio"]').addEventListener('click', () => this.trioDruck(s));
      l.querySelector('[data-action="beenden"]').addEventListener('click', () => this.beenden());
    }
    this.tisch.addEventListener('click', (e) => {
      const el = e.target.closest('.karte');
      if (el) this.karteTippen(Number(el.dataset.pos));
    });
    this.endeEl.querySelectorAll('[data-action="nochmal"]').forEach((b) => b.addEventListener('click', () => this.start(this.stufe)));
    this.endeEl.querySelectorAll('[data-action="zumStart"]').forEach((b) => b.addEventListener('click', () => { this.stopp(); this.onBeenden(); }));
    new ResizeObserver(() => this.layout()).observe(this.platz);
    onLangChange(() => { if (this.partie) this.zeichnen(); });
  }

  start(stufe) {
    this.stopp();
    this.stufe = stufe;
    this.partie = new Partie(stufe);
    this.punkte = { oben: 0, unten: 0 };
    this.dran = null;
    this.pauseBis = { oben: 0, unten: 0 };
    this.auswahl = [];
    this.markiert = {};       // pos -> 'richtig' | 'falsch'
    this.beschaeftigt = false;
    this.meldung = { oben: 'duell.bereit', unten: 'duell.bereit' };
    this.chips = null;
    this.neue = new Set();
    this.endeEl.hidden = true;
    this.uhr = setInterval(() => this.pauseAnzeigen(), 250);
    this.zeichnen();
  }

  /** Alle Uhren anhalten (beim Verlassen oder Neustart). */
  stopp() {
    clearTimeout(this.zeitTimer);
    clearInterval(this.uhr);
  }

  get laeuft() { return Boolean(this.partie) && !this.partie.vorbei && this.endeEl.hidden; }

  // ---------- Bedienung ----------
  trioDruck(seite) {
    if (!this.laeuft || this.dran || this.beschaeftigt || Date.now() < this.pauseBis[seite]) return;
    this.dran = seite;
    this.auswahl = [];
    this.chips = null;
    this.meldung = { [seite]: 'duell.duWaehlst', [anderer(seite)]: 'duell.andererWaehlt' };
    clearTimeout(this.zeitTimer);
    this.zeitTimer = setTimeout(() => this.zeitVorbei(), ZEIT_WAEHLEN);
    this.zeichnen();
  }

  karteTippen(pos) {
    if (!this.laeuft || this.beschaeftigt) return;
    if (!this.dran) {
      this.meldung = { oben: 'duell.erstDruecken', unten: 'duell.erstDruecken' };
      this.zeichneLeisten();
      return;
    }
    const i = this.auswahl.indexOf(pos);
    if (i >= 0) this.auswahl.splice(i, 1); else this.auswahl.push(pos);
    if (this.auswahl.length === 3) this.pruefen();
    else this.zeichneTisch();
  }

  pruefen() {
    clearTimeout(this.zeitTimer);
    const s = this.dran;
    const p = this.partie;
    const pos = this.auswahl.slice();
    const karten = pos.map((i) => p.tisch[i]);
    const trio = istTrio(...karten);
    this.chips = merkmalStatus(...karten);
    pos.forEach((i) => { this.markiert[i] = trio ? 'richtig' : 'falsch'; });
    if (trio) {
      this.punkte[s] += 1;
      this.meldung = { [s]: 'duell.richtig', [anderer(s)]: 'duell.richtigAnderer' };
    } else {
      this.pauseBis[s] = Date.now() + ZEIT_PAUSE;
      this.meldung = { [s]: 'duell.falsch', [anderer(s)]: 'duell.falschAnderer' };
    }
    this.beschaeftigt = true;
    this.dran = null;
    this.zeichnen();
    setTimeout(() => {
      this.beschaeftigt = false;
      this.auswahl = [];
      this.markiert = {};
      if (trio) {
        const alte = new Set(p.tisch.map(schluessel));
        p.versuch(pos);
        this.neue = new Set(p.tisch.map((k, i) => (alte.has(schluessel(k)) ? -1 : i)).filter((i) => i >= 0));
      }
      this.zeichnen();
      if (p.vorbei) this.ende();
    }, PAUSE_ERGEBNIS);
  }

  zeitVorbei() {
    const s = this.dran;
    if (!s) return;
    this.pauseBis[s] = Date.now() + ZEIT_PAUSE;
    this.meldung = { [s]: 'duell.zeit', [anderer(s)]: 'duell.zeitAnderer' };
    this.dran = null;
    this.auswahl = [];
    this.chips = null;
    this.zeichnen();
  }

  async beenden() {
    const gespielt = this.punkte && this.punkte.oben + this.punkte.unten > 0;
    if (this.laeuft && gespielt && !(await this.frage('confirm.duellEnde'))) return;
    this.stopp();
    this.onBeenden();
  }

  ende() {
    clearTimeout(this.zeitTimer);
    for (const s of SEITEN) {
      const halb = this.endeEl.querySelector(`.duell-ende-halb.${s}`);
      halb.querySelector('.duell-ende-text').textContent = t(endeSchluessel(this.punkte, s), {
        du: this.punkte[s], gegen: this.punkte[anderer(s)],
      });
    }
    this.endeEl.hidden = false;
    this.zeichneLeisten();
  }

  // ---------- Zeichnen ----------
  zeichnen() {
    this.zeichneTisch();
    this.zeichneLeisten();
  }

  zeichneTisch() {
    const p = this.partie;
    this.tisch.replaceChildren(...p.tisch.map((karte, i) => {
      const el = karteElement(karte);
      el.dataset.pos = i;
      if (this.auswahl.includes(i)) el.classList.add('gewaehlt');
      if (this.markiert[i]) el.classList.add(this.markiert[i]);
      if (this.neue.has(i)) el.classList.add('neu');
      el.setAttribute('aria-pressed', this.auswahl.includes(i) ? 'true' : 'false');
      return el;
    }));
    this.neue = new Set();
    this.layout();
  }

  zeichneLeisten() {
    for (const s of SEITEN) {
      const l = this.leisten[s];
      l.classList.toggle('dran', this.dran === s);
      l.querySelector('.duell-punkte').textContent = t('duell.punkte', { du: this.punkte[s], gegen: this.punkte[anderer(s)] });
      l.querySelector('.duell-status').textContent = t(this.meldung[s]);
      const ul = l.querySelector('.duell-merkmale');
      ul.replaceChildren(...(this.chips || []).map((st, i) => {
        const li = document.createElement('li');
        li.className = st === 'zweiGleich' ? 'nein' : 'ok';
        li.textContent = `${t(`merkmal.${MERKMALE[i]}`)}: ${t(`status.${st}`)} ${st === 'zweiGleich' ? '✗' : '✓'}`;
        return li;
      }));
      const balken = l.querySelector('.zeitbalken');
      const laeuft = this.dran !== null;
      if (laeuft && balken.hidden) {
        balken.hidden = false;
        balken.style.setProperty('--zeit', `${ZEIT_WAEHLEN / 1000}s`);
        balken.classList.remove('laeuft');
        void balken.offsetWidth; // Animation neu starten
        balken.classList.add('laeuft');
      }
      if (!laeuft) { balken.hidden = true; balken.classList.remove('laeuft'); }
    }
    this.pauseAnzeigen();
  }

  /** Trio!-Knöpfe: gesperrt, solange jemand wählt oder die eigene Pause läuft (mit Countdown). */
  pauseAnzeigen() {
    if (!this.partie) return;
    const jetzt = Date.now();
    for (const s of SEITEN) {
      const knopf = this.leisten[s].querySelector('[data-action="trio"]');
      const rest = Math.ceil((this.pauseBis[s] - jetzt) / 1000);
      knopf.disabled = !this.laeuft || this.dran !== null || this.beschaeftigt || rest > 0;
      knopf.querySelector('span').textContent = rest > 0 ? t('duell.pause', { n: rest }) : t('duell.trio');
    }
  }

  layout() {
    if (!this.partie) return;
    const { width, height } = this.platz.getBoundingClientRect();
    const r = bestesRaster(width, height, this.partie.tisch.length, 12);
    this.tisch.style.setProperty('--spalten', r.spalten);
    this.tisch.style.setProperty('--karte', `${r.groesse}px`);
  }
}
