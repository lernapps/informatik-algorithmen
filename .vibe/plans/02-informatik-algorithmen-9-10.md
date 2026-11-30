---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 9 }
---

# Increment: informatik-algorithmen-9-10

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-11-30. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klassen 9 und 10 schreiben Kikos Programme als Struktogramm, Programmablaufplan, Pseudocode und Python-Text, führen sie von Hand aus, ändern und testen fremden Quelltext und strukturieren Programme mit Variablen, Unterprogrammen und Parametern. Gebaut wird in der Werkstatt `coding`, der Explainer erklärt und übt das Lesen und Deuten.

## Key decisions

- Branch `increment/9-10` statt `increment/02-…` (Vorgabe des Orchestrators und der Epic-Regeln).
- app-templates ^0.33.0 direkt installiert (Orchestrator, Nachtrag 6); tooling 0.20.7 bringt intern noch 0.32.3 mit.
- Kein `scope`, wie in Version 1: kein `open-task`, keine Vorlage der Lehrkraft.
- Diagramme (Struktogramm DIN 66261, PAP DIN 66001) als statische SVGs aus `scripts/kiko-bilder.json`, Layout nach `coding` (`src/ui/views/struktogramm.ts`, `pap.ts`); Pseudocode und Python als `code`-Block je Sprache.
- Geändert in Code: Pseudocode und Python als Bild (`als: pseudocode` / `als: python` in `scripts/kiko-bilder.json`, Zeilen mit Nummern wie in der Werkstatt, alt mit allen Zeilen und Einrückstufen), weil der Block `code` nur einen Text für alle Sprachen kennt (an den Orchestrator gemeldet).
- Musterseite `struktogramm` angenommen (Orchestrator, 2026-11-30): „Musterseite `struktogramm` ist angenommen; die übrigen 11 Seiten folgen diesem Muster.“

## Notes

- Strang `informatik/algorithmen`, Stufe 9-10. Kapitel und Bausteine (Vorgabe Orchestrator, Reihenfolge nach `requires`):
  - Kapitel 3 `darstellen` „Algorithmen aufschreiben“: `struktogramm`, `programmablaufplan`, `pseudocode`, `darstellungen-ueberfuehren`.
  - Kapitel 4 `text` „Von Blöcken zu Text“: `textbasierte-programmierung`, `algorithmus-ausfuehren`, `quelltext-aendern`, `programm-testen`.
  - Kapitel 5 `variablen` „Variablen und Unterprogramme“: Recap-Seite (`informatik/datentypen`, `informatik/rechnen-und-vergleichen`, `informatik/logische-verknuepfungen`, veröffentlicht in `informatik-tabellen`, Kapitel `werte`), dann `variable`, `unterprogramme`, `parameter`.
