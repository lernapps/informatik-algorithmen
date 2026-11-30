/// <reference types="node" />
// Die Ansichten eines Programms als Text und als SVG: Struktogramm (DIN 66261), Programmablaufplan (DIN 66001),
// Pseudocode und Python-Text, so wie die Programmierwerkstatt sie zeigt.
//
// Portiert aus lernapps/coding (https://github.com/lernapps/coding, Stand 28d1673, MIT, © 2026 Oliver Jägle):
// src/ui/views/words.ts, struktogramm.ts, pap.ts, pseudocode.ts, ProgramView.vue (Zeichnen der Formen) und print()
// aus src/core/text.ts. Die Layout-Rechnung ist unverändert übernommen; die Wörter stehen aus src/messages/{de,en}.json
// hier. Ändert coding seine Ansichten, wird diese Datei nachgezogen.

export type Lang = "de" | "en";
export type Expr =
  | { e: "num"; value: number }
  | { e: "empty" }
  | { e: "var"; name: string }
  | { e: "sense"; name: string; args?: Expr[] }
  | { e: "not"; a: Expr }
  | { e: "and" | "or"; a: Expr; b: Expr }
  | { e: "cmp"; op: "<" | "<=" | "=" | "!=" | ">=" | ">"; a: Expr; b: Expr }
  | { e: "arith"; op: "+" | "-" | "*" | "/" | "%"; a: Expr; b: Expr };
export type Stmt =
  | { s: "cmd"; name: string; args?: Expr[] }
  | { s: "repeat"; times: Expr; body: Stmt[]; counter?: string }
  | { s: "while"; cond: Expr; body: Stmt[] }
  | { s: "if"; cond: Expr; then: Stmt[]; else?: Stmt[] }
  | { s: "set"; name: string; value: Expr }
  | { s: "call"; name: string; args?: Expr[] };
export type Program = { main: Stmt[]; procs?: { name: string; params: string[]; body: Stmt[] }[] };

/** Die Wörter der Blöcke und Ansichten (coding: src/messages/{de,en}.json). */
const T: Record<Lang, Record<string, string>> = {
  de: {
    "block-vorwaerts": "gehe vorwärts",
    "block-links": "drehe dich nach links",
    "block-rechts": "drehe dich nach rechts",
    "block-wiederhole": "wiederhole %1 mal",
    "block-nicht": "nicht %1",
    "block-wand-voraus": "Wand voraus?",
    "block-wand-links": "Wand links?",
    "block-wand-rechts": "Wand rechts?",
    "block-am-ziel": "am Ziel?",
    "block-weg-frei": "Weg frei?",
    "block-gehe": "gehe %1 Pixel",
    "block-drehe-links-um": "drehe dich um %1 Grad nach links",
    "block-drehe-rechts-um": "drehe dich um %1 Grad nach rechts",
    "block-stift-hoch": "Stift hoch",
    "block-stift-runter": "Stift runter",
    "view-and": "und",
    "view-or": "oder",
    "view-while": "solange {cond}",
    "view-yes": "ja",
    "view-no": "nein",
    "view-start": "Start",
    "view-end": "Ende",
    "view-loop-end": "Ende der Wiederholung",
    "kw-repeat": "WIEDERHOLE {n} MAL",
    "kw-end-repeat": "ENDE WIEDERHOLE",
    "kw-while": "SOLANGE {cond} TUE",
    "kw-end-while": "ENDE SOLANGE",
    "kw-if": "WENN {cond} DANN",
    "kw-else": "SONST",
    "kw-end-if": "ENDE WENN",
    "kw-command": "BEFEHL {name}({params})",
    "kw-end-command": "ENDE BEFEHL",
  },
  en: {
    "block-vorwaerts": "move forward",
    "block-links": "turn left",
    "block-rechts": "turn right",
    "block-wiederhole": "repeat %1 times",
    "block-nicht": "not %1",
    "block-wand-voraus": "wall ahead?",
    "block-wand-links": "wall on the left?",
    "block-wand-rechts": "wall on the right?",
    "block-am-ziel": "at the goal?",
    "block-weg-frei": "way ahead clear?",
    "block-gehe": "move %1 pixels",
    "block-drehe-links-um": "turn left by %1 degrees",
    "block-drehe-rechts-um": "turn right by %1 degrees",
    "block-stift-hoch": "pen up",
    "block-stift-runter": "pen down",
    "view-and": "and",
    "view-or": "or",
    "view-while": "while {cond}",
    "view-yes": "yes",
    "view-no": "no",
    "view-start": "Start",
    "view-end": "End",
    "view-loop-end": "End of repeat",
    "kw-repeat": "REPEAT {n} TIMES",
    "kw-end-repeat": "END REPEAT",
    "kw-while": "WHILE {cond} DO",
    "kw-end-while": "END WHILE",
    "kw-if": "IF {cond} THEN",
    "kw-else": "ELSE",
    "kw-end-if": "END IF",
    "kw-command": "COMMAND {name}({params})",
    "kw-end-command": "END COMMAND",
  },
};

