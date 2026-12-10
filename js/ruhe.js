// Fischtrio – Ruhe-Modus: ohne Uhr, Begründung nach jedem Versuch, Tipp in zwei Stufen.
import { t, onLangChange } from './i18n.js?v=5';
import { Partie } from './partie.js?v=5';
import { merkmalStatus, istTrio, MERKMALE, schluessel } from './trio.js?v=5';
import { karteElement } from './karte.js?v=5';
import { bestesRaster } from './layout.js?v=5';

const PAUSE_TRIO = 900;    // ms: Trio leuchtet, dann wird nachgelegt
const PAUSE_FALSCH = 1100; // ms: falsche Auswahl wackelt, dann wird sie gelöst
const PAUSE_RUNDE = 1600;  // ms: Stufe 1 – Pause vor der neuen Runde

export class RuheModus {
  constructor(screen, { onEnde }) {
    this.screen = screen;
    this.onEnde = onEnde;
    this.tisch = screen.querySelector('.tisch');
    this.platz = screen.querySelector('.tisch-platz');
    this.rmText = screen.querySelector('.rm-text');
    this.rmListe = screen.querySelector('.rm-merkmale');
    this.trios = screen.querySelector('.zaehler-trios');
    this.stapel = screen.querySelector('.zaehler-stapel');
    this.fertigBtn = screen.querySelector('[data-action="fertig"]');

    this.tisch.addEventListener('click', (e) => {
      const el = e.target.closest('.karte');
      if (el) this.tippen(Number(el.dataset.pos));
    });
    screen.querySelector('[data-action="tipp"]').addEventListener('click', () => this.tipp());
    new ResizeObserver(() => this.layout()).observe(this.platz);
    onLangChange(() => { if (this.partie) this.zeichnen(); });
  }

  start(stufe) {
    this.partie = new Partie(stufe);
    this.auswahl = [];
    this.tippStufe = 0;
    this.gesperrt = false;
    this.fertigBtn.hidden = stufe !== 1; // Stufe 1 läuft in Runden, bis das Kind „Fertig“ drückt
    this.rueckmeldung = { art: 'start' };
    this.neuePositionen = new Set();
    this.zeichnen();
  }

  get laeuft() { return Boolean(this.partie) && !this.partie.vorbei; }

  // ---------- Zeichnen ----------
  zeichnen() {
    const p = this.partie;
    const tippPos = this.tippStufe ? p.tipp(this.tippStufe) : [];
    this.tisch.replaceChildren(...p.tisch.map((karte, i) => {
      const el = karteElement(karte);
      el.dataset.pos = i;
      if (this.auswahl.includes(i)) el.classList.add('gewaehlt');
      if (tippPos.includes(i)) el.classList.add('tipp');
      if (this.neuePositionen.has(i)) el.classList.add('neu');
      el.setAttribute('aria-pressed', this.auswahl.includes(i) ? 'true' : 'false');
      return el;
    }));
    this.neuePositionen = new Set();
    this.layout();
    this.trios.textContent = t('zaehler', { n: p.gefunden });
    this.stapel.textContent = p.stufe === 1 ? t('runde', { n: p.runde }) : t('stapel', { n: p.stapel.length });
    this.zeigeRueckmeldung();
  }

  layout() {
    if (!this.partie) return;
    const gap = 12;
    const { width, height } = this.platz.getBoundingClientRect();
    const r = bestesRaster(width, height, this.partie.tisch.length, gap);
    this.tisch.style.setProperty('--spalten', r.spalten);
    this.tisch.style.setProperty('--karte', `${r.groesse}px`);
  }

