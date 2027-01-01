import assert from "node:assert/strict";
import katex from "katex";
import { fresh, exercise, replay, assess } from "../src/coach.js";
import { topics, task } from "../src/data.js";
let count = 0;
for (const t of topics) {
  for (let level = 1; level <= 7; level++) {
    const deck = [],
      prompts = new Set();
    for (let j = 0; j < 35; j++) {
      const x = fresh(t.id, level, deck, () => j * 73973 + 53);
      assert(!prompts.has(x.q), [t.id, level, j, x.q]);
      prompts.add(x.q);
      assert.deepEqual(replay(x), x);
      assert(assess(x, x.ans).ok);
      assert(
        assess(
          x,
          x.parts.map((p) => p.value),
        ).ok,
      );
      assert(!assess(x, "").ok);
      const a = x.parts.map((p) => p.value);
      a[0] = "???";
      const mark = assess(x, a);
      assert.equal(mark.right, a.length - 1);
      assert(!mark.ok);
      if (j < 5)
        for (const y of [x.q, ...x.steps])
          y.split("$").forEach((z, i) => {
            if (i % 2) katex.renderToString(z, { strict: false });
          });
      count++;
    }
  }
  const old = task(t.id, 987, 3);
  assert.equal(replay(old).q, old.q);
}
for (let s = 1; s <= 500; s++) {
  const sample = (i) => exercise(i, s * 53287, 5, "case");
  const gauss = sample(0),
    [pivot, z, y, x] = gauss.parts.map((p) => +p.value);
  const matrix = gauss.q
    .split("pmatrix}")[1]
    .split("\\end")[0]
    .split("\\\\")
    .map((r) => r.split("&").map(Number));
  for (const [a, b, c, k] of matrix) assert.equal(a * x + b * y + c * z, k);
  assert.equal(gauss.reducedRhs, z * pivot);
  const logic = sample(14),
    [X, Y] = logic.q.match(/[01]{4}/g).map((z) => parseInt(z, 2)),
    cin = Number(logic.q.match(/iniziale ([01])/)[1]);
  assert.equal(
    parseInt(logic.parts[2].value, 2) + 16 * Number(logic.parts[3].value),
    X + Y + cin,
  );
  const stat = sample(53),
    data = stat.q.split(" determina")[0].match(/\d+/g).map(Number);
  const mean = data.reduce((a, b) => a + b) / data.length;
  const variance =
    data.reduce((s, n) => s + (n - mean) ** 2, 0) / (data.length - 1);
  assert.equal(assess(stat, [String(mean), "", String(variance)]).right, 2);
}
let ex = exercise(0, 777, 3);
assert(
  assess(
    ex,
    ex.parts.map((p) => Number(p.value) * 2 + "/2"),
  ).ok,
);
assert(assess(ex, ["-0", "1/0"]).right < 2);
let binary = exercise(15, 668, 6);
assert(!assess(binary, "0" + binary.ans).ok);
let text = exercise(78, 777, 6, "case");
assert(
  assess(
    text,
    text.parts.map((t) => t.value.toUpperCase()),
  ).ok,
);
let swapped = exercise(0, 44, 5);
if (swapped.parts[0].value !== swapped.parts[1].value)
  assert.match(
    assess(swapped, swapped.ans.split(" ").reverse()).results[0].note,
    /scambiato/,
  );
console.log(
  count,
  "tracce, 35 per ciascuna combinazione di argomento e livello. Nessun duplicato entro la stessa serie.",
);
