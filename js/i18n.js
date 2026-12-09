// Alle Texte der App, Deutsch und Englisch (britisch).
// Vorlage: docs/TEXTE-DE-EN.md – Änderungen zuerst dort, dann hier.
// Sprache wird NICHT gespeichert. Start: Deutsch, optional ?lang=en.

const TEXTS = {
  de: {
    'app.name': 'Fischtrio',
    'app.tagline': 'Finde drei Karten, die ein Trio bilden!',
    'app.soon': 'Hier entsteht gerade das Spiel. Bald geht es los!',
    'btn.lang': 'English',
    'btn.lang.aria': 'Switch to English',
    'link.lernlagune': 'Zur Lernlagune',
    'tier.fisch.1': 'Fisch', 'tier.fisch.n': 'Fische',
    'tier.seestern.1': 'Seestern', 'tier.seestern.n': 'Seesterne',
    'tier.qualle.1': 'Qualle', 'tier.qualle.n': 'Quallen',
    'farbe.rot': 'rot', 'farbe.gelb': 'gelb', 'farbe.blau': 'blau',
    'hg.weiss': 'weißer Grund', 'hg.sand': 'Sandgrund', 'hg.tuerkis': 'türkisfarbener Grund',
  },
  en: {
    'app.name': 'Fischtrio',
    'app.tagline': 'Find three cards that make a trio!',
    'app.soon': 'The game is being built right now. Coming soon!',
    'btn.lang': 'Deutsch',
    'btn.lang.aria': 'Auf Deutsch umschalten',
    'link.lernlagune': 'To Lernlagune',
    'tier.fisch.1': 'fish', 'tier.fisch.n': 'fish',
    'tier.seestern.1': 'starfish', 'tier.seestern.n': 'starfish',
    'tier.qualle.1': 'jellyfish', 'tier.qualle.n': 'jellyfish',
    'farbe.rot': 'red', 'farbe.gelb': 'yellow', 'farbe.blau': 'blue',
    'hg.weiss': 'white background', 'hg.sand': 'sand background', 'hg.tuerkis': 'turquoise background',
  },
};

let lang = 'de';
const listeners = new Set();

export function initLang() {
  const p = new URLSearchParams(location.search).get('lang');
  if (p === 'en' || p === 'de') lang = p;
  document.documentElement.lang = lang;
}

export function getLang() { return lang; }

export function setLang(next) {
  if (next !== 'de' && next !== 'en') return;
  lang = next;
  document.documentElement.lang = lang;
  applyStatic();
  listeners.forEach((fn) => fn(lang));
}

export function toggleLang() { setLang(lang === 'de' ? 'en' : 'de'); }

export function onLangChange(fn) { listeners.add(fn); }

/** Text holen; {platzhalter} werden ersetzt. Fehlender Schlüssel → Schlüssel sichtbar (fällt im Test auf). */
export function t(key, params = {}) {
  let s = TEXTS[lang][key];
  if (s === undefined) {
    console.warn('[i18n] fehlt:', lang, key);
    s = key;
  }
  return s.replace(/\{(\w+)\}/g, (_, k) => (k in params ? params[k] : `{${k}}`));
}

// Grammatisches Geschlecht im Deutschen (für „roter Fisch“ / „rote Qualle“)
const DE_WEIBLICH = new Set(['qualle']);

/** Vorlesetext einer Karte, z. B. „2 rote Quallen, Sandgrund“ / „2 red jellyfish, sand background“.
 *  b = beschreibe(karte) aus karte.js */
export function karteLabel(b) {
  const n = b.anzahl;
  const tier = t(`tier.${b.tier}.${n === 1 ? '1' : 'n'}`);
  let farbe = t(`farbe.${b.farbe}`);
  if (lang === 'de') farbe += n > 1 || DE_WEIBLICH.has(b.tier) ? 'e' : 'er';
  const text = `${n} ${farbe} ${tier}`;
  return b.hintergrund ? `${text}, ${t(`hg.${b.hintergrund}`)}` : text;
}

/** Alle Elemente mit data-i18n / data-i18n-aria neu beschriften */
export function applyStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  document.title = t('app.name');
}

// Für Tests: alle Schlüssel beider Sprachen
export const _TEXTS = TEXTS;
