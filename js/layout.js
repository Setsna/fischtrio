// Fischtrio – Tischraster berechnen (ohne DOM, mit node --test geprüft).

/**
 * Wie viele Spalten machen die quadratischen Karten am größten, ohne dass gescrollt werden muss?
 * breite/hoehe = verfügbarer Platz in px, n = Anzahl Karten, gap = Abstand in px.
 * Gibt { spalten, zeilen, groesse } zurück (groesse = Kantenlänge einer Karte, abgerundet).
 */
export function bestesRaster(breite, hoehe, n, gap = 12) {
  let best = { spalten: 1, zeilen: Math.max(n, 1), groesse: 0 };
  if (n <= 0 || breite <= 0 || hoehe <= 0) return best;
  for (let spalten = 1; spalten <= n; spalten++) {
    const zeilen = Math.ceil(n / spalten);
    const groesse = Math.min(
      (breite - gap * (spalten - 1)) / spalten,
      (hoehe - gap * (zeilen - 1)) / zeilen,
    );
    if (groesse > best.groesse + 0.5) best = { spalten, zeilen, groesse };
  }
  return { ...best, groesse: Math.max(0, Math.floor(best.groesse)) };
}