  zeigeRueckmeldung() {
    const r = this.rueckmeldung;
    const k = this.partie.k;
    const merkmale = MERKMALE.slice(0, k);
    let text = '';
    let chips = merkmale.map((m) => ({ text: t(`merkmal.${m}`), klasse: '' }));
    if (r.art === 'start') text = t('fb.start');
    if (r.art === 'tipp') text = t(`fb.tipp${r.stufe}`);
    if (r.art === 'runde') text = t('fb.neueRunde', { n: r.runde });
    if (r.art === 'versuch') {
      text = r.trio ? t('fb.trio') : t('fb.keinTrio');
      chips = merkmale.map((m, i) => ({
        text: `${t(`merkmal.${m}`)}: ${t(`status.${r.status[i]}`)}`,
        zeichen: r.status[i] === 'zweiGleich' ? '✗' : '✓',
        klasse: r.status[i] === 'zweiGleich' ? 'nein' : 'ok',
      }));
    }
    if (r.nachgelegt) text += ` ${t('fb.nachgelegt')}`;
    this.rmText.textContent = text;
    this.rmListe.replaceChildren(...chips.map((c) => {
      const li = document.createElement('li');
      li.textContent = c.text;
      if (c.klasse) li.className = c.klasse;
      if (c.zeichen) {
        const z = document.createElement('span');
        z.className = 'zeichen';
        z.textContent = c.zeichen;
        z.setAttribute('aria-hidden', 'true');
        li.append(z);
      }
      return li;
    }));
  }

  // ---------- Spielen ----------
  tippen(pos) {
    if (this.gesperrt || !this.laeuft) return;
    this.tisch.querySelectorAll('.war-falsch').forEach((el) => el.classList.remove('war-falsch'));
    const i = this.auswahl.indexOf(pos);
    if (i >= 0) this.auswahl.splice(i, 1);
    else this.auswahl.push(pos);
    if (this.auswahl.length < 3) {
      this.markiereAuswahl();
      return;
    }
    this.pruefen();
  }

  markiereAuswahl() {
    this.tisch.querySelectorAll('.karte').forEach((el) => {
      const an = this.auswahl.includes(Number(el.dataset.pos));
      el.classList.toggle('gewaehlt', an);
      el.setAttribute('aria-pressed', an ? 'true' : 'false');
    });
  }

  pruefen() {
    const p = this.partie;
    const pos = this.auswahl.slice();
    const karten = pos.map((i) => p.tisch[i]);
    const status = merkmalStatus(...karten);
    const trio = istTrio(...karten);
    this.rueckmeldung = { art: 'versuch', trio, status };
    this.markiereAuswahl();
    this.zeigeRueckmeldung();
    this.gesperrt = true;
    const els = pos.map((i) => this.tisch.querySelector(`[data-pos="${i}"]`));
    els.forEach((el) => el.classList.add(trio ? 'richtig' : 'falsch'));

    setTimeout(() => {
      this.auswahl = [];
      this.gesperrt = false;
      if (!trio) {
        els.forEach((el) => { el.classList.remove('falsch', 'gewaehlt'); el.classList.add('war-falsch'); });
        this.markiereAuswahl();
        return;
      }
      const vorher = p.nachgelegt;
      const alteKarten = new Set(p.tisch.map(schluessel));
      p.versuch(pos);
      this.tippStufe = 0;
      // neue Karten kurz einblenden
      p.tisch.forEach((k, i) => { if (!alteKarten.has(schluessel(k))) this.neuePositionen.add(i); });
      this.rueckmeldung.nachgelegt = p.nachgelegt > vorher;
      this.zeichnen();
      if (p.vorbei) this.partieVorbei();
    }, trio ? PAUSE_TRIO : PAUSE_FALSCH);
  }

  partieVorbei() {
    const p = this.partie;
    if (p.stufe === 1) {
      this.gesperrt = true;
      setTimeout(() => {
        p.neueRunde();
        this.gesperrt = false;
        this.rueckmeldung = { art: 'runde', runde: p.runde };
        this.neuePositionen = new Set(p.tisch.map((_, i) => i));
        this.zeichnen();
      }, PAUSE_RUNDE);
      return;
    }
    this.onEnde(t(p.tisch.length === 0 ? 'ende.alle' : 'ende.text', { n: p.gefunden }));
  }

  /** Stufe 1: Kind beendet selbst. */
  fertig() {
    const n = this.partie.gefunden;
    this.onEnde(n === 0 ? t('ende.fertig0') : n === 1 ? t('ende.fertig1') : t('ende.fertig', { n }));
  }

  tipp() {
    if (this.gesperrt || !this.laeuft) return;
    this.tippStufe = Math.min(this.tippStufe + 1, 2);
    this.auswahl = [];
    this.rueckmeldung = { art: 'tipp', stufe: this.tippStufe };
    this.zeichnen();
  }
}

