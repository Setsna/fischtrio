// Fischtrio – Start und Navigation. Kein Speichern: Zustand nur in Variablen, Neuladen = neue Partie.
import { initLang, applyStatic, toggleLang, onLangChange, t } from './i18n.js?v=1';
import { RuheModus } from './ruhe.js?v=1';
import { frage } from './dialog.js?v=1';

initLang();
applyStatic();

const screens = {
  start: document.getElementById('screen-start'),
  spiel: document.getElementById('screen-spiel'),
};
const homeBtn = document.querySelector('[data-action="home"]');
const titel = document.getElementById('titel');
const ende = document.getElementById('ende');
let aktuell = 'start';
let stufe = 1;

function zeige(name) {
  aktuell = name;
  for (const [n, el] of Object.entries(screens)) el.hidden = n !== name;
  document.body.dataset.screen = name;
  homeBtn.hidden = name === 'start';
  setzeTitel();
}

function setzeTitel() {
  titel.textContent = aktuell === 'spiel' ? t('spiel.titel', { stufe: t(`stufe.${stufe}`) }) : t('app.name');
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

document.querySelectorAll('[data-stufe]').forEach((b) =>
  b.addEventListener('click', () => starte(Number(b.dataset.stufe))));

document.querySelector('[data-action="lang"]').addEventListener('click', toggleLang);
onLangChange(setzeTitel);

homeBtn.addEventListener('click', async () => {
  if (ruhe.laeuft && ruhe.partie.gefunden > 0 && !(await frage('confirm.home'))) return;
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