/** Die Namen der Befehle und Fragen im Python-Text (coding: NAMES in src/core/text.ts). */
const NAMES: Record<string, Record<Lang, string>> = {
  vorwaerts: { de: "vorwaerts", en: "forward" },
  links: { de: "links", en: "left" },
  rechts: { de: "rechts", en: "right" },
  "wand-voraus": { de: "wand_voraus", en: "wall_ahead" },
  "wand-links": { de: "wand_links", en: "wall_left" },
  "wand-rechts": { de: "wand_rechts", en: "wall_right" },
  "am-ziel": { de: "am_ziel", en: "at_goal" },
  "weg-frei": { de: "weg_frei", en: "path_clear" },
  gehe: { de: "gehe", en: "move" },
  "drehe-links-um": { de: "drehe_links", en: "turn_left" },
  "drehe-rechts-um": { de: "drehe_rechts", en: "turn_right" },
  "stift-hoch": { de: "stift_hoch", en: "pen_up" },
  "stift-runter": { de: "stift_runter", en: "pen_down" },
};

export interface Words {
  stmt: (s: Stmt) => string;
  expr: (e: Expr | undefined, question?: boolean) => string;
  t: (key: string, params?: Record<string, string | number>) => string;
}

export function words(lang: Lang): Words {
  const table = T[lang];
  const t = (key: string, params: Record<string, string | number> = {}): string =>
    (table[key] ?? key).replace(/\{(\w+)\}/g, (m, name: string) => (name in params ? String(params[name]) : m));
  const block = (id: string, value = ""): string => {
    const text = table[`block-${id}`];
    return text !== undefined ? text.replace("%1", value) : value === "" ? id : `${id} ${value}`;
  };
  const expr = (e: Expr | undefined, question = true): string => {
    if (e === undefined) return "?";
    switch (e.e) {
      case "num":
        return String(e.value);
      case "var":
        return e.name;
      case "sense": {
        const text = block(e.name);
        return question ? text : text.replace(/\?$/, "");
      }
      case "not":
        return block("nicht", expr(e.a, question));
      case "and":
      case "or":
        return `${expr(e.a, question)} ${t(`view-${e.e}`)} ${expr(e.b, question)}`;
      case "cmp":
        return `${expr(e.a)} ${e.op === "!=" ? "≠" : e.op === "<=" ? "≤" : e.op === ">=" ? "≥" : e.op} ${expr(e.b)}`;
      case "arith":
        return `${expr(e.a)} ${e.op === "*" ? "·" : e.op === "/" ? ":" : e.op} ${expr(e.b)}`;
      default:
        return "?";
    }
  };
  const stmt = (s: Stmt): string => {
    switch (s.s) {
      case "cmd":
        return block(s.name, expr(s.args?.[0]));
      case "repeat":
        return block("wiederhole", expr(s.times));
      case "while":
        return t("view-while", { cond: expr(s.cond, false) });
      case "if":
        return expr(s.cond);
      case "set":
        return `${s.name} ← ${expr(s.value)}`;
      case "call":
        return `${s.name}(${(s.args ?? []).map((a) => expr(a)).join(", ")})`;
    }
  };
  return { stmt, expr, t };
}