- Voraussetzungen außerhalb des Strangs: nur `variable` → `datentypen`; die Recap-Seite nennt dazu Rechnen/Vergleichen und UND/ODER/NICHT, weil `coding` sie in variable-3 und tabelle-2 nutzt.
- Didaktik: dieselbe Kiko-Aufgabe in allen Ansichten nebeneinander (Blöcke, Struktogramm, PAP, Pseudocode, Python). Der Explainer übt Lesen und Deuten (Pflichtübung je Seite: Frage oder `generated` mit Diagramm/Code als `material`); Bauen und Übersetzen in der Werkstatt.
- Werkstatt `coding` (Stand 28d1673): Aufgaben struktogramm-1/2, pap-1/2, pseudocode-1/2, ueberfuehren-1/2/3, text-1/2, aendern-1/2, vorhersage-1/2/3, tabelle-1/2, testen-1/2, variable-1/2/3, unterprogramm-1, parameter-1/2; Schema mit `vorlage` (struktogramm, pap, pseudocode, text), Prüfungen `wie-vorlage`, `hoechstens-geaendert:n`, `testfall-findet-fehler`, `zaehlt-felder`, `wert:`, `unterprogramm:`; Ansicht `text` (Python-Teilmenge, Befehle `vorwaerts()`/`forward()`, `wand_voraus()`/`wall_ahead()` …); Pseudocode-Schlüsselwörter groß (WIEDERHOLE n MAL … ENDE WIEDERHOLE, SOLANGE … TUE, WENN … DANN … SONST, BEFEHL name(…)).
- Geschichte: Klasse 9b (alle 14), dieselben Kinder, Frau Berg Klassenlehrerin und Informatik (Nachtrag 7), Klassenchat als Text.
- Kernbegriffe nach fachlicher Prüfung (Planphase, Nachtrag 5/6):
  - Darstellungsform (EN representation); überführen behält Reihenfolge, Schachtelung, Bedingungen; nur strukturierte PAPs.
  - Struktogramm „auch Nassi-Shneiderman-Diagramm, genormt in DIN 66261“; Strukturblock; keine Pfeile, von oben nach unten.
    EN „structogram (Nassi-Shneiderman diagram)“, einmal ehrlich: in England wenig üblich.
  - PAP (auch Flussdiagramm), DIN 66001: Grenzstelle (Start/Ende), Operation, Verzweigung (ja/nein beschriftet), Pfeile
    immer mit Spitze, Schleifenbegrenzung, Unterprogramm (doppelte Seitenlinien). Rückpfeil vor die Raute. Raute fragt
    genau die solange-Bedingung; umgedrehte Form in Übungen akzeptieren. „Beides ist richtig“ zur Zählschleife.
  - Pseudocode: keine Norm, feste Wörter durchhalten; groß wie in coding, klein erlaubt; NICHT/UND/ODER; Zuweisung ←.
  - Quelltext („auch Programmcode genannt“), Einrückung (4 Leerzeichen, in Python Teil des Programms), Kommentar (`#`,
    sagt wozu; auskommentieren). Python-Fallen: `()` beim Aufruf, `if wand_voraus:` ohne `()` immer wahr, Doppelpunkt,
    `True` groß, keine Umlaute in Namen.
  - Von Hand ausführen; Tabelle „Ablaufverfolgung“ wie in coding, einmal „(auch Trace-Tabelle oder Schreibtischtest)“
    (Orchestrator, Checkpoint Plan); EN trace table; Spalte „Programmzeile“
    statt „Zeile“ (Konflikt mit Spielfeld-Zeile); Schleifenkopf wird einmal öfter geprüft als der Rumpf läuft.
  - Testfall = Spielfeld + vorher aufgeschriebenes erwartetes Ergebnis; Grenzfall (auch Randfall) = gültig, aber am Rand
    (Länge 0). EN test case, boundary data/test; normal vs. boundary.
  - Variable = Kiste mit Name und genau einem Wert (Grenzen der Metapher als Merke); Wertzuweisung „bekommt den Wert“,
    rechts zuerst; `=` ist keine Gleichung; ← und `=` bedeuten dasselbe; Vergleich `==`. Datentyp-Rückbezug (Sensoren
    liefern Wahrheitswert).
  - Unterprogramm (Python: Funktion; Java: Methode) = „neuer Befehl, den du Kiko beibringst“; definieren, aufrufen;
    `def` allein tut nichts. EN subroutine (procedure/function), COMMAND der Werkstatt, in England PROCEDURE.
  - Parameter = Platzhalter in der Definition; „der Wert beim Aufruf“, „(Argument)“ einmal; EN parameter und argument.
  - Fußgesteuerte Schleife nur als Merke („in manchen Büchern unten“), ohne „until“ im Englischen.
- Quellen: Lernlandkarte (gelesen 2026-11-30), GI-Bildungsstandards 2025 AL-5 bis AL-8, DIN 66261 und DIN 66001 nur über `coding` (Normtexte nicht frei lesbar, ungeprüft), Werkstatt-Quellcode lernapps/coding (MIT, Inhalte CC BY 4.0), Regeln des Epics mit Nachträgen 1–7.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Gut, weiter zum Plan. 1. Ja: algorithmus-ausfuehren mit vorhersage-1/2/3, tabelle-1/2 auf der Seite variable. 2. Ja, folge coding (Schlüsselwörter groß); einmal sagen, dass man Pseudocode auch klein schreiben darf. 3. Ja: „structogram (Nassi-Shneiderman diagram)“ beim ersten Auftreten, „flowchart“ für PAP. 4. Ja, eigene Kopien mit back.url und Herkunft, geprüft mit dem neuen Prüfskript (Musterlösung und abgeleitete falsche Lösungen). lernapps check mit 0.33.0 früh laufen lassen.

### Answers

