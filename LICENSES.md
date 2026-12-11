# Lizenzen und Quellen

Alle fremden Dateien liegen lokal im Repository. Die App lädt nichts von fremden Servern.

## Schrift Andika – `fonts/andika-*.woff2`

- Quelle: SIL International (https://software.sil.org/andika/), Dateien übernommen aus dem Seepferdchen-Schach (ursprünglich Lernlagune-Projekt)
- Lizenz: **SIL Open Font License 1.1** – vollständiger Text in `fonts/OFL-Andika.txt`

## Kartenbilder – `img/`

- Dateien: `fisch-`, `seestern-`, `qualle-` × `rot`, `gelb`, `blau` (9 Bilder) sowie der Seitenhintergrund `hintergrund-quer.jpg` und `hintergrund-hoch.jpg` (erzeugt am 10.12.2026, als JPEG gespeichert).
- **KI-generiert** mit ChatGPT (Bildgenerierung, OpenAI) am 10.12.2026 im Konto des Projektinhabers. Bildaufträge: eigene Texte (Stil „flat sticker“, Farben #E2382C / #F7C518 / #1F4FA3, Umriss #0B3155).
- Rechte: Laut OpenAI Terms of Use (Stand „Effective: January 1, 2026“, Abschnitt „Ownership of content“): „you … own the Output“; OpenAI überträgt alle eigenen Rechte am Output an den Nutzer. Die Bedingungen verlangen, KI-Bilder nicht als von Menschen gemacht auszugeben → Hinweis „mit KI erzeugt“ auf der Infoseite (Etappe 6).
- Nachbearbeitung: Schleier außerhalb des Umrisses entfernt, zugeschnitten, auf 360 × 360 px verkleinert (`tools/bilder_aufbereiten.py`). Originale liegen außerhalb des Repos in `Dateien/Originale/bilder-chatgpt/`.
- App-Symbole `app-180.png`, `app-192.png`, `app-512.png` (11.12.2026): der rote Fisch aus `fisch-rot.png` auf einem selbst erzeugten Farbverlauf (`tools/app_symbol.py`).

## Eigener Code

- Spielidee nach dem allgemeinen Prinzip „Merkmale alle gleich oder alle verschieden“. Name, Karten, Grafik und Texte sind eigene Gestaltung.
- Trio-Logik, Partie-Ablauf, Oberfläche und Tests: für dieses Projekt geschrieben.
- Gestensperre (iPad) übernommen aus dem eigenen Projekt Seepferdchen-Schach.