// Pseudocode und Python ---------------------------------------------------------------------------------------

/** Pseudocode: eine Zeile je Anweisung, zwei Leerzeichen je Ebene eingerückt (coding: pseudocode.ts). */
export function pseudocode(program: Program, lang: Lang): string {
  const w = words(lang);
  const out: string[] = [];
  const push = (text: string, depth: number): void => {
    out.push(`${"  ".repeat(depth)}${text}`);
  };
  const body = (stmts: readonly Stmt[], depth: number): void => {
    for (const s of stmts) {
      if (s.s === "repeat") {
        push(w.t("kw-repeat", { n: w.expr(s.times) }), depth);
        body(s.body, depth + 1);
        push(w.t("kw-end-repeat"), depth);
      } else if (s.s === "while") {
        push(w.t("kw-while", { cond: w.expr(s.cond, false) }), depth);
        body(s.body, depth + 1);
        push(w.t("kw-end-while"), depth);
      } else if (s.s === "if") {
        push(w.t("kw-if", { cond: w.expr(s.cond, false) }), depth);
        body(s.then, depth + 1);
        if (s.else !== undefined) {
          push(w.t("kw-else"), depth);
          body(s.else, depth + 1);
        }
        push(w.t("kw-end-if"), depth);
      } else push(w.stmt(s), depth);
    }
  };
  for (const p of program.procs ?? []) {
    push(w.t("kw-command", { name: p.name, params: p.params.join(", ") }), 0);
    body(p.body, 1);
    push(w.t("kw-end-command"), 0);
  }
  body(program.main, 0);
  return out.join("\n");
}

/** Python-Text wie in der Werkstatt (coding: print() in src/core/text.ts), vier Leerzeichen je Ebene. */
export function python(program: Program, lang: Lang): string {
  const out: string[] = [];
  const name = (n: string): string => NAMES[n]?.[lang] ?? n;
  const taken = new Set<string>();
  const collect = (e: Expr): void => {
    if (e.e === "var") taken.add(e.name);
    if ("a" in e) collect(e.a);
    if ("b" in e) collect(e.b);
  };
  const scan = (stmts: readonly Stmt[]): void =>
    stmts.forEach((s) => {
      if (s.s === "set") {
        taken.add(s.name);
        collect(s.value);
      }
      if (s.s === "cmd" || s.s === "call") (s.args ?? []).forEach(collect);
      if (s.s === "repeat") {
        collect(s.times);
        if (s.counter !== undefined) taken.add(s.counter);
      }
      if (s.s === "while" || s.s === "if") collect(s.cond);
      if (s.s === "repeat" || s.s === "while") scan(s.body);
      if (s.s === "if") {
        scan(s.then);
        scan(s.else ?? []);
      }
    });
  scan(program.main);
  for (const p of program.procs ?? []) {
    p.params.forEach((x) => taken.add(x));
    scan(p.body);
  }
  const vars = ["i", "j", "k", "m", "n", "a", "b", "c", "d"].filter((x) => !taken.has(x));
  const expr = (e: Expr): string => {
    switch (e.e) {
      case "num":
        return String(e.value);
      case "var":
        return e.name;
      case "arith": {
        const rank = (x: Expr): number =>
          x.e === "arith" ? (x.op === "*" || x.op === "/" || x.op === "%" ? 2 : 1) : 3;
        const me = rank(e);
        const left = rank(e.a) < me ? `(${expr(e.a)})` : expr(e.a);
        const right = rank(e.b) < me || (rank(e.b) === me && e.op === "-") ? `(${expr(e.b)})` : expr(e.b);
        return `${left} ${e.op === "/" ? "//" : e.op} ${right}`;
      }
      case "cmp":
        return `${expr(e.a)} ${e.op === "=" ? "==" : e.op} ${expr(e.b)}`;
      case "sense":
        return `${name(e.name)}()`;
      case "not":
        return `not ${e.a.e === "and" || e.a.e === "or" ? `(${expr(e.a)})` : expr(e.a)}`;
      case "and":
      case "or": {
        const side = (x: Expr): string => (x.e === "or" && e.e === "and" ? `(${expr(x)})` : expr(x));
        return `${side(e.a)} ${e.e} ${side(e.b)}`;
      }
      default:
        return "?";
    }
  };
  const body = (stmts: readonly Stmt[], depth: number, loops = depth): void => {
    const pad = "    ".repeat(depth);
    if (stmts.length === 0) out.push(`${pad}pass`);
    for (const s of stmts)
      switch (s.s) {
        case "repeat":
          out.push(`${pad}for ${s.counter ?? vars[loops] ?? `i${loops}`} in range(${expr(s.times)}):`);
          body(s.body, depth + 1, loops + 1);
          break;
        case "while":
          out.push(`${pad}while ${expr(s.cond)}:`);
          body(s.body, depth + 1, loops + 1);
          break;
        case "if":
          out.push(`${pad}if ${expr(s.cond)}:`);
          body(s.then, depth + 1, loops + 1);
          if (s.else !== undefined) {
            out.push(`${pad}else:`);
            body(s.else, depth + 1, loops + 1);
          }
          break;
        case "cmd":
          out.push(`${pad}${name(s.name)}(${(s.args ?? []).map((a) => expr(a)).join(", ")})`);
          break;
        case "set":
          out.push(`${pad}${s.name} = ${expr(s.value)}`);
          break;
        case "call":
          out.push(`${pad}${s.name}(${(s.args ?? []).map((a) => expr(a)).join(", ")})`);
          break;
      }
  };
  for (const p of program.procs ?? []) {
    out.push(`def ${p.name}(${p.params.join(", ")}):`);
    body(p.body, 1, 0);
    out.push("");
  }
  body(program.main, 0);
  return out.join("\n");
}

