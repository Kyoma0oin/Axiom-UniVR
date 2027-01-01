import assert from "node:assert/strict";
import { exercise, replay, assess } from "../src/coach.js";
import { calculate } from "../src/calculator.js";
import { route, method, detail } from "../src/methods.js";
import { illustrations } from "../src/figures.js";
for (const [q, x, deg = false, ans = 0] of [
  ["√(49)+∛(−8)", 5],
  ["2^3^2", 512],
  ["−2^2", -4],
  ["2^-3", 0.125],
  ["3π", 3 * Math.PI],
  ["sin(30)", 0.5, true],
  ["cos(π)", -1],
  ["asin(1)", 90, true],
  ["acos(0)", Math.PI / 2],
  ["tan(45)", 1, true],
  ["log(100)+ln(e)", 3],
  ["5! / 4!", 5],
  ["25% × 16", 4],
  ["1,5 + 2.5", 4],
  ["Ans × 2", 14, false, 7],
  ["2(3+4)", 14],
  ["abs(-5)", 5],
  ["1e-4", 0.0001],
  ["(1+2)(2-1)", 3],
])
  assert(Math.abs(calculate(q, deg, ans) - x) < 1e-10, q);
for (const q of [
  "1/0",
  "tan(90)",
  "sqrt(-1)",
  "log(0)",
  "0/0",
  "171!",
  "(1+2",
  "3 +",
  "1..2",
  "alert(2)",
  "constructor(1)",
  "[]",
  "x=5",
  "sin()",
  "1;2",
  "2^1024",
  "1".repeat(181),
])
  assert.throws(() => calculate(q, true), q);
assert.equal(assess(exercise(0, 12, 4), ["1,5", ""]).results[1].input, "");
let n = 0;
for (const kind of ["case", "base", "set", "duo"]) {
  let illustrated = 0;
  for (let id = 0; id < 80; id++) {
    assert(method(id));
    assert(method(id, true));
    for (let level = 1; level <= 7; level++) {
      const ex = exercise(id, 2348 + id * 335 + level * 195, level, kind);
      const lessons = route(ex);
      assert.equal(lessons.length, ex.figures.length);
      assert.equal(lessons.flatMap((g) => g.entries).length, ex.steps.length);
      for (const g of lessons) {
        assert(
          g.lesson?.name &&
            g.lesson.why.length > 25 &&
            g.lesson.example.length > 25 &&
            g.lesson.check.length > 22,
          [id, kind],
        );
        assert(g.entries.length > 0);
        g.entries.forEach((s, j) =>
          assert(!/NaN|undefined|Infinity/.test(detail(g, j))),
        );
        if (g.advanced) assert.equal(g.entries.length, g.parts.length + 1);
      }
      const html = illustrations(ex);
      if (html && level === 1) illustrated++;
      assert(!/NaN|undefined|Infinity|<script/.test(html), [id, kind]);
      assert.equal(html, illustrations(replay(ex)));
      if (id === 28 || id === 29) assert(html.includes('class="hole"'));
      if (id === 32 || id === 33) assert(html.includes('class="curve"'));
      if (id === 12) assert(html.includes("Karnaugh"));
      if (id === 75) assert(html.includes("Puntatore"));
      n++;
    }
  }
  console.log(kind, illustrated, "argomenti illustrati");
}
console.log(n, "percorsi, figure riproducibili e calcolatrice OK");
