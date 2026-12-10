// Fischtrio – Start und Navigation. Kein Speichern: Zustand nur in Variablen, Neuladen = neue Partie.
import { initLang, applyStatic, toggleLang, onLangChange, t } from './i18n.js?v=5';
import { RuheModus } from './ruhe.js?v=5';
import { frage } from './dialog.js?v=5';
import { Einfuehrung } from './intro.js?v=5';
import { STUFEN } from './partie.js?v=5';
import { MERKMALE } from './trio.js?v=5';
import { DuellModus } from './duell.js?v=5';

initLang();
applyStatic();

const screens = {
  start: document.getElementById('screen-start'),
  vor: document.getElementById('screen-vor'),
  intro: document.getElementById('screen-intro'),
  spiel: document.getElementById('screen-spiel'),
  duell: document.getElementById('screen-duell'),
  info: document.getElementById('screen-info'),
};
const homeBtn = document.querySelector('[data-action="home"]');
const titel = document.getElementById('titel');
const ende = document.getElementById('ende');
let aktuell = 'start';
let stufe = 1;

// Vollbild nur im Duell. Browser erlauben es nur nach einem Antippen, darum beim Knopf „Duell“.
// Fehlt die Funktion (z. B. iPhone) oder lehnt der Browser ab, läuft das Duell normal weiter.
function vollbildAn() {
  const el = document.documentElement;
  const an = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!an || document.fullscreenElement || document.webkitFullscreenElement) return;
  try { const r = an.call(el); if (r && r.catch) r.catch(() => {}); } catch { /* egal */ }
}
function vollbildAus() {
  if (!(document.fullscreenElement || document.webkitFullscreenElement)) return;
  const aus = document.exitFullscreen || document.webkitExitFullscreen;
  try { const r = aus.call(document); if (r && r.catch) r.catch(() => {}); } catch { /* egal */ }
}

function zeige(name) {
  if (name !== 'duell') vollbildAus();
  aktuell = name;
  for (const [n, el] of Object.entries(screens)) el.hidden = n !== name;
  document.body.dataset.screen = name;
  homeBtn.hidden = name === 'start';
  setzeTitel();
}

function setzeTitel() {
  titel.textContent = aktuell === 'start' || aktuell === 'info' ? t('app.name') : t('spiel.titel', { stufe: t(`stufe.${stufe}`) });
  // Vor-Bildschirm: Stufe und ihre Merkmale
  screens.vor.querySelector('.vor-titel').textContent = t(`stufe.${stufe}`);
  screens.vor.querySelector('.vor-merkmale').replaceChildren(...MERKMALE.slice(0, STUFEN[stufe].k).map((m) => {
    const li = document.createElement('li');
    li.textContent = t(`merkmal.${m}`);
    return li;
  }));
}

const ruhe = new RuheModus(screens.spiel, {
  onEnde: (text) => {
    ende.querySelector('.ende-text').textContent = text;
    ende.hidden = false;
    ende.querySelector('[data-action="nochmal"]').focus();
  },
});

function starte(s) {
  stufe = s;
  ende.hidden = true;
  zeige('spiel');
  ruhe.start(stufe);
}

const intro = new Einfuehrung(screens.intro, { onFertig: () => starte(stufe) });

document.querySelectorAll('[data-stufe]').forEach((b) =>
  b.addEventListener('click', () => {
    stufe = Number(b.dataset.stufe);
    zeige('vor');
  }));
screens.vor.querySelector('[data-action="los"]').addEventListener('click', () => starte(stufe));

const duell = new DuellModus(screens.duell, { onBeenden: () => zeige('start'), frage });
screens.vor.querySelector('[data-action="duell"]').addEventListener('click', () => {
  vollbildAn();
  zeige('duell');
  duell.start(stufe);
});
screens.vor.querySelector('[data-action="ueben"]').addEventListener('click', () => {
  zeige('intro');
  intro.start(stufe);
});

document.querySelector('[data-action="lang"]').addEventListener('click', toggleLang);
document.querySelector('[data-action="info"]').addEventListener('click', () => {
  screens.info.querySelector('.info-scroll').scrollTop = 0;
  zeige('info');
});
onLangChange(setzeTitel);

homeBtn.addEventListener('click', async () => {
  if (aktuell === 'spiel' && ruhe.laeuft && ruhe.partie.gefunden > 0 && !(await frage('confirm.home'))) return;
  zeige('start');
});
screens.spiel.querySelector('[data-action="neu"]').addEventListener('click', async () => {
  if (ruhe.laeuft && ruhe.partie.gefunden > 0 && !(await frage('confirm.neu'))) return;
  starte(stufe);
});
screens.spiel.querySelector('[data-action="fertig"]').addEventListener('click', () => ruhe.fertig());
ende.querySelector('[data-action="nochmal"]').addEventListener('click', () => starte(stufe));
ende.querySelector('[data-action="zumStart"]').addEventListener('click', () => {
  ende.hidden = true;
  zeige('start');
});

// --- Gestensperre (Safari/iPadOS), übernommen aus dem Seepferdchen-Schach ---
for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(type, (e) => e.preventDefault(), { passive: false });
}
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
document.addEventListener('selectstart', (e) => e.preventDefault());
document.addEventListener('dragstart', (e) => e.preventDefault());
// Die Seite scrollt nie: Wischen wird überall abgefangen – außer mit einem Finger in Listen (.scroll-y)
document.addEventListener('touchmove', (e) => {
  if (e.touches.length === 1 && e.target.closest('.scroll-y')) return;
  e.preventDefault();
}, { passive: false });

zeige('start');
