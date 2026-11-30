---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Algorithmen und Programme“ (Issue lernapps/apps#495, Epic Informatik lernapps/apps#509). Strang-App
`informatik/algorithmen`, Format 2, Deutsch und Englisch. Kiko, der Roboter der Programmierwerkstatt
(https://lernapps.net/coding/), läuft über ein Spielfeld: erst unplugged mit Befehlskarten, dann mit Blöcken in der
Werkstatt. **Programmieren findet in der Werkstatt statt.** Der Explainer erklärt, übt mit eigenen Fragen und
`generated` und schickt Lernende mit Challenge-Links in die Werkstatt.

## Curriculum

- Lernlandkarte Informatik, Strang `algorithmen` (https://lernapps.net/apps/map/informatik.json); sie gibt Bausteine,
  „Ich kann …“-Sätze und Reihenfolge (`requires`). Kein Land, keine Schulform: Richtstufe der Karte.
- Orientierung: GI-Bildungsstandards Informatik Sek I (2025), doi:10.18420/rec2025_052, Abschnitt 5.2 „Algorithmen“,
  AL-1 bis AL-8 (S. 17).
- Gebaut: Klasse 7-8 (Welle 2), Kapitel 1 und 2; Klasse 9-10 (Plan 02), Kapitel 3 `darstellen`, 4 `text`, 5
  `variablen` mit Recap-Seite. Die Werkstatt lernapps.net/coding ist Stand 28d1673.

## Competencies

Kapitel 1 `algorithmen` · Was ist ein Algorithmus?

- `algorithmus-begriff` · „Ich kann erklären, was ein Algorithmus ist, und für einen Ablauf aus dem Alltag eine
  eindeutige Handlungsvorschrift aufschreiben.“ · `src/algorithmen/algorithmus.yaml` · Übungen `welche-beschreibung`,
  `welche-sind-algorithmen`, `algorithmus-aufgabe`, `weg-sekretariat`, `nur-computer` · Bild `schulhaus-plan.svg`
  (von Hand gezeichnet, Namen als Marker der `labelled-figure`)
- `algorithmische-eigenschaften` · „Ich kann prüfen, ob eine Handlungsvorschrift ein Algorithmus ist: endlich
  beschrieben, eindeutig und nach endlich vielen Schritten fertig.“ · `src/algorithmen/eigenschaften.yaml` · Übungen
  `ein-stueck`, `was-fehlt`, `karten-reparieren`, `karten-in-ordnung`, `kurz-endet`
- `sequenz` · „Ich kann Anweisungen in der richtigen Reihenfolge zu einer Sequenz anordnen.“ ·
  `src/algorithmen/sequenz.yaml` · Übungen `wo-steht-kiko`, `karten-zaehlen`, `welche-folge`, `hin-und-zurueck`,
  `drehen-ist-schritt` · Challenge `kiko-sequenz-schulhof`

Kapitel 2 `bloecke` · Programmieren mit Blöcken

- `visuelle-programmierung` · „Ich kann einen Algorithmus in einer blockbasierten (visuellen) Programmiersprache als
  Programm umsetzen und ausführen.“ · `src/bloecke/bloecke.yaml` · Übungen `was-macht-das-programm`,
  `welcher-block-falsch`, `werkstatt-teile`, `computer-raet`, `bloecke-zaehlen` · Challenge `kiko-fehler-finden`
- `verzweigung` · „Ich kann mit einer Verzweigung (wenn – dann – sonst) festlegen, dass ein Algorithmus abhängig von
  einer Bedingung verschiedene Anweisungen ausführt.“ · `src/bloecke/verzweigung.yaml` · Übungen `spielfeld-b`,
  `spielfeld-a-felder`, `welcher-zweig`, `was-ist-bedingung`, `ohne-sonst` · Challenge `kiko-wenn-sonst`
- `wiederholung-feste-anzahl` · „Ich kann mit einer Wiederholung mit fester Anzahl Anweisungen mehrmals ausführen
  lassen.“ · `src/bloecke/zaehlschleife.yaml` · Übungen `wo-nach-schleife`, `befehle-zaehlen`, `wie-oft-wiederholen`,
  `sequenz-zu-schleife`, `rumpf-reihenfolge` · Challenges `kiko-langer-gang`, `kiko-treppe`
- `wiederholung-mit-bedingung` · „Ich kann mit einer Wiederholung mit Bedingung Anweisungen so lange ausführen
  lassen, bis eine Bedingung erfüllt ist.“ · `src/bloecke/bedingte-wiederholung.yaml` · Übungen `welche-schleife`,
  `wie-oft-vorwaerts`, `wie-oft-pruefen`, `endlosschleife`, `zahl-oder-bedingung` · Challenges
  `kiko-gang-unbekannt`, `kiko-immer-dem-gang-nach`

Kapitel 3 `darstellen` · Algorithmen aufschreiben (9-10, Klasse 9b)

- `struktogramm` · „Ich kann einen Algorithmus als Struktogramm darstellen und ein Struktogramm lesen.“ ·
  `src/darstellen/struktogramm.yaml` · Übungen `balken-links`, `wo-nach-struktogramm`,
  `struktogramm-zeichnen`, `welches-struktogramm`, `verschachtelt-zaehlen`, `beide-seiten` · Challenges `kiko-struktogramm-1`, `kiko-struktogramm-2`
- `programmablaufplan` · „Ich kann einen Algorithmus als Programmablaufplan darstellen und einen lesen.“ ·
  `src/darstellen/programmablaufplan.yaml` · Übungen `pfeil-zurueck`, `wo-nach-pap`, `pap-zeichnen`, `welcher-pap`,
  `raute-zaehlen`, `ohne-rueckpfeil` · Challenges `kiko-pap-1` (Vorhersage, Turtle-Welt), `kiko-pap-2`
- `pseudocode` · „Ich kann einen Algorithmus in Pseudocode aufschreiben und Pseudocode lesen.“ ·
  `src/darstellen/pseudocode.yaml` · Übungen `ende-wiederhole`, `zeilen-ordnen`, `welcher-pseudocode`,
  `zeilen-zaehlen`, `klein-schreiben` · Challenges `kiko-pseudocode-1` (Vorhersage), `kiko-pseudocode-2` (Turtle-Welt)
- `darstellungen-ueberfuehren` · „Ich kann einen Algorithmus von einer Darstellungsform in eine andere überführen.“ ·
  `src/darstellen/darstellungen-ueberfuehren.yaml` · Tabelle Baustein × Darstellungsform · Übungen
  `wo-steht-die-schleife`, `pap-zu-struktogramm`, `struktogramm-zu-pseudocode`, `ende-zeilen`,
  `verbessern-ist-nicht-ueberfuehren` · Challenges `kiko-ueberfuehren-1`, `kiko-ueberfuehren-2` (beide Vorhersage)

Kapitel 4 `text` · Von Blöcken zu Text (9-10, Klasse 9b)

- `textbasierte-programmierung` · „Ich kann ein Programm als Text in einer Programmiersprache schreiben.“ ·
  `src/text/textbasierte-programmierung.yaml` · Tabelle Block → Python · Übungen `woran-erkennt-python`,
  `fehler-zeile`, `einrueckung-zaehlen`, `block-zu-python`, `klammern-beim-sensor` · Challenges `kiko-text-1`,
  `kiko-text-2` (Turtle), `kiko-ueberfuehren-3` (Struktogramm → Python)
- `algorithmus-ausfuehren` · „Ich kann einen Algorithmus von Hand ausführen und vorhersagen, was er tut.“ ·
  `src/text/algorithmus-ausfuehren.yaml` · Ablaufverfolgung als `table` (Spalten Schritt, Programmzeile, Feld (Spalte,
  Zeile), Blick im Bild; Startzeile „0 / Start“) · Übungen `naechste-tabellenzeile`, `fehler-in-der-tabelle`,
  `wo-nach-trace`, `tabellenzeilen-zaehlen`, `drehen-aendert-feld` · Challenges `kiko-vorhersage-1`, `-2`, `-3`
  (Vorhersage; nicht verwechseln mit `kiko-vorhersage-sequenz/-schleife/-solange` aus Kapitel 1–2)
- `quelltext-aendern` · „Ich kann fremden Quelltext lesen, kommentieren und gezielt ändern.“ ·
  `src/text/quelltext-aendern.yaml` · drei Schritte Ausführen–Lesen–Ändern, auskommentieren · Übungen `wozu-raute`,
  `welche-zeile-aendern`, `guter-kommentar`, `auskommentiert-zaehlen`, `kommentar-aendert-nichts` · Challenges
  `kiko-aendern-1` (höchstens 1 Zeile ändern), `kiko-aendern-2` (Turtle, nur Zahlen ändern)
- `programm-testen` · „Ich kann ein Programm mit geeigneten Testfällen prüfen und Fehler finden.“ ·
  `src/text/programm-testen.yaml` · Definitionen Testfall und Grenzfall · Übungen `welches-feld-zeigt-fehler`,
  `testfaelle-waehlen` (multiple-choice), `wand-direkt-davor`, `wie-viele-testfaelle-scheitern`, `ein-test-reicht` ·
  Challenges `kiko-testen-1`, `kiko-testen-2` (Test-Aufgaben: Programm gegeben, Lernende wählen das Rätsel mit
  „Mit diesem Rätsel testen“; keine Musterlösung, `scripts/challenges.ts` behandelt sie wie Vorhersagen)

Kapitel 5 `variablen` · Variablen und Unterprogramme (9-10, Klasse 9b)

- Recap-Seite `src/variablen/das-brauchst-du.yaml` („Das brauchst du hier“, `recap: [informatik/datentypen,
  informatik/rechnen-und-vergleichen, informatik/logische-verknuepfungen]`, geübt in `informatik-tabellen`, Kapitel
  `werte`): je Kompetenz der Ich-kann-Satz der Karte und ein Kiko-Beispiel; eine Übung `datentyp-sensor`.
- `variable` · „Ich kann in einem Programm Variablen anlegen, ihnen mit einer Wertzuweisung Werte geben und diese Werte
  ändern.“ · `src/variablen/variable.yaml` · Kiste mit Namen, Wertzuweisung (= in Python, ← im Pseudocode),
  Ablaufverfolgung mit Spalte je Variable · Übungen `zeile-vier`, `wert-am-ende`, `zwei-variablen`,
  `zuweisung-schreiben`, `startwert-noetig` · Challenges `kiko-variable-1` (Turtle), `-2`, `-3`, `kiko-tabelle-1`,
  `kiko-tabelle-2` (Vorhersage mit Ablaufverfolgung). Variablennamen bleiben auch auf Englisch deutsch (wie in coding).
- `unterprogramme` · „Ich kann ein Programm in Teile zerlegen und wiederkehrende Abläufe als Unterprogramm definieren und
  aufrufen.“ · `src/variablen/unterprogramme.yaml` · Unterprogramm = „neuer Befehl, den du Kiko beibringst“, definieren
  vs. aufrufen, Aufruf im Struktogramm mit doppelten Seitenlinien · Übungen `was-macht-aufruf`, `definition-ohne-aufruf`,
  `befehle-durch-aufrufe`, `teil-finden`, `schleife-im-unterprogramm` · Challenge `kiko-unterprogramm-1` (Turtle)
- `parameter` · „Ich kann einem Unterprogramm über Parameter Werte übergeben.“ · `src/variablen/parameter.yaml` ·
  Parameter und „Wert beim Aufruf (Argument)“ · Übungen `was-heisst-gang-drei`, `felder-insgesamt`, `pixel-insgesamt`,
  `parameter-oder-argument`, `aufruf-ohne-wert` · Challenges `kiko-parameter-1` (Turtle), `kiko-parameter-2` · Abschnitt
  `weiter` „Rückblick“: Frau Berg fasst die ganze App zusammen, die Kiko-Station für den Tag der offenen Tür steht.

Kapitel 1–4: keine Recap-Seite und kein `ahead`; jede Voraussetzung liegt im Strang und kommt auf einer früheren Seite.

## Content structure

- Eine Seite je Baustein. Sektionen mit festen ids, in dieser Reihenfolge; Titel sagen, was die Sektion auf der Seite tut:
  1. `einstieg`: Klassenchat (ein `text`-Block, Zeilen „**Name:** …“ mit Leerzeile dazwischen, eine Einleitungszeile
     „Im Klassenchat der 7b, …“), ein Satz, was du auf der Seite lernst, dann die erste Aufgabe.
  2. `idee`: kurze Erklärung, `definition` des neuen Begriffs (geht ins Glossar), Kasten `note` „Merke“ mit dem
     typischen Fehler.
  3. `ausprobieren` „Selbst ausprobieren“: nummerierte Unplugged-Anleitung (Druck-Links auf
     `https://lernapps.net/coding/karten/{de,en}/…`), dann „Mit Computer:“ und der Challenge-Link, darunter das
     Spielfeld der Challenge als Bild. Nur, wo man etwas tut. Ab Kapitel 3 (9-10): je Challenge ein fetter Kopf
     („**In der Werkstatt, Challenge 1:**“, dann „**Challenge 2:**“) und nummerierte Schritte: 1. Öffne die
     [Challenge „Titel“](Link). 2.–3. was zu tun ist (bei Turtle-Challenges einmal „Hier zeichnet Kiko Linien“).
     Letzter Schritt: wann „Start“ und woran man sieht, dass es geschafft ist (nie „Prüfen“). Am Ende „**Ohne
     Computer:**“ mit einer Aufgabe auf Papier oder zu zweit.
  4. `uebung` „Übung“: mindestens 4 Übungen, gemischt, höchstens die Hälfte zum Ankreuzen.
  5. `weiter`: Rückblick und was als Nächstes kommt, mit der nächsten Chat-Nachricht. Die letzte Seite eines
     Kapitels blickt auf das ganze Kapitel zurück.
- Höchstens 350 Wörter zum Lesen je Seite.
- Geschichte Kapitel 1–2: Klasse 7b (Jona, Selin, Mia, Tom, Ben, Ali, Lea; alle 12 oder 13) und Frau Berg, ihre
  Informatiklehrerin, im Klassenchat, keine Szenenbilder. Kapitel 3–5: dieselben Kinder als Klasse 9b (alle 14),
  Frau Berg ist Klassenlehrerin und unterrichtet Informatik; sie bauen eine Kiko-Station für den Tag der offenen Tür
  (Plakate in allen Darstellungsformen, Programme testen, am Stand zählen). Die erste Seite `struktogramm` stellt das
  vor; `parameter` schließt mit Frau Bergs Rückblick auf die ganze App. Eingeführt auf `algorithmus` (Einstieg und Rückblick). Wer
  zum ersten Mal in einer Aufgabe auftaucht, heißt „Tom aus der 7b“. Erst
  steuern die Kinder sich gegenseitig mit Befehlskarten, ab Kapitel 2 übernimmt Kiko in der Werkstatt.

## Terminology

- „du“, einfache Sprache; englisch plain English, „you“. Namen bleiben (Frau Berg bleibt Frau Berg).
- Kiko ist „er“ im Deutschen (wie in der Werkstatt), „it“ im Englischen.
- Befehle und Blöcke immer mit den Wörtern der Werkstatt, in Anführungszeichen, wenn sie im Satz stehen:
  „gehe vorwärts“, „drehe dich nach links“, „drehe dich nach rechts“, „wiederhole … mal“, „solange … tue“,
  „wenn … dann … sonst“, „Wand voraus?“, „Wand links?“, „Wand rechts?“, „am Ziel?“, „Weg frei?“, „nicht“.
  Englisch: “move forward”, “turn left”, “turn right”, “repeat … times”, “while … do”, “if … then … else”,
  “wall ahead?”, “wall on the left?”, “wall on the right?”, “at the goal?”, “way ahead clear?”, “not”.
  Werkstatt-Knöpfe: „Start“ / “Run”, „Ein Schritt“ / “One step”.
- Kurzformen in Antwortoptionen: „vorwärts, links, rechts“ / “forward, left, right”.
- Fachbegriffe (GI 2025, Lernlandkarte): Algorithmus, Anweisung, Befehl, Sequenz, Programm, Programmiersprache,
  blockbasierte (visuelle) Programmiersprache, Verzweigung, Bedingung, Sensor, Zählschleife (Wiederholung mit fester
  Anzahl), bedingte Wiederholung (Wiederholung mit Bedingung), Schleifenrumpf, Endlosschleife, testen, Fehler.
  Englisch (Computing curriculum England): algorithm, instruction, command, sequence, program, programming language,
  block-based programming language, selection, condition, sensor, count-controlled loop, condition-controlled loop,
  loop body, infinite loop, test, bug.
- Algorithmus: „eine genaue Anleitung (Handlungsvorschrift) aus endlich vielen Schritten, die eine Aufgabe löst. Wer
  sie ausführt, muss nichts raten.“ Englisch: “a precise set of step-by-step instructions that solves a problem or
  completes a task”.
- Eigenschaften eines Algorithmus, immer diese vier, und die Seite sagt, dass es vier sind (das „Ich kann …“ der
  Karte nennt drei; es bleibt Zitat): endlich beschrieben, eindeutig, ausführbar (jeder Schritt ist für den, der ihn
  ausführt, machbar, z. B. für Kiko), endet (nach endlich vielen Schritten fertig). Englisch, parallel: finite
  (finitely described), unambiguous, can be carried out (executable), terminates (finishes after a finite number of
  steps).
- Endlosschleife: „Ein Programm, das nie endet, löst keine Aufgabe, die enden soll. Darum muss ein Algorithmus enden.“
  Ursache konkret nennen: Die Bedingung wird nie falsch. Programme, die absichtlich weiterlaufen (Ampel aus #500),
  sind kein Fehler.
- Befehl: „eine einfache Anweisung, die Kiko kennt und direkt ausführen kann“. Anweisung ist das allgemeinere Wort:
  Auch „wiederhole … mal“ und „wenn … dann … sonst“ sind Anweisungen.
- Programm: „ein Algorithmus, aufgeschrieben in einer Programmiersprache, damit ein Computer ihn ausführen kann“.
- Sequenz: „eine Folge von Anweisungen, die nacheinander ausgeführt werden, jede genau einmal, in der aufgeschriebenen
  Reihenfolge“. Auf `zaehlschleife` sagen: „Der Schleifenrumpf ist eine Sequenz, die mehrmals ausgeführt wird.“
- Bedingung: „eine Frage, auf die es nur die Antworten wahr oder falsch gibt (ja oder nein)“. Sensor: der Teil von
  Kiko, der etwas prüft; der Block „Wand voraus?“ ist die Bedingung, die der Sensor beantwortet. Den Block in
  Definitionen nicht „Sensor“ nennen.
- Verzweigung: „wenn … dann … sonst“ (zweiseitig); „wenn … dann“ ohne „sonst“ ist einseitig. Englisch: selection,
  “if statement”.
- Wiederholung (Schleife) als Oberbegriff; Englisch iteration (loop), einmal mit „repetition“ erklärt.
- Bedingte Wiederholung: „führt den Schleifenrumpf aus, solange die Bedingung wahr ist. Kiko prüft die Bedingung vor
  jedem Durchlauf. Ist sie falsch, hört die Wiederholung auf, auch schon vor dem ersten Durchlauf.“ Englisch: “runs
  the loop body while the condition is true. Kiko checks the condition before each pass; if it is false, the loop
  stops, even before the first pass.” Das „bis“ der Karte als Merke: „Kiko soll laufen, bis er am Ziel ist. Das
  schreibst du: solange nicht am Ziel? tue gehe vorwärts.“ (bis X = solange nicht X); „bis“ nie in der Definition,
  englisch nie “until”. Dazu: Geprüft wird nur zwischen den Durchläufen, nicht mitten im Rumpf; der Rumpf kann
  null-mal laufen.
- Fehler finden und beheben (debuggen); Englisch debug, debugging, bug.
- Richtungen: In Aufgaben und `alt` Bildrichtungen mit „im Bild“: „Kiko schaut im Bild nach rechts / nach oben“,
  englisch “faces right on the board / up the board”. Nacktes „links/rechts“ nur für Drehungen, aus Kikos Sicht.
- Felder auf dem Spielfeld: „Spalte 3, Zeile 2“ / “column 3, row 2” (die Nummern stehen am Rand des Bildes, die
  Wand am Rand zählt mit).

- **Begriffe ab Klasse 9** (fachliche Prüfung, Plan 02): Struktogramm „nach seinen zwei Erfindern auch
  Nassi-Shneiderman-Diagramm“ (DIN-Nummern nicht im Lerntext; die Bilder folgen DIN 66261 und DIN 66001 wie coding), Strukturblock (Anweisung,
  Wiederholung, Verzweigung), **Schachtelung** (EN nesting) = Kästen ineinander, eingeführt auf `struktogramm`; EN „structogram (Nassi-Shneiderman diagram)“ beim ersten
  Auftreten, einmal: in England kaum üblich. Programmablaufplan (PAP, auch Flussdiagramm), EN flowchart; Symbole Oval, Rechteck, Raute, Schleifenbegrenzung, Pfeil; Zählschleife mit Schleifenbegrenzung oder als Raute mit Pfeil zurück („Beides ist richtig“).
  Pseudocode mit großen Schlüsselwörtern wie coding (WIEDERHOLE n MAL … ENDE WIEDERHOLE, SOLANGE … TUE … ENDE
  SOLANGE, WENN … DANN … SONST … ENDE WENN, BEFEHL name(…) … ENDE BEFEHL), einmal: klein schreiben ist erlaubt.
  Quelltext („auch Programmcode“), Einrückung, Kommentar. Ablaufverfolgung (wie coding), einmal „(auch Trace-Tabelle
  oder Schreibtischtest)“, EN trace table; Spalte „Programmzeile“. Testfall, Grenzfall (auch Randfall). Variable,
  Wertzuweisung (← und = bedeuten dasselbe), Unterprogramm („neuer Befehl, den du Kiko beibringst“; Python: Funktion),
  Aufruf, Parameter („Wert beim Aufruf“, EN argument). Die vollständige Liste: `.vibe/plans/02-informatik-algorithmen-9-10.md`,
  Notes, „Kernbegriffe“.
- **Klasse 9b** (Kapitel 3–5): dieselben Kinder, alle 14, Frau Berg Klassenlehrerin und Informatik; Geschichte: Kiko-Station
  für den Tag der offenen Tür mit Plakaten.

## Exercise patterns

- Jede Übung ist allein verständlich: Sie erscheint auch in der Selbsteinschätzung und beim Tutor. Kein „oben“, kein
  „drück Prüfen“; was sie braucht, steht in ihrem Text oder ihrem `material`.

- **Wo endet Kiko?** · Programm lesen (sequenz, Schleifen, Verzweigung) · `single-choice` mit `material`: Spielfeld
  mit Markern A–D und Karten- oder Blockbild. Fest: Optionen A–D; jedes falsche Feld ist ein typischer Fehler
  (Drehen als Schritt, Reihenfolge vertauscht, links/rechts verwechselt, Startfeld mitgezählt) mit eigener `info`.
  Die richtige Antwort steht nicht immer bei A. Beispiel `src/algorithmen/sequenz.yaml#wo-steht-kiko`.
- **Karten zählen** · Sequenz bilden · `number` mit Spielfeld als `material`; die Erklärung nennt „Drehungen
  vergessen“. Beispiel `karten-zaehlen`.
- **Welche Folge / welches Programm?** · auswählen · `single-choice`, Optionen sind Befehlsfolgen (Kurzform) oder
  Programme; falsch: Richtung verwechselt, eins zu weit, Reihenfolge vertauscht. Beispiel `welche-folge`.
- **Rechnen mit Programmen** · auswerten · `generated` mit `int`; `where` schließt Zahlen aus, bei denen ein Fehler
  die Antwort trifft. Fehler: halbe Drehung übersehen (a+b), nur ein Teil gezählt, Startfeld mitgezählt (d+1),
  n+k statt n·k. Beispiel `hin-und-zurueck`.
- **Zuordnen** · erkennen · `matching` (Alltagsalgorithmus ↔ Aufgabe; Anweisung ↔ verletzte Eigenschaft;
  Werkstatt-Teil ↔ Zweck; Situation ↔ Zweig; Sequenz ↔ Schleife).
- **Beurteilen** · entscheiden · `true-false` mit Grund in `explanation`; `multiple-choice` mit `info` je Option.
  Beispiel `drehen-ist-schritt`.
- **Challenge** · implementieren · Link in die Werkstatt in `ausprobieren`. Nie die Pflichtübung einer Seite.
- **Welche Darstellung passt?** · darstellen/überführen · `single-choice`, `material`: Programm (Blöcke oder eine
  Ansicht) und Optionen A–C als Bilder mit Bildunterschrift „Struktogramm A“ …; falsch: eine Anweisung in der Schleife
  statt darunter (oder umgekehrt), ja/nein vertauscht, Bedingung umgedreht. Beispiel `welches-struktogramm`.
- **Spur zählen** · von Hand ausführen · `generated` mit verschachtelten oder bedingten Wiederholungen, Variablen,
  Aufrufen; Fehler addiert statt multipliziert, nur ein Teil gezählt, ±1. Beispiel `verschachtelt-zaehlen`.
- **Werkstatt-Auftrag** · bauen/übersetzen · in `ausprobieren` als nummerierte Schritte: öffnen, lesen/bauen, „Start“
  und woran man den Erfolg sieht (die Werkstatt hat keinen Knopf „Prüfen“); jede Bauaufgabe hat eine Deutungsfrage
  auf der Seite.
- **Zeilen ordnen** · Pseudocode schreiben/überführen · `ordering` mit Codezeilen, einschließlich der ENDE-Zeilen;
  jede Zeile nur einmal (gleiche Zeilen wären nicht unterscheidbar). Beispiel `zeilen-ordnen`,
  `struktogramm-zu-pseudocode`.
- **Fehlerzeile / Zeile finden** · Quelltext lesen · `number` mit Code-Bild (Zeilennummern) als `material`: In welcher
  Zeile steckt der Fehler, welche Zeile änderst du, in welchem Schritt der Ablaufverfolgung liegt der Fehler?
  `mistakes` für die Nachbarzeilen. Beispiel `fehler-zeile`, `welche-zeile-aendern`, `fehler-in-der-tabelle`.
- **Wert am Ende** · Variablen verfolgen · `number` oder `generated`: Startwert vergessen, nur ein Durchlauf, ±1,
  Reihenfolge der Zeilen vertauscht. Beispiel `wert-am-ende`, `zwei-variablen`.
- **Testfall wählen** · testen · `multiple-choice`: Welche Testfälle zeigen den Fehler? Falsch: der Fall, in dem es
  zufällig klappt, und ein doppelter Testfall. Beispiel `testfaelle-waehlen`.
- **Ablaufverfolgung** · von Hand ausführen · `table` (Schritt, Programmzeile, Feld (Spalte, Zeile), Blick im Bild,
  je Variable eine Spalte) als `material` mit „?“ in der gesuchten Zeile oder mit einem Fehler. Beispiel
  `naechste-tabellenzeile`.
- Kapitel 3–5: höchstens die Hälfte der Übungen in `uebung` zum Ankreuzen (single-choice, multiple-choice,
  true-false, matching); die andere Hälfte `number`, `generated` oder `ordering`.
- Keine eigenen Vue-Komponenten.

## Figures

- Spielfelder, Befehlskarten und Blockprogramme: statische SVGs `src/images/kiko-*.svg`, erzeugt von
  `node scripts/kiko-bilder.ts` aus `scripts/kiko-bilder.json`. Nie von Hand ändern; `test/kiko-bilder.test.ts` prüft, dass sie zur Quelle passen.
  - `felder.<name>`: `map` (wie in den Challenges: `#` Wand, `.` Weg, `S` Kiko, `Z` Ziel), `facing`
    (`north|east|south|west`), `marks` (`{ "A": [spalte, zeile] }`, gezählt wie die Randnummern ab 1). Ohne
    Wörter, eine Datei `<name>.svg` für beide Sprachen.
  - `programme.<name>`: `program` (Programm-IR der Werkstatt, wie `challenges/*.loesung.json`), `als: karten`
    (nur Befehle, nummerierte Karten) oder Blöcke (Standard, `numbers: true` nummeriert die Befehlsblöcke), `title`
    `{ de, en }`. Zwei Dateien `<name>-de.svg`, `<name>-en.svg`; im YAML `image: { de: …-de.svg, en: …-en.svg }`.
- Aussehen wie in der Werkstatt: dunkle Felder Wände, grünes Feld mit Fahne Ziel, Kiko orange mit gelbem Dreieck in
  Blickrichtung, Spalten- und Zeilennummern am Rand; Blöcke blau (Befehle), grün (Schleifen, Verzweigungen), lila
  (Sensoren), braun (Kopf „Programm“).
- `alt` nennt Kikos Feld und Blickrichtung, den Weg und jeden Marker mit Spalte und Zeile; `caption` sagt, worauf
  man schaut; nie die Lösung. `source: { de: "eigene Zeichnung, Kiko nach lernapps.net/coding", en: "own drawing,
  Kiko after lernapps.net/coding" }`, `licence: CC-BY-4.0`.
- **Struktogramm und Programmablaufplan:** `programme.<name>` mit `als: struktogramm` oder `als: pap`; gezeichnet von
  `scripts/diagramme.ts`, dem Layout aus coding (`src/ui/views/struktogramm.ts`, `pap.ts`, MIT). Je Sprache eine
  Datei, weil die Kästen Wörter enthalten. Der Balken einer Wiederholung ist hellblau getönt (Abweichung von coding,
  damit Lernende „den blauen Balken“ finden); „ja“/„nein“ fett in 13 px. Optionen einer Auswahl haben ihren Buchstaben in der Bildunterschrift.
  Pseudocode und Python kommen als Bild: `als: pseudocode` oder `als: python` (Text aus `pseudocode()`/`python()` in
  `scripts/diagramme.ts`, wie in der Werkstatt; eigene Zeilen, z. B. mit Fehler oder Kommentar, in `texte`), mit
  Zeilennummern. Der Block `code` geht nicht: Er kennt nur einen Text für alle Sprachen. Das `alt` nennt jede Zeile mit
  Nummer und Einrückstufe („3 eingerückt WENN Wand voraus DANN“).
- Kiko, Farben und Wörter: Programmierwerkstatt lernapps.net/coding, © 2026 Oliver Jägle, CC BY 4.0.

## Sources

- Lernlandkarte Informatik (Bausteine, „Ich kann …“, `requires`), gelesen 2026-11-26.
- GI-Bildungsstandards Informatik Sek I (2025), doi:10.18420/rec2025_052, 5.2 AL-1 bis AL-8, im Volltext gelesen.
  Die Eigenschaften eines Algorithmus stehen dort nicht; sie kommen aus dem „Ich kann …“ der Karte und aus #495
  („eindeutig, ausführbar und endlich“).
- Programmierwerkstatt: Schema https://lernapps.net/coding/schemas/challenge.v1.schema.json, Prüfskript
  https://lernapps.net/coding/tools/challenge-check.v1.mjs (MIT, Kopie in `scripts/challenge-check.v1.mjs`),
  Befehlskarten und Spielfeld zum Ausdrucken https://lernapps.net/coding/karten/{de,en}/….
- Lehrpläne der Länder: nicht nötig (Strang der Karte), im Einzelnen ungeprüft.
- Keine Videos, keine Seiten außerhalb von lernapps.net nötig.

## Challenges

- `challenges/<id>.json` nach dem Schema challenge.v1 und `challenges/<id>.loesung.json` (Musterlösung als
  Programm-IR). `id` = Dateiname. `back.url`: `{ "de": "/informatik-algorithmen/<kapitel>/<seite>/", "en":
  "/informatik-algorithmen/en/<kapitel>/<seite>/" }`, `back.label` „Zurück zum Explainer“ / “Back to the explainer”.
- Den Link holen: `node scripts/challenges.ts --links`. Im deutschen Text `https://lernapps.net/coding/app/?c=…`,
  im englischen `https://lernapps.net/coding/en/app/?c=…`. Nach jeder Änderung an einer Challenge die Links in der
  Seite ersetzen.
- Die Unit-Tests (`test/challenges.test.ts`, auch `node scripts/challenges.ts`) prüft: Prüfskript v1 mit Musterlösung (Vorhersage: ohne), Format und Version 1, jeder
  Werkstatt-Link in `src/**/*.yaml` gehört zu einer Challenge und zur Sprache des Textes, jede Challenge ist auf
  ihrer `back.url`-Seite in beiden Sprachen verlinkt.
- Zu jeder Challenge mindestens eine typische falsche Lösung als `challenges/<id>.falsch-<n>.json` (links/rechts
  verwechselt, Drehungen vergessen, eins zu weit, Schleife statt Sequenz …). Der Test verlangt, dass jede durchfällt;
  sonst prüft die Challenge zu wenig (dann Blocklimit, `benutzt-block:…` oder weitere Testfälle ergänzen).
- Vorhersage-Aufgaben (Prüfung `"checks": ["vorhersage"]`, seit coding#4): festes Startprogramm (`"locked": true`),
  Lernende sagen den Weg Feld für Feld voraus. Keine Musterlösung, keine falschen Lösungen; das Startprogramm endet
  am besten auf dem Ziel. Gebaut: `kiko-vorhersage-sequenz` (sequenz), `kiko-vorhersage-schleife` (zaehlschleife),
  `kiko-vorhersage-solange` (bedingte-wiederholung). Auf der Seite als „Erst lesen, dann voraussagen“.
- **Kopien aus coding** (ab Kapitel 3): `challenges/kiko-<id>.json` aus `lernapps/coding`
  `src/data/challenges/<id>.json` (Stand 28d1673), nur `id` und `back` geändert; Musterlösung aus
  `src/data/solutions/<id>.json`; dazu 3 abgeleitete falsche Lösungen, die sich im Verhalten unterscheiden (nicht nur
  in der Form). Vorhersagen (auch mit Auswahl `vorhersage.programme`, Bildern `vorhersage.bilder` oder Ablaufverfolgung
  `vorhersage.tabelle`) und Test-Aufgaben (`testfall-findet-fehler` mit `testen.auswahl`) ohne Lösung: Das Prüfskript
  prüft ihr festes Programm selbst. 23 Kopien: struktogramm-1/2, pap-1/2, pseudocode-1/2, ueberfuehren-1/2/3,
  text-1/2, vorhersage-1/2/3, aendern-1/2, testen-1/2, variable-1/2/3, tabelle-1/2, unterprogramm-1, parameter-1/2.
  Hilfsschritte: Kopie anlegen, falsche Lösungen schreiben, Links mit `--links` holen und in die Seite setzen.
- Höchstens 8 Blöcke in der Musterlösung, solange die Arbeitsfläche der Werkstatt klein ist (Orchestrator,
  Checkpoint Musterseite). `back.label` „Zurück zur Seite „<Titel>““ / “Back to the page “<title>””.
- Kapitel 1–2: Die Challenge-Seite zeigt das Spielfeld der Challenge als Bild (`kiko-challenge-<name>.svg`) und
  erklärt einmal (auf `sequenz`), dass die Werkstatt Felder kurz als (Spalte|Zeile) nennt. Kapitel 3–5: kein
  Spielfeldbild der Challenge, die Schritte reichen.
- Fehlt in der Werkstatt etwas (Block, Welt, Aufgabentyp): dem Orchestrator melden, nicht selbst bauen.

## Adding a chapter or round

1. Bausteine des Kapitels aus der Karte nehmen (id, „Ich kann …“, `requires`). Alle Bausteine des Strangs bis
   Klasse 10, die die App übt, haben schon ihre Seite (Kapitel 1–5); ein neues Kapitel braucht neue Bausteine der
   Karte. Voraussetzungen aus anderen Strängen kommen auf eine Recap-Seite am Kapitelanfang (wie
   `variablen/das-brauchst-du`).
2. Ordner `src/<kapitel>/` mit `chapter.yaml` (`title`, `summary`, `pages`), in `chapters` von `src/app.yaml`
   eintragen.
3. Je Baustein eine Seite nach „Content structure“, mit Übungen nach „Exercise patterns“; 1 bis 3 ihrer Übungen in
   `selfAssessment` des Kapitels aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
   Gebaut: jedes Kapitel hat eine; je Seite 2 Übungen, zuerst `generated`, `number`, `ordering` (Kapitel 3: 8,
   Kapitel 4: 8, Kapitel 5: 6, ohne die Recap-Seite). Eine umbenannte Übung im selben Commit auch dort ändern.
4. Bilder in `scripts/kiko-bilder.json` eintragen, `node scripts/kiko-bilder.ts`.
5. Challenges in `challenges/`, Links mit `node scripts/challenges.ts --links` holen.
6. `npx vp check --fix`, `npx vp test`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Text mit Komma oder Doppelpunkt in `{ de: …, en: … }` immer in Anführungszeichen; sonst zerlegt YAML ihn, und
  `vp check --fix` formatiert den Fehler mehrzeilig weiter (passiert auf `eigenschaften`, `bloecke`).
- Rechte Seiten von `matching` höchstens etwa 24 Zeichen: Bei 360 px schneidet das Auswahlfeld längere ab
  (Prüfung als Lernende).
- Eine Challenge mit Sensoren, die die Seite noch nicht hatte, nennt diese Sensoren auf der Seite („Oben oder
  unten?“ braucht „Wand links?“).
- Die Werkstatt sagt „Liste“ für die Werkzeugkiste und „Rätsel“ für die Spielfelder einer Challenge; die Seiten nennen
  beide Wörter.
- „Programm“ erst ab der Seite `bloecke` (dort definiert); in Kapitel 1 „Ablauf“, „Anleitung“ oder „Sequenz“.
- Ein Bildtitel (`title` in `scripts/kiko-bilder.json`) verrät keine Antwort; er steht im SVG.
- Die Startzahl eines Blocks „wiederhole … mal“ in der Werkstatt ist 3: Eine Challenge mit Zählschleife braucht eine
  andere Zahl.
- Die Werkstatt hat keinen Knopf „Prüfen“: Eine Build-Challenge ist geschafft, sobald nach „Start“ „Geschafft!“
  erscheint. Die Schritte auf der Seite sagen nur „Start“.
- Eine Übung zeigt alles, was sie braucht, selbst; nie „im Bild oben“ (die Abschnitte stehen am Desktop auf eigenen
  Schritten).
- Eine Zuordnung, deren linke Seite die Liste darüber wörtlich wiederholt, ist nur Abhaken: links eine Situation,
  rechts die Form oder der Begriff.
- Eine Übung zu Verschachtelung braucht vorher auf der Seite ein Bild mit Kästen ineinander.
- Kein Inline-Code mit Backticks in Texten (der Build lehnt ihn ab): Python-Namen in Anführungszeichen,
  „vorwaerts()“ bzw. “forward()”, oder in einer Tabelle.
- Ein Wert mit „: “ (Doppelpunkt und Leerzeichen) steht in Anführungszeichen, sonst bricht das YAML.
- Die Werkstatt meldet fehlende Klammern als Fehler („Hinter wand_voraus fehlen die Klammern“), echtes Python nicht:
  Eine Aufgabe zu Python-Fallen sagt, ob sie die Werkstatt oder echtes Python meint.
- Jede Zelle einer Tabelle braucht beide Sprachen, auch Zahlen: `{ de: "3", en: "3" }`.
- Ein Wert mit „ #“ (Leerzeichen und Raute) steht in Anführungszeichen, sonst schneidet YAML den Rest als Kommentar ab.
  Kommentarzeilen im Code-Bild sind grau und kursiv.
- Bei 360 px ist eine Übung nur 263 px breit: Code-Bilder höchstens etwa 300 px (Zeilen bis 27 Zeichen), Tabellen in
  `material` mit kurzen Spaltenköpfen („Nr.“, „Zeile“, „Feld“, „Blick“, Erklärung in der Bildunterschrift), lange
  Wörter mit weichem Trennstrich (U+00AD). Geprüft mit einem Skript, das `scrollWidth > clientWidth` misst.
- Darstellen heißt zeichnen: Auf `struktogramm` und `programmablaufplan` ordnen Lernende die Kästen bzw. Symbole in
  der Reihenfolge, in der sie sie zeichnen (`ordering`), nicht nur Diagramme auswählen.
- Fachprüfung 9-10: Werkstatt ≠ Python (fehlende Klammern meldet nur die Werkstatt); Python überspringt Kommentare
  (nicht „Kiko“); Python erlaubt Umlaute, die Befehle heißen nur ohne; ein Test, der scheitert, zeigt, dass und in
  welchem Fall es einen Fehler gibt, nicht wo; Unterprogramm in Python „Funktion“; Vergleich in Python mit ==; die
  Bedingung einer solange-Schleife wird einmal öfter geprüft, als der Rumpf läuft; EN Datentypen integer, real
  number, string, Boolean; EN Schleifenbegrenzung im Bild „End of repeat“.
- Die Seite mischt die Optionen nicht: Die richtige Antwort steht nie immer an erster Stelle (Lernenden-Prüfung 9-10:
  22 von 35 standen vorn). Beim Schreiben die Stelle wechseln.
- „Wie es weitergeht“ kündigt die nächste Seite kurz an und wiederholt nicht ihren Chat; jeder Chat-Einstieg steht
  für sich.
- Wörter der Werkstatt (Stand 28d1673): Textansicht „Dein Programm (Python)“, Testen „Mit welchem Rätsel testest
  du?“, Stift „stift_hoch()“/„stift_runter()“, Werte „True“/„False“. Die Kinder heißen einmal auf `algorithmus`
  (Ali, Jona, Selin, Mia, Tom, Ben, Lea); die 9b ist die 7b von früher (gesagt auf `struktogramm`).

