// Die Challenges für die Programmierwerkstatt: Prüfskript v1 mit Musterlösung, Version, Links in den Seiten
// (scripts/challenges.ts sagt, was genau geprüft wird).
import { expect, test } from "vite-plus/test";
import { check } from "../scripts/challenges.ts";

// Das Prüfskript läuft je Challenge und falscher Lösung einmal (über 80 Läufe): mehr Zeit als die üblichen 5 Sekunden.
test(
  "jede Challenge besteht das Prüfskript mit Musterlösung, alle Werkstatt-Links stimmen",
  { timeout: 120_000 },
  () => {
    expect(check()).toEqual([]);
  },
);