// Struktogramm ----------------------------------------------------------------------------------------------------

type Shape =
  | { k: "box"; x: number; y: number; w: number; h: number; bar?: boolean }
  | { k: "line"; x1: number; y1: number; x2: number; y2: number }
  | { k: "text"; x: number; y: number; text: string; anchor: "start" | "middle" | "end"; small?: boolean };
interface Diagram {
  title?: string;
  width: number;
  height: number;
  shapes: Shape[];
}

const S_LINE = 30;
const S_INDENT = 22;
const S_CHAR = 7.2;
const S_PAD = 10;
const sWidth = (s: string): number => s.length * S_CHAR + 2 * S_PAD;

function sNeed(stmts: readonly Stmt[], w: Words): number {
  let max = 60;
  for (const s of stmts) {
    if (s.s === "repeat" || s.s === "while") max = Math.max(max, sWidth(w.stmt(s)), S_INDENT + sNeed(s.body, w));
    else if (s.s === "if")
      max = Math.max(max, sWidth(w.expr(s.cond)) / 0.6, 2 * Math.max(sNeed(s.then, w), sNeed(s.else ?? [], w)));
    else max = Math.max(max, sWidth(w.stmt(s)) + (s.s === "call" ? 12 : 0));
  }
  return max;
}

function sLay(stmts: readonly Stmt[], x: number, y: number, width: number, out: Shape[], w: Words): number {
  if (stmts.length === 0) {
    out.push(
      { k: "box", x, y, w: width, h: S_LINE },
      { k: "text", x: x + width / 2, y: y + 20, text: "∅", anchor: "middle" },
    );
    return y + S_LINE;
  }
  for (const s of stmts) {
    if (s.s === "repeat" || s.s === "while") {
      const end = sLay(s.body, x + S_INDENT, y + S_LINE, width - S_INDENT, out, w);
      out.unshift({ k: "box", x, y, w: width, h: end - y });
      // Der Balken links ist getönt, damit er als Balken erkennbar ist (Abweichung von coding).
      out.push(
        { k: "box", x, y: y + S_LINE, w: S_INDENT, h: end - y - S_LINE, bar: true },
        { k: "text", x: x + S_PAD, y: y + 20, text: w.stmt(s), anchor: "start" },
      );
      y = end;
    } else if (s.s === "if") {
      const head = 2 * S_LINE;
      const half = width / 2;
      const left = sLay(s.then, x, y + head, half, out, w);
      const right = sLay(s.else ?? [], x + half, y + head, width - half, out, w);
      const end = Math.max(left, right);
      if (left < end) out.push({ k: "box", x, y: left, w: half, h: end - left });
      if (right < end) out.push({ k: "box", x: x + half, y: right, w: width - half, h: end - right });
      out.push(
        { k: "box", x, y, w: width, h: head },
        { k: "line", x1: x, y1: y, x2: x + half, y2: y + head },
        { k: "line", x1: x + width, y1: y, x2: x + half, y2: y + head },
        { k: "text", x: x + half, y: y + 22, text: w.expr(s.cond), anchor: "middle" },
        { k: "text", x: x + 6, y: y + head - 8, text: w.t("view-yes"), anchor: "start", small: true },
        { k: "text", x: x + width - 6, y: y + head - 8, text: w.t("view-no"), anchor: "end", small: true },
      );
      y = end;
    } else if (s.s === "call") {
      out.push(
        { k: "box", x, y, w: width, h: S_LINE },
        { k: "line", x1: x + 6, y1: y, x2: x + 6, y2: y + S_LINE },
        { k: "line", x1: x + width - 6, y1: y, x2: x + width - 6, y2: y + S_LINE },
        { k: "text", x: x + S_PAD + 6, y: y + 20, text: w.stmt(s), anchor: "start" },
      );
      y += S_LINE;
    } else {
      out.push(
        { k: "box", x, y, w: width, h: S_LINE },
        { k: "text", x: x + S_PAD, y: y + 20, text: w.stmt(s), anchor: "start" },
      );
      y += S_LINE;
    }
  }
  return y;
}

