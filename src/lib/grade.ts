import type { AnswerSpec } from "../data/types";

export interface GradeResult {
  correct: boolean;
  message: string;
  normalized?: string | null;
}

/**
 * Miroir TypeScript du moteur de correction Rust (src-tauri/src/grading.rs).
 * Utilisé uniquement en mode navigateur (aperçu hors Tauri) ; dans l'application
 * de bureau, la correction est déléguée à la commande Rust `grade_answer`.
 */

type R = GradeResult;
const ok = (message: string): R => ({ correct: true, message });
const ko = (message: string): R => ({ correct: false, message });

function parseIndices(raw: string): number[] | null {
  const out: number[] = [];
  for (const part of raw.split(/[,;\s]+/)) {
    const p = part.trim();
    if (!p) continue;
    if (!/^\d+$/.test(p)) return null;
    const n = Number(p);
    if (!out.includes(n)) out.push(n);
  }
  return out.sort((a, b) => a - b);
}

function normalizeShort(raw: string): string {
  const s = raw
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "o")
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9'\-_]+/g, " ");
  return s.split(/\s+/).filter(Boolean).join(" ");
}

function normalizeMath(raw: string): string {
  return raw
    .trim()
    .replace(/−|–/g, "-")
    .replace(/[×·]/g, "*")
    .replace(/÷/g, "/")
    .replace(/√/g, "sqrt")
    .replace(/π/g, "pi")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3");
}

type Tok = { t: "num"; v: number } | { t: "id"; v: string } | { t: "op"; v: string };

