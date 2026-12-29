import { createCompiler } from "@live-codes/clang-wasm";
self.onmessage = async ({ data: { code, input } }) => {
  try {
    const c = await createCompiler("c", {
      baseUrl: new URL("./clang/", location.href),
      std: "gnu17",
    });
    const r = await c.run(code, input);
    postMessage({ out: r.output, err: r.errors, status: r.exitCode });
  } catch (e) {
    postMessage({ out: String(e), status: 1 });
  }
};