function struktogrammDiagrams(program: Program, w: Words): Diagram[] {
  const parts: { title?: string; body: readonly Stmt[] }[] = [
    ...(program.procs ?? []).map((p) => ({
      title: w.t("kw-command", { name: p.name, params: p.params.join(", ") }),
      body: p.body,
    })),
    { body: program.main },
  ];
  return parts.map(({ title, body }) => {
    const width = Math.max(sNeed(body, w), title === undefined ? 0 : sWidth(title));
    const shapes: Shape[] = [];
    const height = sLay(body, 1, 1, width, shapes, w) + 1;
    return { ...(title === undefined ? {} : { title }), width: width + 2, height, shapes };
  });
}

// Programmablaufplan --------------------------------------------------------------------------------------------

type Node = {
  k: "terminal" | "process" | "call" | "limit-start" | "limit-end" | "decision";
  cx: number;
  y: number;
  w: number;
  h: number;
  text: string;
};
interface Edge {
  points: [number, number][];
  label?: string;
  /** Beschriftung links bzw. rechts außen an der Ecke der Raute (Abweichung von coding: sonst überdeckt „ja“ die Raute). */
  side?: "left" | "right";
  arrow: boolean;
}
interface Flow {
  title?: string;
  width: number;
  height: number;
  nodes: Node[];
  edges: Edge[];
}

const P_CHAR = 7.2;
const BOX_H = 34;
const GAP = 22;
const DIAMOND_H = 54;
const SIDE = 30;
const boxWidth = (s: string): number => Math.max(90, s.length * P_CHAR + 24);

function pNeed(stmts: readonly Stmt[], w: Words): number {
  let max = 100;
  for (const s of stmts) {
    if (s.s === "if")
      max = Math.max(max, boxWidth(w.expr(s.cond)) + 40, pNeed(s.then, w) + pNeed(s.else ?? [], w) + GAP);
    else if (s.s === "while")
      max = Math.max(max, boxWidth(w.expr(s.cond)) + 40 + 2 * SIDE, pNeed(s.body, w) + 2 * SIDE);
    else if (s.s === "repeat")
      max = Math.max(
        max,
        boxWidth(w.stmt(s)) + 2 * SIDE,
        boxWidth(w.t("view-loop-end")) + 2 * SIDE,
        pNeed(s.body, w) + 2 * SIDE,
      );
    else max = Math.max(max, boxWidth(w.stmt(s)));
  }
  return max;
}

