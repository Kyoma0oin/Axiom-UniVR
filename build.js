import fs from "node:fs";
import { build } from "esbuild";
const cp = (s, d = s) =>
  fs.cpSync("node_modules/" + s, "www/" + d, { recursive: true });
fs.rmSync("www", { recursive: true, force: true });
fs.cpSync("public", "www", { recursive: true });
fs.copyFileSync("android/res/drawable/logo.png", "www/logo.png");
cp("iverilog-wasm", "iv");
cp("@live-codes/clang-wasm/assets", "clang");
for (let x of ["katex.min.css", "fonts"]) cp("katex/dist/" + x, x);
for (let x of ["inter", "manrope"])
  cp(
    "@fontsource-variable/" + x + "/files/" + x + "-latin-wght-normal.woff2",
    x + ".woff2",
  );
for (let x of ["pdf.min.mjs", "pdf.worker.min.mjs"])
  cp("pdfjs-dist/build/" + x, x);
for (let x of ["wasm", "cmaps", "standard_fonts"])
  cp("pdfjs-dist/" + x, "pdf/" + x);
let licenses = "";
for (let pkg of Object.keys(
  JSON.parse(fs.readFileSync("package-lock.json")).packages,
)) {
  if (!pkg || !fs.existsSync(pkg)) continue;
  for (let l of fs
    .readdirSync(pkg)
    .filter((x) =>
      /^(license|copying|notice|third-party-notices)(\.|$)/i.test(x),
    ))
    if (fs.statSync(pkg + "/" + l).isFile())
      licenses +=
        "\n\n" + pkg + " · " + l + "\n" + fs.readFileSync(pkg + "/" + l);
}
fs.writeFileSync("www/licenses.txt", licenses);
await build({
  entryPoints: ["src/app.js", "src/cc.js"],
  outdir: "www",
  format: "esm",
  bundle: true,
  minify: true,
  external: ["node:*"],
});
