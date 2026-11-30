---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: explore
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: {}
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
- Diagramme (Struktogramm DIN 66261, PAP DIN 66001) als statische SVGs aus `scripts/kiko-bilder.json`, Layout nach `coding` (`src/ui/views/struktogramm.ts`, `pap.ts`); Pseudocode und Python als `code`-Block je Sprache.

## Notes

- Strang `informatik/algorithmen`, Stufe 9-10. Kapitel und Bausteine (Vorgabe Orchestrator, Reihenfolge nach `requires`):
  - Kapitel 3 `darstellen` „Algorithmen aufschreiben“: `struktogramm`, `programmablaufplan`, `pseudocode`, `darstellungen-ueberfuehren`.
  - Kapitel 4 `text` „Von Blöcken zu Text“: `textbasierte-programmierung`, `algorithmus-ausfuehren`, `quelltext-aendern`, `programm-testen`.
  - Kapitel 5 `variablen` „Variablen und Unterprogramme“: Recap-Seite (`informatik/datentypen`, `informatik/rechnen-und-vergleichen`, `informatik/logische-verknuepfungen`, veröffentlicht in `informatik-tabellen`, Kapitel `werte`), dann `variable`, `unterprogramme`, `parameter`.
- Voraussetzungen außerhalb des Strangs: nur `variable` → `datentypen`; die Recap-Seite nennt dazu Rechnen/Vergleichen und UND/ODER/NICHT, weil `coding` sie in variable-3 und tabelle-2 nutzt.
- Didaktik: dieselbe Kiko-Aufgabe in allen Ansichten nebeneinander (Blöcke, Struktogramm, PAP, Pseudocode, Python). Der Explainer übt Lesen und Deuten (Pflichtübung je Seite: Frage oder `generated` mit Diagramm/Code als `material`); Bauen und Übersetzen in der Werkstatt.
- Werkstatt `coding` (Stand 28d1673): Aufgaben struktogramm-1/2, pap-1/2, pseudocode-1/2, ueberfuehren-1/2/3, text-1/2, aendern-1/2, vorhersage-1/2/3, tabelle-1/2, testen-1/2, variable-1/2/3, unterprogramm-1, parameter-1/2; Schema mit `vorlage` (struktogramm, pap, pseudocode, text), Prüfungen `wie-vorlage`, `hoechstens-geaendert:n`, `testfall-findet-fehler`, `zaehlt-felder`, `wert:`, `unterprogramm:`; Ansicht `text` (Python-Teilmenge, Befehle `vorwaerts()`/`forward()`, `wand_voraus()`/`wall_ahead()` …); Pseudocode-Schlüsselwörter groß (WIEDERHOLE n MAL … ENDE WIEDERHOLE, SOLANGE … TUE, WENN … DANN … SONST, BEFEHL name(…)).
- Geschichte: Klasse 9b (alle 14), dieselben Kinder, Frau Berg Klassenlehrerin und Informatik (Nachtrag 7), Klassenchat als Text.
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
- [ ] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.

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

- [ ] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [ ] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [ ] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

<!-- One line each: the guide's patterns, figures and components used, and where; anything new, what it does and
cannot. Something new goes into the guide in the slice that adds it. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [ ] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [ ] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [ ] Load skill `lernapps-explainer` and the content guide.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
<!-- tasks: slices: one per competency, as written in Plan -->
- [ ] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
- [ ] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [ ] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [ ] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->