function open(f: Flow, x: number, y: number): void {
  for (let i = f.edges.length - 1; i >= 0; i--) {
    const d = f.edges[i];
    const last = d?.points[d.points.length - 1];
    if (d !== undefined && last?.[0] === x && last[1] === y) {
      d.arrow = false;
      return;
    }
  }
}

function pLay(stmts: readonly Stmt[], cx: number, y: number, f: Flow, w: Words): number {
  for (const s of stmts) {
    if (s.s === "if") {
      const text = w.expr(s.cond);
      const dw = boxWidth(text) + 40;
      f.nodes.push({ k: "decision", cx, y, w: dw, h: DIAMOND_H, text });
      const lw = pNeed(s.then, w);
      const rw = pNeed(s.else ?? [], w);
      const total = lw + rw + GAP;
      const lx = cx - total / 2 + lw / 2;
      const rx = cx + total / 2 - rw / 2;
      const top = y + DIAMOND_H + GAP;
      const mid = y + DIAMOND_H / 2;
      f.edges.push({
        points: [
          [cx - dw / 2, mid],
          [lx, mid],
          [lx, top],
        ],
        label: w.t("view-yes"),
        side: "left",
        arrow: s.then.length > 0,
      });
      f.edges.push({
        points: [
          [cx + dw / 2, mid],
          [rx, mid],
          [rx, top],
        ],
        label: w.t("view-no"),
        side: "right",
        arrow: (s.else ?? []).length > 0,
      });
      const l = s.then.length === 0 ? top : pLay(s.then, lx, top, f, w);
      const r = (s.else ?? []).length === 0 ? top : pLay(s.else ?? [], rx, top, f, w);
      open(f, lx, l);
      open(f, rx, r);
      const end = Math.max(l, r) + GAP / 2;
      f.edges.push({
        points: [
          [lx, l],
          [lx, end],
          [cx, end],
        ],
        arrow: false,
      });
      f.edges.push({
        points: [
          [rx, r],
          [rx, end],
          [cx, end],
        ],
        arrow: false,
      });
      f.edges.push({
        points: [
          [cx, end],
          [cx, end + GAP / 2],
        ],
        arrow: true,
      });
      y = end + GAP / 2;
    } else if (s.s === "while") {
      const text = w.expr(s.cond);
      const dw = boxWidth(text) + 40;
      const entry = y;
      f.nodes.push({ k: "decision", cx, y, w: dw, h: DIAMOND_H, text });
      const top = y + DIAMOND_H + GAP;
      f.edges.push({
        points: [
          [cx, y + DIAMOND_H],
          [cx, top],
        ],
        label: w.t("view-yes"),
        arrow: s.body.length > 0,
      });
      const end = s.body.length === 0 ? top : pLay(s.body, cx, top, f, w);
      open(f, cx, end);
      const half = Math.max(dw, pNeed(s.body, w)) / 2;
      f.edges.push({
        points: [
          [cx, end],
          [cx, end + GAP / 2],
          [cx - half - SIDE / 2, end + GAP / 2],
          [cx - half - SIDE / 2, entry - GAP / 2],
          [cx, entry - GAP / 2],
          [cx, entry],
        ],
        arrow: true,
      });
      const back = cx - half - SIDE / 2;
      const midway = (end + entry) / 2;
      f.edges.push({
        points: [
          [back, midway + 6],
          [back, midway - 6],
        ],
        arrow: true,
      });
      const out = end + GAP;
      f.edges.push({
        points: [
          [cx + dw / 2, entry + DIAMOND_H / 2],
          [cx + half + SIDE / 2, entry + DIAMOND_H / 2],
          [cx + half + SIDE / 2, out],
          [cx, out],
        ],
        label: w.t("view-no"),
        arrow: false,
      });
      f.edges.push({
        points: [
          [cx, out],
          [cx, out + GAP / 2],
        ],
        arrow: true,
      });
      y = out + GAP / 2;
    } else if (s.s === "repeat") {
      const text = w.stmt(s);
      const close = w.t("view-loop-end");
      const lw = Math.max(boxWidth(text), boxWidth(close));
      f.nodes.push({ k: "limit-start", cx, y, w: lw, h: BOX_H, text });
      f.edges.push({
        points: [
          [cx, y + BOX_H],
          [cx, y + BOX_H + GAP],
        ],
        arrow: true,
      });
      const end = s.body.length === 0 ? y + BOX_H + GAP : pLay(s.body, cx, y + BOX_H + GAP, f, w);
      f.nodes.push({ k: "limit-end", cx, y: end, w: lw, h: BOX_H, text: close });
      f.edges.push({
        points: [
          [cx, end + BOX_H],
          [cx, end + BOX_H + GAP],
        ],
        arrow: true,
      });
      y = end + BOX_H + GAP;
    } else {
      const text = w.stmt(s);
      f.nodes.push({ k: s.s === "call" ? "call" : "process", cx, y, w: boxWidth(text), h: BOX_H, text });
      f.edges.push({
        points: [
          [cx, y + BOX_H],
          [cx, y + BOX_H + GAP],
        ],
        arrow: true,
      });
      y += BOX_H + GAP;
    }
  }
  return y;
}

