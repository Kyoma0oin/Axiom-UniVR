import { task, topics, correct } from "./data.js";
import { challenge } from "./challenges.js";

const positions = [
  "riga 1 · colonna 1",
  "riga 1 · colonna 2",
  "riga 2 · colonna 1",
  "riga 2 · colonna 2",
];
const labels = {
  0: ["x", "y"],
  4: positions,
  6: ["Coordinata 1", "Coordinata 2"],
  7: positions,
  8: ["x", "y", "z"],
  9: ["λ minore", "λ maggiore"],
  20: ["x", "y"],
  35: ["Parziale x", "Parziale y"],
  61: [
    "λ minore",
    "λ maggiore",
    "Dimensione 1",
    "Dimensione 2",
    "Autovettori indipendenti",
  ],
  62: ["t minore", "t maggiore", "Primo rango", "Secondo rango"],
  65: positions,
  68: ["Pagina", "Offset", "Indirizzo fisico"],
  71: ["A", "B"],
  75: ["v[0]", "v[1]", "v[2]", "v[3]"],
};
function original(id, seed, level) {
  const base = task(id, seed, level),
    list = labels[id] || ["Risultato"];
  const values = list.length === 1 ? [base.ans] : base.ans.split(" ");
  return {
    ...base,
    kind: "base",
    parts: list.map((label, i) => {
      const value = values[i],
        type = [11, 14, 15, 63].includes(id)
          ? "bits"
          : /^-?\d+(\/\d+)?$/.test(value)
            ? "number"
            : "text";
      return { label, type, value, why: "" };
    }),
  };
}
// A targeted set combines a case with a second, independent request.
// The order and seeds are reproducible, including after a backup or restart.
export function exercise(id, seed, level, kind = "base") {
  if (kind === "base") return original(id, seed, level);
  const first = challenge(id, seed, level);
  if (kind === "case") return first;
  if (kind !== "set" && kind !== "duo") throw Error("Modello sconosciuto");
  const other = original(id, (seed * 31 + 17) >>> 0, level);
  const a = kind === "duo" ? other : first;
  const group = topics.filter(
    (t) =>
      t.course === topics[id].course &&
      t.part === topics[id].part &&
      t.id !== id,
  );
  const close = group.filter((t) => t.unit === topics[id].unit);
  const pool = close.length ? close : group;
  const j = pool[seed % pool.length]?.id ?? id;
  const b = original(j, (seed * 193 + 1057) >>> 0, level);
  const parts = [a, b].flatMap((t, i) =>
    t.parts.map((p) => ({ ...p, label: (i ? "B · " : "A · ") + p.label })),
  );
  return {
    id,
    seed,
    level,
    kind,
    parts,
    reducedRhs: a.reducedRhs,
    ans: parts.map((p) => p.value).join(" ; "),
    q: "A · " + a.q + "\n\nB · " + b.q,
    steps: [
      ...a.steps.map((s) => "A · " + s),
      ...b.steps.map((s) => "B · " + s),
    ],
    related: j,
    figures: [...a.figures, ...b.figures],
  };
}
export function replay(t) {
  return exercise(t.id, t.seed, t.level, t.kind || "base");
}

export function asParts(x, raw) {
  const count = x.parts.length;
  if (Array.isArray(raw)) {
    if (
      count > 1 &&
      raw.slice(1).every((v) => !String(v ?? "").trim()) &&
      raw[0]
    ) {
      // A decimal comma in the first field is one number, not two answers.
      if (x.parts[0].type === "number" && Number.isFinite(numeric(raw[0])))
        return x.parts.map((_, i) => String(raw[i] ?? "").trim());
      const split = asParts(x, String(raw[0]));
      if (split.length === count && split.slice(1).some(Boolean)) return split;
    }
    return x.parts.map((_, i) => String(raw[i] ?? "").trim());
  }
  const v = String(raw ?? "").trim();
  if (count === 1) return [v];
  if (v.includes(";") && v.split(";").length === count)
    return v.split(";").map((a) => a.trim());
  if (x.parts.some((p) => p.type === "text")) return [v];
  const stripped = v.replace(/[()\[\]]/g, "").trim();
  const tokens = stripped.split(/\s+/);
  if (tokens.length === count) return tokens.map((z) => z.replace(/,$/, ""));
  if (tokens.length === 1 && stripped.split(",").length === count)
    return stripped.split(",");
  return [v];
}
const numeric = (v) => {
  const m = String(v)
    .trim()
    .replace("−", "-")
    .replace(",", ".")
    .match(/^([+-]?(?:\d+|\d*\.\d+)(?:[eE][+-]?\d+)?)(?:\s*\/\s*([+-]?\d+))?$/);
  if (!m) return NaN;
  const result = Number(m[1]) / Number(m[2] ?? 1);
  return Number.isFinite(result) ? result : NaN;
};
const canonical = (s) =>
  s
    .trim()
    .replaceAll("’", "'")
    .replace(/[.!]$/, "")
    .toLowerCase()
    .replace(/\s+/g, " ");
