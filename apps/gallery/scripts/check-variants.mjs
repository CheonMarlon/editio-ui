// Verifies every plate: its CSS blocks exist, and its React snippet compiles
// and server-renders against the built @editio-ui/react package.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const { transformWithOxc } = await import("vite");
const React = require("react");
const { renderToString } = require("react-dom/server");
const jsxRuntime = require("react/jsx-runtime");
const { variants } = await import(pathToFileURL(join(here, "../src/data/index.ts")).href);
const { reactSnippet } = await import(pathToFileURL(join(here, "../src/convert.ts")).href);
const { parseBlocks } = await import(pathToFileURL(join(here, "../src/cssblocks.ts")).href);
const editio = await import(pathToFileURL(join(here, "../../../packages/react/dist/index.js")).href);
const blocks = parseBlocks(readFileSync(join(here, "../../../packages/react/dist/editorial.css"), "utf8"));
let bad = 0;
for (const v of variants) {
  const missing = v.css.filter((id) => !blocks.has(id));
  if (missing.length) { bad++; console.error(`${v.id}: missing css ${missing}`); }
  try {
    const code = reactSnippet(v.html).replace(/^import "@editio-ui\/react\/editorial\.css";\n/m, "");
    const esm = (await transformWithOxc(code, "example.tsx", { jsx: { runtime: "automatic" } })).code;
    const js = esm.replace(/^import \{([^}]*)\} from "([^"]+)";?$/gm, (_, n, m) => `const {${n.replace(/ as /g, ": ")}} = require("${m}");`).replace(/export function Example/, "exports.Example = function Example");
    const mod = { exports: {} };
    new Function("require", "exports", "module", js)((n) => (n === "@editio-ui/react" ? editio : n === "react/jsx-runtime" ? jsxRuntime : React), mod.exports, mod);
    const out = renderToString(React.createElement(mod.exports.Example));
    if (!v.lab && !out.includes("ed-")) throw new Error("rendered nothing styled");
  } catch (e) { bad++; console.error(`${v.id}: React snippet failed: ${e.message}`); }
}
console.log(`${variants.length} plates checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