function papFlows(program: Program, w: Words): Flow[] {
  const parts = [
    ...(program.procs ?? []).map((p) => ({ name: `${p.name}(${p.params.join(", ")})`, body: p.body, proc: true })),
    { name: w.t("view-start"), body: program.main, proc: false },
  ];
  return parts.map(({ name, body, proc }) => {
    const width = pNeed(body, w) + 2 * SIDE + 20;
    const cx = width / 2;
    const f: Flow = { width, height: 0, nodes: [], edges: [], ...(proc ? { title: name } : {}) };
    f.nodes.push({ k: "terminal", cx, y: 10, w: boxWidth(name), h: BOX_H, text: name });
    f.edges.push({
      points: [
        [cx, 10 + BOX_H],
        [cx, 10 + BOX_H + GAP],
      ],
      arrow: true,
    });
    const end = pLay(body, cx, 10 + BOX_H + GAP, f, w);
    f.nodes.push({ k: "terminal", cx, y: end, w: boxWidth(w.t("view-end")), h: BOX_H, text: w.t("view-end") });
    f.height = end + BOX_H + 10;
    return f;
  });
}

// Zeichnen (coding: ProgramView.vue) -------------------------------------------------------------------------------

const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const STYLE =
  ".box{fill:#ffffff;stroke:#1f2a44;stroke-width:1.5}.bar{fill:#c9d4e8}.edge{stroke:#1f2a44;stroke-width:1.5;fill:none}.head{fill:#1f2a44}" +
  "text{font:13px sans-serif;fill:#111827}text.small{font-size:13px;font-weight:bold;fill:#1f2a44}.title{font-weight:bold}";

const pathOf = (points: [number, number][]): string =>
  points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
const labelAt = (
  points: [number, number][],
  side?: "left" | "right",
): { x: number; y: number; anchor: "start" | "end" } => {
  const [x0, y0] = points[0] ?? [0, 0];
  if (side === "left") return { x: x0 - 4, y: y0 - 5, anchor: "end" };
  if (side === "right") return { x: x0 + 4, y: y0 - 5, anchor: "start" };
  const [x1] = points[1] ?? [x0, y0];
  if (x1 === x0) return { x: x0 + 5, y: y0 + 14, anchor: "start" };
  return x1 < x0 ? { x: x1 - 4, y: y0 - 5, anchor: "end" } : { x: x1 + 4, y: y0 - 5, anchor: "start" };
};
const arrowAt = (points: [number, number][]): string => {
  const [x2, y2] = points[points.length - 1] ?? [0, 0];
  const [x1, y1] = points[points.length - 2] ?? [x2, y2 - 1];
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d: number): string => `${x2 - 8 * Math.cos(a + d)},${y2 - 8 * Math.sin(a + d)}`;
  return `M${x2},${y2} L${p(0.45)} L${p(-0.45)} Z`;
};

