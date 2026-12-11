// Alle Texte der App, Deutsch und Englisch (britisch).
// Vorlage: docs/TEXTE-DE-EN.md – Änderungen zuerst dort, dann hier.
// Sprache wird NICHT gespeichert. Start: Deutsch, optional ?lang=en.

const TEXTS = {
  de: {
    'app.name': 'Fischtrio',
    'app.tagline': 'Finde drei Karten, die ein Trio bilden!',
    'start.waehle': 'Wähle eine Stufe:',
    'stufe.1': 'Stufe 1', 'stufe.1.sub': 'Tier und Farbe',
    'stufe.2': 'Stufe 2', 'stufe.2.sub': 'Tier, Farbe und Anzahl',
    'stufe.3': 'Stufe 3', 'stufe.3.sub': 'Für Profis: dazu der Hintergrund',
    'spiel.titel': 'Fischtrio · {stufe}',
    'btn.home': 'Start',
    'btn.tipp': 'Tipp',
    'btn.neu': 'Neues Spiel',
    'btn.nochmal': 'Nochmal spielen',
    'btn.zumStart': 'Zum Start',
    'btn.fertig': 'Fertig',
    'confirm.neu': 'Neues Spiel starten? Das jetzige Spiel ist dann weg.',
    'confirm.home': 'Zurück zum Start? Das jetzige Spiel ist dann weg.',
    'confirm.yes': 'Ja',
    'confirm.no': 'Nein',
    'zaehler': 'Trios: {n}',
    'stapel': 'Stapel: {n}',
    'runde': 'Runde {n}',
    'tisch.label': 'Karten auf dem Tisch',
    'merkmal.tier': 'Tier', 'merkmal.farbe': 'Farbe', 'merkmal.anzahl': 'Anzahl', 'merkmal.hintergrund': 'Hintergrund',
    'status.gleich': 'alle gleich', 'status.verschieden': 'alle verschieden', 'status.zweiGleich': 'zwei gleich, eins anders',
    'fb.start': 'Tippe drei Karten an. Sie sind ein Trio, wenn bei jedem Merkmal alles gleich oder alles verschieden ist.',
    'fb.trio': 'Trio! Super gemacht!',
    'fb.keinTrio': 'Kein Trio. Schau genau hin:',
    'fb.nachgelegt': 'Kein Trio auf dem Tisch – 3 Karten kommen dazu.',
    'fb.tipp1': 'Tipp: Diese Karte gehört zu einem Trio.',
    'fb.tipp2': 'Tipp: Diese zwei Karten gehören zu einem Trio. Welche Karte fehlt?',
    'fb.neueRunde': 'Alle Karten geschafft! Runde {n} beginnt.',
    'ende.titel': 'Geschafft!',
    'ende.text': 'Du hast {n} Trios gefunden. Der Stapel ist leer und auf dem Tisch liegt kein Trio mehr.',
    'ende.alle': 'Du hast {n} Trios gefunden – alle Karten sind weg!',
    'ende.fertig': 'Du hast {n} Trios gefunden. Super!',
    'ende.fertig1': 'Du hast 1 Trio gefunden. Super!',
    'ende.fertig0': 'Diesmal kein Trio – probier es gleich nochmal!',
    'vor.merkmale': 'Darauf achtest du:',
    'vor.regel': 'Drei Karten sind ein Trio, wenn bei jedem Merkmal alles gleich oder alles verschieden ist.',
    'btn.ueben': 'So geht’s – üben',
    'btn.los': 'Los geht’s!',
    'btn.weiter': 'Weiter',
    'intro.schritt': 'Schritt {n} von 3',
    'intro.aufgabe': 'Aufgabe {n} von {m}',
    'intro.a.titel': 'Schau genau hin',
    'intro.a.frage.tier': 'Sind die Tiere auf den drei Karten gleich oder verschieden?',
    'intro.a.frage.farbe': 'Sind die Farben auf den drei Karten gleich oder verschieden?',
    'intro.a.frage.anzahl': 'Ist die Anzahl auf den drei Karten gleich oder verschieden?',
    'intro.a.frage.hintergrund': 'Ist der Hintergrund bei den drei Karten gleich oder verschieden?',
    'intro.a.bei.tier': 'Bei den Tieren', 'intro.a.bei.farbe': 'Bei der Farbe',
    'intro.a.bei.anzahl': 'Bei der Anzahl', 'intro.a.bei.hintergrund': 'Beim Hintergrund',
    'intro.a.trioFrage': 'Ist das ein Trio?',
    'intro.a.richtig': 'Richtig!',
    'intro.a.nochmal': 'Nicht ganz. Schau nochmal genau hin.',
    'intro.a.trioJa': 'Richtig, das ist ein Trio! Bei jedem Merkmal ist alles gleich oder alles verschieden.',
    'intro.a.trioNein': 'Richtig, das ist kein Trio! {bei} sind zwei gleich und eins anders.',
    'intro.b.titel': 'Ergänze das Trio',
    'intro.b.aufgabe': 'Welche Karte macht aus den zwei Karten ein Trio?',
    'intro.b.richtig': 'Richtig! Diese Karte macht das Trio komplett.',
    'intro.b.falsch': 'Diese Karte passt nicht. Schau auf das Merkmal mit ✗.',
    'intro.c.titel': 'Finde ein Trio',
    'intro.c.aufgabe': 'Finde selbst ein Trio unter diesen Karten.',
    'intro.fertig': 'Jetzt kannst du richtig spielen.',
    'btn.duell': 'Duell zu zweit',
    'duell.trio': 'Trio!',
    'duell.beenden': 'Beenden',
    'duell.punkte': 'Du: {du} · Gegenüber: {gegen}',
    'duell.bereit': 'Siehst du ein Trio? Drück schnell!',
    'duell.duWaehlst': 'Du bist dran: Tippe drei Karten!',
    'duell.andererWaehlt': 'Dein Gegenüber wählt gerade …',
    'duell.erstDruecken': 'Erst auf „Trio!“ drücken, dann Karten wählen.',
    'duell.richtig': 'Trio! Ein Punkt für dich!',
    'duell.richtigAnderer': 'Dein Gegenüber hat ein Trio gefunden.',
    'duell.falsch': 'Kein Trio – kurze Pause für dich.',
    'duell.falschAnderer': 'Kein Trio beim Gegenüber.',
    'duell.zeit': 'Zeit vorbei – kurze Pause für dich.',
    'duell.zeitAnderer': 'Beim Gegenüber ist die Zeit vorbei.',
    'duell.pause': 'Pause {n}',
    'duell.sieg': 'Du hast gewonnen! {du} : {gegen}',
    'duell.niederlage': 'Diesmal hat dein Gegenüber gewonnen. {du} : {gegen} – nächstes Mal!',
    'duell.unentschieden': 'Unentschieden! {du} : {gegen}',
    'confirm.duellEnde': 'Duell beenden? Die Punkte sind dann weg.',
    'start.info': 'Für Eltern & Lehrkräfte',
    'info.title': 'Für Eltern & Lehrkräfte',
    'info.whatTitle': 'Was ist das?',
    'info.what': 'Fischtrio ist ein kostenloses Logikspiel für Kinder der Klassen 2 bis 4. Auf dem Tisch liegen Karten mit Meerestieren. Gesucht sind drei Karten, die ein Trio bilden: Bei jedem Merkmal (Tier, Farbe, Anzahl, Hintergrund) sind die drei Karten alle gleich oder alle verschieden. Es gibt drei Stufen, eine geführte Einführung und ein Duell für zwei Kinder an einem iPad. Die App läuft im Browser und braucht keine Anmeldung.',
    'info.learnTitle': 'Was lernen die Kinder?',
    'info.learn': 'Genau hinsehen, Merkmale trennen und vergleichen, eine Regel auf jedes Merkmal anwenden und begründen. Nach jedem Versuch zeigt das Spiel für jedes Merkmal, ob es passt. Bezug zum Lehrplan Mathematik Thüringen (Grundschule): Leitidee „Muster, Strukturen und funktionaler Zusammenhang“ und die Kompetenz „Mathematisch argumentieren“.',
    'info.tipsTitle': 'Tipps für den Unterricht',
    'info.tips': 'Die Einführung („So geht’s – üben“) beim ersten Mal gemeinsam machen. „Alle verschieden“ ist für viele Kinder das Schwierige. Hilfreich ist die Merkregel: „Sind bei einem Merkmal genau zwei gleich, ist es kein Trio.“ Stufe 2 passt für die meisten Kinder der Klasse 3, Stufe 3 ist für Profis. Das Duell ist ein echtes Wettspiel mit Sieger.',
    'info.homeTitle': 'Ohne Adressleiste spielen (iPad)',
    'info.home': 'In Safari auf „Teilen“ tippen, dann „Zum Home-Bildschirm“. Fischtrio liegt danach als App-Symbol auf dem iPad und startet ohne Adressleiste. Das macht man einmal pro iPad. Auch so merkt sich die App nichts.',
    'info.privacyTitle': 'Datenschutz in Kürze',
    'info.privacy': 'Die App merkt sich nichts: keine Namen, keinen Spielstand, keine Cookies. Wer die Seite neu lädt, fängt von vorne an. Es werden keine anderen Dienste geladen; die Seite liegt bei GitHub Pages.',
    'info.sourcesTitle': 'Woher kommt was?',
    'info.src.images': 'Kartenbilder und Hintergrund: mit KI erzeugt (ChatGPT von OpenAI) und nachbearbeitet',
    'info.src.font': 'Schrift: Andika von SIL International (SIL Open Font License)',
    'info.src.own': 'Spielregeln, Karten, Prüfprogramme und alles Übrige: für dieses Projekt selbst gestaltet und programmiert',
    'info.link.privacy': 'Datenschutzerklärung',
    'info.link.imprint': 'Impressum',
    'info.link.licenses': 'Alle Lizenzen',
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
    'start.waehle': 'Choose a level:',
    'stufe.1': 'Level 1', 'stufe.1.sub': 'Animal and colour',
    'stufe.2': 'Level 2', 'stufe.2.sub': 'Animal, colour and number',
    'stufe.3': 'Level 3', 'stufe.3.sub': 'For experts: plus the background',
    'spiel.titel': 'Fischtrio · {stufe}',
    'btn.home': 'Start',
    'btn.tipp': 'Hint',
    'btn.neu': 'New game',
    'btn.nochmal': 'Play again',
    'btn.zumStart': 'Back to start',
    'btn.fertig': 'Finish',
    'confirm.neu': 'Start a new game? The current game will be lost.',
    'confirm.home': 'Back to the start? The current game will be lost.',
    'confirm.yes': 'Yes',
    'confirm.no': 'No',
    'zaehler': 'Trios: {n}',
    'stapel': 'Pile: {n}',
    'runde': 'Round {n}',
    'tisch.label': 'Cards on the table',
    'merkmal.tier': 'Animal', 'merkmal.farbe': 'Colour', 'merkmal.anzahl': 'Number', 'merkmal.hintergrund': 'Background',
    'status.gleich': 'all the same', 'status.verschieden': 'all different', 'status.zweiGleich': 'two the same, one different',
    'fb.start': 'Tap three cards. They are a trio when, for every feature, everything is the same or everything is different.',
    'fb.trio': 'Trio! Well done!',
    'fb.keinTrio': 'Not a trio. Look closely:',
    'fb.nachgelegt': 'No trio on the table – 3 more cards are added.',
    'fb.tipp1': 'Hint: This card belongs to a trio.',
    'fb.tipp2': 'Hint: These two cards belong to a trio. Which card is missing?',
    'fb.neueRunde': 'All cards done! Round {n} begins.',
    'ende.titel': 'Well done!',
    'ende.text': 'You found {n} trios. The pile is empty and there is no trio left on the table.',
    'ende.alle': 'You found {n} trios – all the cards are gone!',
    'ende.fertig': 'You found {n} trios. Great!',
    'ende.fertig1': 'You found 1 trio. Great!',
    'ende.fertig0': 'No trio this time – try again!',
    'vor.merkmale': 'Look at:',
    'vor.regel': 'Three cards are a trio when, for every feature, everything is the same or everything is different.',
    'btn.ueben': 'How to play – practise',
    'btn.los': 'Let’s go!',
    'btn.weiter': 'Next',
    'intro.schritt': 'Step {n} of 3',
    'intro.aufgabe': 'Task {n} of {m}',
    'intro.a.titel': 'Look closely',
    'intro.a.frage.tier': 'Are the animals on the three cards the same or different?',
    'intro.a.frage.farbe': 'Are the colours on the three cards the same or different?',
    'intro.a.frage.anzahl': 'Is the number on the three cards the same or different?',
    'intro.a.frage.hintergrund': 'Is the background of the three cards the same or different?',
    'intro.a.bei.tier': 'For the animals', 'intro.a.bei.farbe': 'For the colour',
    'intro.a.bei.anzahl': 'For the number', 'intro.a.bei.hintergrund': 'For the background',
    'intro.a.trioFrage': 'Is this a trio?',
    'intro.a.richtig': 'Correct!',
    'intro.a.nochmal': 'Not quite. Look again carefully.',
    'intro.a.trioJa': 'Correct, this is a trio! For every feature, everything is the same or everything is different.',
    'intro.a.trioNein': 'Correct, this is not a trio! {bei}, two are the same and one is different.',
    'intro.b.titel': 'Complete the trio',
    'intro.b.aufgabe': 'Which card turns the two cards into a trio?',
    'intro.b.richtig': 'Correct! This card completes the trio.',
    'intro.b.falsch': 'This card does not fit. Look at the feature with ✗.',
    'intro.c.titel': 'Find a trio',
    'intro.c.aufgabe': 'Find a trio among these cards yourself.',
    'intro.fertig': 'Now you are ready to play.',
    'btn.duell': 'Duel for two',
    'duell.trio': 'Trio!',
    'duell.beenden': 'Quit',
    'duell.punkte': 'You: {du} · Opposite: {gegen}',
    'duell.bereit': 'Can you see a trio? Press quickly!',
    'duell.duWaehlst': 'Your turn: tap three cards!',
    'duell.andererWaehlt': 'The other player is choosing …',
    'duell.erstDruecken': 'Press “Trio!” first, then choose cards.',
    'duell.richtig': 'Trio! One point for you!',
    'duell.richtigAnderer': 'The other player found a trio.',
    'duell.falsch': 'Not a trio – short break for you.',
    'duell.falschAnderer': 'Not a trio for the other player.',
    'duell.zeit': 'Time is up – short break for you.',
    'duell.zeitAnderer': 'Time is up for the other player.',
    'duell.pause': 'Break {n}',
    'duell.sieg': 'You won! {du} : {gegen}',
    'duell.niederlage': 'The other player won this time. {du} : {gegen} – next time!',
    'duell.unentschieden': 'It’s a draw! {du} : {gegen}',
    'confirm.duellEnde': 'Quit the duel? The points will be lost.',
    'start.info': 'For parents & teachers',
    'info.title': 'For parents & teachers',
    'info.whatTitle': 'What is this?',
    'info.what': 'Fischtrio is a free logic game for children in Years 2 to 4. Cards with sea animals lie on the table. The goal is to find three cards that make a trio: for every feature (animal, colour, number, background) the three cards are all the same or all different. There are three levels, a guided introduction and a duel for two children on one iPad. The app runs in the browser and needs no login.',
    'info.learnTitle': 'What do the children learn?',
    'info.learn': 'Looking closely, separating and comparing features, applying one rule to every feature and giving reasons. After every try the game shows for each feature whether it fits. Link to the Thuringia maths curriculum (primary): key idea “patterns, structures and functional relationships” and the competence “mathematical reasoning”.',
    'info.tipsTitle': 'Tips for the classroom',
    'info.tips': 'Do the introduction (“How to play – practise”) together the first time. “All different” is the tricky part for many children. A helpful rule: “If exactly two are the same for one feature, it is not a trio.” Level 2 suits most children in Year 3, Level 3 is for experts. The duel is a real competition with a winner.',
    'info.homeTitle': 'Playing without the address bar (iPad)',
    'info.home': 'In Safari, tap “Share”, then “Add to Home Screen”. Fischtrio then sits on the iPad as an app icon and opens without the address bar. You only do this once per iPad. The app still remembers nothing.',
    'info.privacyTitle': 'Privacy in brief',
    'info.privacy': 'The app does not remember anything: no names, no games, no cookies. Reloading the page starts everything again. No other services are loaded; the page is hosted on GitHub Pages.',
    'info.sourcesTitle': 'Where does everything come from?',
    'info.src.images': 'Card pictures and background: generated with AI (ChatGPT by OpenAI) and edited',
    'info.src.font': 'Font: Andika by SIL International (SIL Open Font License)',
    'info.src.own': 'Game rules, cards, checking programs and everything else: designed and written for this project',
    'info.link.privacy': 'Privacy policy (German, with English summary)',
    'info.link.imprint': 'Legal notice (German, with English summary)',
    'info.link.licenses': 'All licences',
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