- Umfang: „Kapitel 3 „Algorithmen aufschreiben“ (struktogramm, programmablaufplan, pseudocode, darstellungen-ueberfuehren), 4 „Von Blöcken zu Text“ (textbasierte-programmierung, algorithmus-ausfuehren, quelltext-aendern, programm-testen), 5 „Variablen und Unterprogramme“ (variable, unterprogramme, parameter).“
- Klasse: „Klasse 9b (alle 14, Bild informatik-datenbanken/src/images/klasse-9b.svg).“
- Didaktik: „Der Explainer erklärt und übt im Lesen/Deuten (Pflichtübung je Seite); Bauen in der Werkstatt.“
- Wiederholung: „per recap von #494 (datentypen, rechnen-und-vergleichen, logische-verknuepfungen – veröffentlicht, verlinken).“
- Neu: „Aufträge, die etwas Neues verlangen, in nummerierten Schritten (was tun, wann „Start“/„Prüfen“).“
- Werkzeug: „app-templates ^0.33.0, lernapps update.“

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: Keine neue Komponente und keine interaktive Übung; die neuen Diagramme (Struktogramm, PAP) übernehmen das Aussehen der Werkstatt coding.) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja, so bauen; Musterseite struktogramm. coding nennt die Tabelle „Ablaufverfolgung“: als Hauptwort, einmal „(auch Trace-Tabelle oder Schreibtischtest)“; en „trace table“. app-templates 0.33.1 gern gleich heben.

### Content method

**Aufbau** wie im Content-Guide: je Baustein eine Seite mit `einstieg` (Chat der 9b, erste Aufgabe), `idee`
(Erklärung, Definitionen, Merke), `ausprobieren` (Werkstatt-Aufträge in nummerierten Schritten, Unplugged wo sinnvoll),
`uebung` (mindestens 4 Übungen, höchstens die Hälfte zum Ankreuzen), `weiter`. Keine eigenen Komponenten.

**Neu für die Bildquelle** (`scripts/kiko-bilder.ts`): `als: struktogramm` und `als: pap` für Programme, Layout
portiert aus `coding` (`src/ui/views/struktogramm.ts`, `pap.ts`, MIT, Herkunft im Dateikopf), je Sprache eine Datei,
weil die Kästen Wörter enthalten. Variablen (`set`, `var`, `cmp`, `arith`) und Unterprogramme (`procs`, `call`) im
Programm-IR wie in `coding`. Pseudocode und Python als `code`-Block (`language: plaintext` bzw. `python`) mit `{ de, en }`
— Text wie in der Werkstatt (`pseudocode.ts`, `text.ts`). Lernaktion der Diagramme: Lernende lesen ein Diagramm und
sagen voraus, was Kiko tut (Feld A–D), oder ordnen es dem passenden Programm zu; die Seite erklärt vor der ersten
Aufgabe jedes Symbol (Kasten, Balken, Dreieck; Oval, Rechteck, Raute, Schleifenbegrenzung; Pfeil).

**Neue Muster** (in den Content-Guide, mit Beispiel):
- *Welche Darstellung passt?* · darstellen/überführen · `single-choice`, `material`: ein Programm in einer Ansicht,
  Optionen A–C als Bilder in `material` (Struktogramm/PAP) bzw. als Codezeilen; falsche Optionen: Schleife um eine
  Anweisung zu weit, ja/nein vertauscht, Bedingung umgedreht.
- *Zeilen ordnen* · Pseudocode/Python · `ordering` mit Codezeilen (einschließlich ENDE-Zeilen).
- *Spur zählen* · von Hand ausführen · `generated` (z. B. Zahl der Schleifendurchläufe, Wert einer Variablen nach n
  Durchläufen, wie oft ein Unterprogramm aufgerufen wird); Fehler ±1, Rumpf einmal, Startwert vergessen.
- *Testfall wählen* · testen · `multiple-choice`: Welche Spielfelder finden den Fehler?
- Weiter wie bisher: Wo endet Kiko? (A–D), Zuordnen (`matching`, rechts ≤ 24 Zeichen), Beurteilen (`true-false`).

**Je Seite** (Einstieg · Übungen · Werkstatt; Geschichte: 9b baut für den Tag der offenen Tür eine Kiko-Station):
- `darstellen/struktogramm`: Plakat soll zeigen, was Kikos Programm tut, ohne Blöcke · Wo endet Kiko? nach
  Struktogramm (A–D), Strukturblock ↔ Bedeutung, Welches Struktogramm passt?, generated Durchläufe zählen ·
  struktogramm-1 (Vorhersage: welches passt), struktogramm-2 (nach Struktogramm bauen).