/** Die Diagramme untereinander zu einem SVG; jedes mit seinem Titel (Unterprogramme zuerst). */
function stack(
  parts: { title?: string; width: number; height: number; body: string }[],
  footer: number,
): { width: number; height: number; body: string } {
  let y = 4;
  const width = Math.ceil(Math.max(...parts.map((p) => p.width)) + 8);
  const out: string[] = [];
  for (const p of parts) {
    if (p.title !== undefined) {
      out.push(`<text x="4" y="${y + 14}" class="title">${esc(p.title)}</text>`);
      y += 22;
    }
    out.push(`<g transform="translate(4 ${y})">${p.body}</g>`);
    y += p.height + 14;
  }
  return { width, height: Math.ceil(y + footer), body: out.join("") };
}

export function struktogrammSvg(
  program: Program,
  lang: Lang,
  footer: number,
): { width: number; height: number; body: string; style: string } {
  const w = words(lang);
  const parts = struktogrammDiagrams(program, w).map((d) => ({
    ...(d.title === undefined ? {} : { title: d.title }),
    width: d.width,
    height: d.height,
    body: d.shapes
      .map((s) =>
        s.k === "box"
          ? `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" class="${s.bar === true ? "box bar" : "box"}"/>`
          : s.k === "line"
            ? `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" class="edge"/>`
            : `<text x="${s.x}" y="${s.y}" text-anchor="${s.anchor}"${s.small === true ? ' class="small"' : ""}>${esc(s.text)}</text>`,
      )
      .join(""),
  }));
  return { ...stack(parts, footer), style: STYLE };
}

export function papSvg(
  program: Program,
  lang: Lang,
  footer: number,
): { width: number; height: number; body: string; style: string } {
  const w = words(lang);
  const parts = papFlows(program, w).map((f) => {
    const edges = f.edges
      .map((e) => {
        const l = e.label === undefined ? null : labelAt(e.points, e.side);
        return (
          `<path d="${pathOf(e.points)}" class="edge"/>` +
          (e.arrow ? `<path d="${arrowAt(e.points)}" class="head"/>` : "") +
          (l === null
            ? ""
            : `<text x="${l.x}" y="${l.y}" text-anchor="${l.anchor}" class="small">${esc(e.label ?? "")}</text>`)
        );
      })
      .join("");
    const nodes = f.nodes
      .map((n) => {
        const l = n.cx - n.w / 2;
        const r = n.cx + n.w / 2;
        const b = n.y + n.h;
        let shape: string;
        if (n.k === "terminal")
          shape = `<rect x="${l}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.h / 2}" class="box"/>`;
        else if (n.k === "decision")
          shape = `<polygon points="${n.cx},${n.y} ${r},${n.y + n.h / 2} ${n.cx},${b} ${l},${n.y + n.h / 2}" class="box"/>`;
        else if (n.k === "limit-start")
          shape = `<polygon points="${l + 10},${n.y} ${r - 10},${n.y} ${r},${n.y + 10} ${r},${b} ${l},${b} ${l},${n.y + 10}" class="box"/>`;
        else if (n.k === "limit-end")
          shape = `<polygon points="${l},${n.y} ${r},${n.y} ${r},${b - 10} ${r - 10},${b} ${l + 10},${b} ${l},${b - 10}" class="box"/>`;
        else {
          shape = `<rect x="${l}" y="${n.y}" width="${n.w}" height="${n.h}" class="box"/>`;
          if (n.k === "call")
            shape += `<line x1="${l + 6}" y1="${n.y}" x2="${l + 6}" y2="${b}" class="edge"/><line x1="${r - 6}" y1="${n.y}" x2="${r - 6}" y2="${b}" class="edge"/>`;
        }
        return `${shape}<text x="${n.cx}" y="${n.y + n.h / 2 + 5}" text-anchor="middle">${esc(n.text)}</text>`;
      })
      .join("");
    return {
      ...(f.title === undefined ? {} : { title: f.title }),
      width: f.width,
      height: f.height,
      body: edges + nodes,
    };
  });
  return { ...stack(parts, footer), style: STYLE };
}
