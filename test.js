import { topics, task, correct, courses } from "./src/data.js";
import assert from "node:assert/strict";
import katex from "katex";
assert.equal(
  courses.reduce((a, b) => a + b[1], 0),
  60,
);
let count = 0,
  distinct = 0;
for (let t of topics) {
  const variants = new Set();
  katex.renderToString(t.formula, { strict: false });
  for (let i = 0; i < 1000; i++) {
    let x = task(t.id, i, 1 + (i % 7));
    assert.deepEqual(x, task(t.id, i, 1 + (i % 7)));
    assert(
      x.steps.length >= 3 &&
        x.q &&
        x.ans &&
        correct(x.ans, x.ans) &&
        !correct("", x.ans),
    );
    assert(!/NaN|undefined|Infinity/.test(JSON.stringify(x)));
    variants.add(x.q);
    if (i < 10)
      for (let s of [x.q, ...x.steps])
        s.split("$").forEach((z, k) => {
          if (k % 2) katex.renderToString(z, { strict: false });
        });
    const n = x.q.match(/\d+/g)?.map(Number) || [],
      v = x.ans.split(" ").map(Number);
    if (t.id === 0) {
      assert.equal(v[0] + n[0] * v[1], n[1]);
      assert.equal(n[2] * v[0] + n[3] * v[1], n[4]);
    }
    if (t.id === 4) {
      assert.equal(v[0] * v[3] - v[1] * v[2], 1);
    }
    if (t.id === 8) {
      assert.equal(v[0] + v[1], 0);
    }
    if (t.id === 14)
      assert.equal(
        parseInt(x.ans, 2),
        x.q.match(/[01]{4}/g).reduce((a, b) => a + parseInt(b, 2), n.at(-1)),
      );
    if (t.id === 15) assert.equal(parseInt(x.ans, 2) - 256, -n[0]);
    if (t.id === 41) {
      assert.equal(n[0] % v[0], 0);
      assert.equal(n[1] % v[0], 0);
    }
    if (t.id === 44) assert.equal((n[1] * v[0]) % n[0], 1);
    if (t.id === 61) {
      assert.equal(n[0] + n[4] + n[8], 2 * v[0] + v[1]);
      assert.equal(
        n[0] * (n[4] * n[8] - n[5] * n[7]) -
          n[1] * (n[3] * n[8] - n[5] * n[6]) +
          n[2] * (n[3] * n[7] - n[4] * n[6]),
        v[0] ** 2 * v[1],
      );
    }
    if (t.id === 62) {
      assert.notEqual(n[2], n[3] * n[0]);
    }
    if (t.id === 63) {
      let bits = x.q.match(/[01]{14}/)[0];
      assert.equal(
        x.ans,
        Array.from(bits, (_, k) =>
          k >= 2 && bits.slice(k - 2, k + 1) === "101" ? 1 : 0,
        ).join(""),
      );
    }
    count++;
  }
  distinct += variants.size;
}
assert(correct("2/4", "1/2"));
assert(correct("0,5", "1/2"));
assert(!correct("1/0", "0"));
assert(!correct("", "0"));
console.log(
  topics.length,
  "schede,",
  count,
  "generazioni,",
  distinct,
  "tracce distinte nel campione",
);