function tokenize(src: string): Tok[] {
  const chars = Array.from(normalizeMath(src));
  const out: Tok[] = [];
  let i = 0;
  while (i < chars.length) {
    const c = chars[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (/[0-9.,]/.test(c)) {
      let s = "";
      let seenDot = false;
      while (i < chars.length && /[0-9.,]/.test(chars[i])) {
        if (chars[i] === "." || chars[i] === ",") {
          if (seenDot) throw new Error("Nombre mal formé");
          seenDot = true;
          s += ".";
        } else s += chars[i];
        i++;
      }
      out.push({ t: "num", v: Number(s) });
      continue;
    }
    if (/[a-zA-Z]/.test(c)) {
      let s = "";
      while (i < chars.length && /[a-zA-Z]/.test(chars[i])) s += chars[i++];
      out.push({ t: "id", v: s.toLowerCase() });
      continue;
    }
    if ("+-*/^()".includes(c)) {
      out.push({ t: "op", v: c });
      i++;
      continue;
    }
    throw new Error(`Caractère non reconnu : « ${c} »`);
  }
  if (!out.length) throw new Error("Réponse vide");
  return out;
}

type Node =
  | { k: "num"; v: number }
  | { k: "var"; v: string }
  | { k: "neg"; a: Node }
  | { k: "bin"; op: string; a: Node; b: Node }
  | { k: "call"; name: string; a: Node };

const FUNCS = new Set(["sqrt", "ln", "log", "exp", "sin", "cos", "tan", "abs", "floor", "ceil", "round"]);

function parse(src: string): Node {
  const toks = tokenize(src);
  let pos = 0;
  const peek = () => toks[pos];
  const next = () => toks[pos++];

  function startsPrimary(t: Tok | undefined): boolean {
    if (!t) return false;
    return t.t === "num" || t.t === "id" || (t.t === "op" && t.v === "(");
  }

  function parseExpr(): Node {
    let left = parseTerm();
    for (;;) {
      const t = peek();
      if (t && t.t === "op" && (t.v === "+" || t.v === "-")) {
        next();
        const right = parseTerm();
        left = { k: "bin", op: t.v, a: left, b: right };
      } else break;
    }
    return left;
  }

  function parseTerm(): Node {
    let left = parseUnary();
    for (;;) {
      const t = peek();
      if (t && t.t === "op" && (t.v === "*" || t.v === "/")) {
        next();
        const right = parseUnary();
        left = { k: "bin", op: t.v, a: left, b: right };
      } else if (startsPrimary(t)) {
        const right = parseUnary();
        left = { k: "bin", op: "*", a: left, b: right };
      } else break;
    }
    return left;
  }

  function parseUnary(): Node {
    const t = peek();
    if (t && t.t === "op" && t.v === "-") {
      next();
      return { k: "neg", a: parseUnary() };
    }
    if (t && t.t === "op" && t.v === "+") {
      next();
      return parseUnary();
    }
    return parsePower();
  }

  function parsePower(): Node {
    const base = parsePrimary();
    const t = peek();
    if (t && t.t === "op" && t.v === "^") {
      next();
      const exp = parseUnary();
      return { k: "bin", op: "^", a: base, b: exp };
    }
    return base;
  }

  function parsePrimary(): Node {
    const t = next();
    if (!t) throw new Error("Expression incomplète");
    if (t.t === "num") return { k: "num", v: t.v };
    if (t.t === "id") {
      const after = peek();
      if (after && after.t === "op" && after.v === "(" && FUNCS.has(t.v)) {
        next();
        const arg = parseExpr();
        const close = next();
        if (!close || close.t !== "op" || close.v !== ")") throw new Error("Parenthèse fermante attendue");
        return { k: "call", name: t.v, a: arg };
      }
      return { k: "var", v: t.v };
    }
    if (t.t === "op" && t.v === "(") {
      const e = parseExpr();
      const close = next();
      if (!close || close.t !== "op" || close.v !== ")") throw new Error("Parenthèse fermante attendue");
      return e;
    }
    throw new Error("Expression invalide");
  }

  const node = parseExpr();
  if (pos !== toks.length) throw new Error("Expression mal formée");
  return node;
}

function evalNode(node: Node, varName: string, x: number): number {
  switch (node.k) {
    case "num":
      return node.v;
    case "var":
      if (node.v === "pi") return Math.PI;
      if (node.v === "e") return Math.E;
      if (node.v === varName) return x;
      throw new Error(`Symbole inconnu : ${node.v}`);
    case "neg":
      return -evalNode(node.a, varName, x);
    case "bin": {
      const a = evalNode(node.a, varName, x);
      const b = evalNode(node.b, varName, x);
      let out: number;
      if (node.op === "+") out = a + b;
      else if (node.op === "-") out = a - b;
      else if (node.op === "*") out = a * b;
      else if (node.op === "/") {
        if (Math.abs(b) < 1e-14) throw new Error("Division par zéro");
        out = a / b;
      } else {
        if (a < 0 && !Number.isInteger(b)) throw new Error("Puissance non définie");
        out = Math.pow(a, b);
      }
      if (!Number.isFinite(out)) throw new Error("Valeur non finie");
      return out;
    }
    case "call": {
      const v = evalNode(node.a, varName, x);
      let out: number;
      switch (node.name) {
        case "sqrt":
          if (v < 0) throw new Error("Racine d'un négatif");
          out = Math.sqrt(v);
          break;
        case "ln":
          if (v <= 0) throw new Error("Logarithme d'un nombre non positif");
          out = Math.log(v);
          break;
        case "log":
          if (v <= 0) throw new Error("Logarithme d'un nombre non positif");
          out = Math.log10(v);
          break;
        case "exp":
          out = Math.exp(v);
          break;
        case "sin":
          out = Math.sin(v);
          break;
        case "cos":
          out = Math.cos(v);
          break;
        case "tan":
          out = Math.tan(v);
          break;
        case "abs":
          out = Math.abs(v);
          break;
        case "floor":
          out = Math.floor(v);
          break;
        case "ceil":
          out = Math.ceil(v);
          break;
        case "round":
          out = Math.round(v);
          break;
        default:
          throw new Error("Fonction inconnue");
      }
      if (!Number.isFinite(out)) throw new Error("Valeur non finie");
      return out;
    }
  }
}

function nearlyEqual(a: number, b: number, rel: number, abs: number): boolean {
  return Math.abs(a - b) <= Math.max(abs, rel * Math.max(Math.abs(a), Math.abs(b)));
}

function checkExpression(expected: string, user: string, variable: string): void {
  let expNode: Node;
  try {
    expNode = parse(expected);
  } catch {
    throw new Error("Corrigé invalide");
  }
  const usrNode = parse(user);
  const samples = [-3, -2, -1, -0.63, -0.5, 0, 0.37, 0.5, 0.83, 1, 1.23, 2, 2.71, 3, 3.41, 4.19, 5.61, 6.77];
  let compared = 0;
  for (const x of samples) {
    let ev: number | null = null;
    let uv: number | null = null;
    try {
      ev = evalNode(expNode, variable, x);
    } catch {
      ev = null;
    }
    try {
      uv = evalNode(usrNode, variable, x);
    } catch {
      uv = null;
    }
    if (ev !== null && uv !== null) {
      compared++;
      if (!nearlyEqual(ev, uv, 1e-6, 1e-7)) throw new Error("Les deux expressions donnent des valeurs différentes.");
    } else if (ev === null && uv === null) {
      // même domaine sur ce point
    } else {
      throw new Error("Les domaines de définition ne coïncident pas.");
    }
  }
  if (compared < 4) throw new Error("Impossible de comparer les expressions (vérifie la syntaxe).");
}

export function gradeAnswer(spec: AnswerSpec, userAnswer: string): GradeResult {
  try {
    switch (spec.type) {
      case "qcm": {
        const expected = [...spec.correct].sort((a, b) => a - b);
        const given = parseIndices(userAnswer);
        if (!given) return ko("Réponse illisible.");
        return given.length === expected.length && given.every((v, i) => v === expected[i])
          ? ok("Bonne réponse.")
          : ko("Ce n'est pas la bonne réponse.");
      }
      case "multi": {
        const expected = [...new Set(spec.correct)].sort((a, b) => a - b);
        const given = parseIndices(userAnswer);
        if (!given) return ko("Réponse illisible.");
        if (!given.length) return ko("Sélectionne au moins une réponse.");
        return given.length === expected.length && given.every((v, i) => v === expected[i])
          ? ok("Toutes les bonnes réponses sont cochées.")
          : ko("Il manque une bonne réponse ou une réponse est en trop.");
      }
      case "numeric": {
        const node = parse(userAnswer);
        const value = evalNode(node, "x", 0);
        const tol = spec.tolerance ?? Math.max(5e-4, Math.abs(spec.value) * 1e-4);
        if (Math.abs(value - spec.value) <= tol) return { correct: true, message: "Valeur correcte.", normalized: String(value) };
        return ko(`Ce n'est pas la bonne valeur. (Valeur obtenue : ${value})`);
      }
      case "expression": {
        checkExpression(spec.expected, userAnswer, spec.variable ?? "x");
        return ok("Expression équivalente au corrigé.");
      }
      case "short": {
        const given = normalizeShort(userAnswer);
        if (!given) return ko("Réponse vide.");
        return spec.accepted.some((a) => normalizeShort(a) === given) ? ok("Bonne réponse.") : ko("Ce n'est pas la réponse attendue.");
      }
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Réponse illisible";
    return ko(`Ce n'est pas la bonne réponse. (${msg})`);
  }
}