function same(p, raw) {
  if (!raw) return false;
  if (p.type === "bits") return raw.replace(/\s+/g, "") === p.value;
  if (p.type === "number")
    return Math.abs(numeric(raw) - numeric(p.value)) < 1e-7;
  return correct(canonical(raw), canonical(p.value));
}
export function assess(x, raw) {
  const values = asParts(x, raw);
  const results = x.parts.map((p, i) => {
    const input = values[i] || "",
      ok = same(p, input);
    let note = "";
    if (!input) note = "Manca la risposta a questo punto.";
    else if (!ok && p.type === "bits") {
      const v = input.replace(/\s+/g, "");
      if (!/^[01]+$/.test(v) || v.length !== p.value.length)
        note = `Servono ${p.value.length} bit. Conserva anche gli zeri iniziali.`;
      else {
        const wrong = [...v].flatMap((bit, j) =>
          bit !== p.value[j] ? [j + 1] : [],
        );
        note = `${v.length - wrong.length} bit corretti su ${v.length}. Rivedi le posizioni ${wrong.join(", ")} contando da sinistra.`;
      }
    } else if (!ok && p.type === "number") {
      const a = numeric(input),
        b = numeric(p.value);
      if (!Number.isFinite(a))
        note = "Usa un numero o una frazione con denominatore diverso da zero.";
      else if (b !== 0 && a === -b)
        note = "Il valore assoluto è giusto. Correggi il segno.";
      else if (b !== 0 && a !== b && Math.abs(a * b - 1) < 1e-9)
        note = "Hai scritto il reciproco. Controlla l’ordine della divisione.";
      else {
        const swapped = x.parts.findIndex(
          (other, j) =>
            j !== i && same(other, input) && same(p, values[j] || ""),
        );
        if (swapped !== -1)
          note = `Hai scambiato il risultato con «${x.parts[swapped].label}».`;
      }
    }
    return { ...p, input, ok, note };
  });
  if (x.id === 0 && ["case", "set"].includes(x.kind)) {
    const [pivot, z] = results;
    if (
      !pivot.ok &&
      !z.ok &&
      numeric(pivot.input) !== 0 &&
      Math.abs(numeric(z.input) * numeric(pivot.input) - x.reducedRhs) < 1e-7
    )
      z.note =
        "La divisione è coerente con il pivot che hai inserito. Ricalcola il pivot e ripeti la divisione.";
  }
  const right = results.filter((p) => p.ok).length;
  return {
    results,
    right,
    total: results.length,
    ok: right === results.length,
    missing: results.every((p) => !p.input),
  };
}

// Store compact prompt fingerprints, including skipped variants, independently of grades.
function key(s) {
  let h = 0;
  for (const c of s) h = (Math.imul(h, 31) + c.codePointAt(0)) >>> 0;
  return h.toString(36);
}
export function fresh(
  id,
  level,
  seen,
  random = () => Math.floor(Math.random() * 1e8),
) {
  const past = seen.filter((x) => x.id === id);
  const rank =
    level <= 2
      ? topics[id].course === 6
        ? ["base", "case"]
        : ["base", "duo"]
      : level === 3
        ? ["case", "base", "duo"]
        : level === 4
          ? ["case", "duo"]
          : level === 5
            ? ["case", "set", "duo"]
            : ["set", "case"];
  let best,
    score = -Infinity;
  const first = random();
  for (let i = 0; i < 60; i++) {
    const kind =
      i >= 48 && level <= 2
        ? "case"
        : rank[
            (i + past.filter((t) => t.level === level).length) % rank.length
          ];
    const x = exercise(id, (first + Math.imul(i, 2097593)) >>> 0, level, kind);
    const q = key(x.q),
      a = key(x.ans);
    const old = seen.findIndex((t) => t.q === q),
      repeat = past.slice(0, 4).some((t) => t.a === a);
    const merit =
      (old === -1 ? 1000 : old) +
      (repeat ? 0 : 80) +
      (kind !== past[0]?.kind ? 10 : 0) -
      i * 0.1;
    if (merit > score) {
      best = { x, record: { id, level, q, a, kind } };
      score = merit;
    }
    if (old === -1 && !repeat && kind !== past[0]?.kind) break;
  }
  seen.unshift(best.record);
  seen.length = Math.min(240, seen.length);
  return best.x;
}
