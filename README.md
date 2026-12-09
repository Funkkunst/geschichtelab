# GeschichteLab

Der Geschichte-Stoff der **Klasse 9 (G9)** als interaktive Lernseite – kostenlos, ohne Anmeldung, ohne Server.

## Inhalt

- **9 Themen** – Französische Revolution, Napoleon, Restauration & Vormärz, Revolution 1848/49, Industrialisierung, Imperialismus, Erster Weltkrieg, Weimarer Republik, Nationalsozialismus 1933–1939
- **9 Lernvideos** (ca. 40–60 Sekunden) mit historischen Originalbildern, Sprechertext, Kapiteln und Transkript
- **54 Quizfragen** mit Begründung, XP, Kombos und Themenfortschritt
- **Zeitstrahl** mit 47 Ereignissen von 1789 bis 1939, filterbar und durchsuchbar
- **Quellenlabor** mit 6 Quellen und der Methode Einordnen–Analysieren–Beurteilen
- **Kartenwerkstatt** mit drei Europakarten (1815, 1871, 1914) und klickbaren Schwerpunkten
- **58 Fachbegriffe** als durchsuchbare Liste und Karteikartenmodus
- **Training** mit Schnellrunde, Epochen-Training und Klassenarbeitssimulation (20 Fragen, 15 Minuten, Note)
- **Fortschritt** lokal im Browser (localStorage), Abzeichen und Serie

## Struktur

```
index.html
assets/css/style.css
assets/js/data.js        # Themen, Quiz, Zeitstrahl, Quellen, Karte, Glossar
assets/js/videos.js      # automatisch erzeugte Video-Metadaten + Bildnachweise
assets/js/app.js         # Router, Quiz-Engine, Quellen, Karte, Videos, Karteikarten
assets/js/labs.js        # gemeinsamer Lab-Netzwerk-Umschalter
assets/videos/           # MP4s + Poster
assets/europe.svg        # schematische Europakarte
video-build/             # Drehbücher, Bild-Download, TTS, ffmpeg-Schnitt
serve.mjs                # lokaler Server
```

## Lokal ansehen

```bash
node serve.mjs
# http://localhost:5505
```

## Videos neu bauen

Voraussetzungen: Node.js, ffmpeg/ffprobe und ein `ELEVENLABS_API_KEY` in `../Film/.env`.

```bash
node video-build/scripts/fetch-images.mjs   # Bilder von Wikimedia Commons + Lizenzen
node video-build/scripts/tts.mjs            # Sprecher pro Szene
node video-build/scripts/build.mjs          # schneidet MP4s + schreibt assets/js/videos.js
```

Die Bilder werden nicht mitgeliefert, sondern über `fetch-images.mjs` erneut geladen. Die Lizenz- und Urheberangaben stehen in `video-build/data/credits.json` und auf jeder Videoseite.

## Medien & Lizenzen

- **Bilder:** Wikimedia Commons, überwiegend gemeinfrei (Public Domain); einzelne Bilder unter freien Lizenzen (z. B. CC BY-SA). Die konkrete Angabe steht bei jedem Video unter „Bilder & Lizenzen“.
- **Sprecher:** synthetische Stimme (ElevenLabs).
- **Musik:** lokal mit der Web-Audio-/Node-Synthese erzeugtes, unaufdringliches Bett.
- **Nationalsozialismus:** Die Bilder sind historische Dokumente. Sie werden ausschließlich in ihrem historischen und pädagogischen Kontext gezeigt; die Seite distanziert sich ausdrücklich von der abgebildeten Ideologie.

## Didaktischer Hinweis

Die Themenauswahl orientiert sich am G9-Lehrplan der Klasse 9 und deckt den Bogen von der Französischen Revolution bis zum Beginn des Zweiten Weltkriegs ab. Je nach Bundesland können Schwerpunkte abweichen. Die Quellen sind gekürzt, sprachlich angepasst und als Unterrichtsmaterial ausgewiesen; Statistiken sind zusammengestellt.

## Technik

Reines Vanilla-JS, keine Build-Tools im Betrieb, keine externen Dienste. Der Fortschritt bleibt ausschließlich im Browser der Nutzerin oder des Nutzers. Die Seite ist für GitHub Pages ausgelegt.