- `darstellen/programmablaufplan`: Lea mag Pfeile lieber · PAP-Symbol ↔ Bedeutung, Welcher PAP passt?, Wo endet
  Kiko? nach PAP, true-false Schleife als Rückpfeil · pap-1, pap-2.
- `darstellen/pseudocode`: Ben will tippen statt zeichnen · Zeilen ordnen, Welcher Pseudocode passt?, number
  (welche Zeile läuft wie oft), true-false klein schreiben erlaubt · pseudocode-1, pseudocode-2.
- `darstellen/darstellungen-ueberfuehren`: ein Programm, vier Plakate · Ansicht ↔ Ansicht (matching),
  Welches Struktogramm passt zum PAP?, Welcher Pseudocode passt zum Struktogramm?, true-false · ueberfuehren-1, -2.
- `text/textbasierte-programmierung`: Ali tippt schneller, als er zieht · Welcher Text passt zu den Blöcken?, Zeilen
  ordnen (Einrückung), number (Zeilen im Schleifenrumpf), true-false Einrückung zählt · text-1, text-2,
  ueberfuehren-3.
- `text/algorithmus-ausfuehren`: Mia spielt Kiko mit dem Ausdruck · Spurtabelle (Zeile, Feld, Blick) als `table`,
  generated (Feld nach n Schritten / Durchläufe), Wo endet Kiko? nach Python-Text, ordering der Felder ·
  vorhersage-1, -2, -3.
- `text/quelltext-aendern`: Toms Programm vom letzten Jahr · Welche Zeile ändern?, Kommentar ↔ Zeile, number (wie
  viele Zeilen ändern), true-false Kommentar wird nicht ausgeführt · aendern-1, aendern-2.
- `text/programm-testen`: Programm klappt nur auf einem Spielfeld · Welche Testfälle finden den Fehler?
  (multiple-choice mit Spielfeldern), Testfall ↔ Zweck, true-false ein Test genügt, single-choice Grenzfall ·
  testen-1, testen-2.
- `variablen/das-brauchst-du` (Recap): datentypen, rechnen-und-vergleichen, logische-verknuepfungen mit Links auf
  `informatik-tabellen` (`/informatik-tabellen/werte/…`), zwei kurze Selbstfragen.
- `variablen/variable`: Kiko soll Schritte zählen · Wert nach der Schleife (generated), Wertetabelle (table +
  number), Wertzuweisung lesen (single-choice „=“ ist keine Gleichung), Datentyp ↔ Wert · variable-1/2/3,
  tabelle-1/2.
- `variablen/unterprogramme`: dreimal dasselbe Quadrat · Wie oft wird aufgerufen? (generated), Was zeichnet das
  Programm? (single-choice mit Bild), Definition ↔ Aufruf, true-false Definition allein tut nichts · unterprogramm-1.
- `variablen/parameter`: Gänge verschieden lang · Was tut `gang(3)`? (generated), Parameter ↔ Wert beim Aufruf,
  single-choice falscher Aufruf, true-false · parameter-1, parameter-2. Rückblick auf die ganze App.

**Challenges**: Kopien der `coding`-Aufgaben (`src/data/challenges/<id>.json`, Lösungen `src/data/solutions/<id>.json`,
Stand 28d1673) unter neuer id `kiko-<id>` mit `back.url` auf die Seite und `back.label` „Zurück zur Seite „…““;
Herkunft im Content-Guide. Je Bau-Aufgabe 2–3 abgeleitete falsche Lösungen (ein Schritt zu viel, Vergleich ±1,
links↔rechts, Schleife falsch geschachtelt, Parameter fest statt variabel), Vorhersagen ohne. Prüfskript-Kopie auf
5fe1448f. Werkstatt-Aufträge auf der Seite in nummerierten Schritten (öffnen, lesen, bauen, „Start“, „Prüfen“).

**Wiederholung**: nur `variablen/das-brauchst-du`; sonst setzen alle Seiten Kapitel 1–2 der App voraus (verlinkt).
**Selbsteinschätzung** je neuem Kapitel, 2–3 nicht ratbare Übungen je Seite.
**Einleitung** in `app.yaml` auf Klasse 7 bis 10 und die 9b erweitern (Nachtrag 6).

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite darstellen/struktogramm (struktogramm) de/en: Struktogramm-Bilder (Layout nach coding), Challenges struktogramm-1/2 als Kopien mit back.url, Prüfskript-Kopie 5fe1448f; Übungen; Kapitel 3 und Einleitung in app.yaml (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Seite darstellen/programmablaufplan (programmablaufplan): PAP-Bilder nach DIN 66001, Challenges pap-1/2 (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Seite darstellen/pseudocode (pseudocode): Pseudocode als code-Block de/en, Hinweis klein schreiben erlaubt, Challenges pseudocode-1/2 (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Seite darstellen/darstellungen-ueberfuehren (darstellungen-ueberfuehren): dieselbe Aufgabe in vier Ansichten, Challenges ueberfuehren-1/2 (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Seite text/textbasierte-programmierung (textbasierte-programmierung): Python-Teilmenge, Challenges text-1/2, ueberfuehren-3 (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Seite text/algorithmus-ausfuehren (algorithmus-ausfuehren): Spur von Kikos Zustand, Challenges vorhersage-1/2/3 (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Seite text/quelltext-aendern (quelltext-aendern): lesen, kommentieren, ändern, Challenges aendern-1/2 (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Seite text/programm-testen (programm-testen): Testfälle und Grenzfälle, Challenges testen-1/2 (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Recap-Seite variablen/das-brauchst-du (datentypen, rechnen-und-vergleichen, logische-verknuepfungen aus informatik-tabellen, verlinkt) (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Seite variablen/variable (variable): Kiste, Wertzuweisung, Wertetabelle, Challenges variable-1/2/3, tabelle-1/2 (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Seite variablen/unterprogramme (unterprogramme): BEFEHL/def, aufrufen, Challenge unterprogramm-1 (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
- [x] Seite variablen/parameter (parameter): Parameter übergeben, Challenges parameter-1/2; Rückblick auf die App (kein Sub-Agent: gemeinsame Bild- und Challenge-Quelle)
<!-- tasks: slices (12 added): one per competency, as written in Plan -->
- [x] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
      Creator: Musterseite struktogramm ist angenommen; die übrigen 11 Seiten folgen diesem Muster. In coding gibt es tatsächlich kein „Prüfen“, gut korrigiert.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Inkrement 9-10 ist veröffentlicht (Mensch: „Mach Informatik fertig“), PR #4 gemergt (f5054bb), Katalog auf Klassen 7–10 (lernapps/apps#1057).
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Katalogeintrag auf Klassen 7–10 hat der Orchestrator gemacht (lernapps/apps#1057)) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Plan kommt nach Vorgabe des Orchestrators als eigener PR (nur .vibe/), nicht direkt auf main) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Katalog-PR hat der Orchestrator geöffnet (lernapps/apps#1057)) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Katalog auf Klassen 7–10 (lernapps/apps#1057). #495 ist damit komplett.
- [x] (skipped: Plan geht als eigener PR (nur .vibe/), nicht auf main) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

### Phases reached

Commit; Checkpoints Recherche, Plan, Musterseite und Veröffentlichen bestanden; veröffentlicht (PR #4 squash-gemergt, f5054bb), Katalog auf Klasse 7–10 (durch den Orchestrator).

### Creator turns after the plan

2, beide über den Orchestrator: Musterseite `struktogramm` angenommen („die übrigen 11 Seiten folgen diesem Muster“); Veröffentlichen freigegeben. Dazwischen keine Rückfragen.

### Where I had to guess

- Der Block `code` kennt keinen Text je Sprache: Pseudocode und Python als Bilder mit Zeilennummern und vollständigem alt (Plan sah `code`-Blöcke vor; an app-templates gemeldet).
- Test-Challenges (`testfall-findet-fehler`) ohne Musterlösung, im Prüfskript wie Vorhersagen behandelt (Regel nannte nur Vorhersagen).
- Abweichungen vom Layout aus coding: Balken im Struktogramm getönt, „ja“/„nein“ außen an der Raute (nach der Lernenden-Prüfung der Musterseite).
- Recap-Seite mit einer Übung (erlaubt bis zwei), nicht Teil der Selbsteinschätzung.
- Tabellen in Übungen mit kurzen Spaltenköpfen und Feldern als (Spalte|Zeile), damit sie bei 360 px passen.
- Die Reihenfolge der Optionen mischt die Seite nicht: richtige Antworten von Hand an wechselnde Stellen gesetzt (Befund der Lernenden-Prüfung, 20 Fragen in allen Kapiteln).
- Zwei Prüfer am Ende: Fachprüfung (16 Befunde) und Lernende über die ganze App (rund 30 Befunde), alle behoben oder an coding/app-templates gemeldet (coding#26, app-templates#245).
