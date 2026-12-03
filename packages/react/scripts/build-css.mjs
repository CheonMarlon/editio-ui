// Concatenates the editorial CSS into dist/. Order matters: tokens first.
import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src", "editorial");
const dist = join(root, "dist");
const files = ["tokens", "buttons", "choices", "fields", "backgrounds", "type", "disclosure", "feedback", "motion", "showcase"];

await mkdir(join(dist, "editorial"), { recursive: true });

const banner = `/*! Editio Editorial. Plain CSS, no runtime. https://github.com/CheonMarlon/editio-ui (MIT) */\n`;
let out = banner;
for (const name of files) {
  const css = await readFile(join(src, `${name}.css`), "utf8");
  out += `\n${css.trim()}\n`;
  await copyFile(join(src, `${name}.css`), join(dist, "editorial", `${name}.css`));
}
await writeFile(join(dist, "editorial.css"), out);

// Optional: drop-in web fonts for people who are not self-hosting.
await copyFile(join(src, "fonts.css"), join(dist, "editorial-fonts.css"));

console.log(`editorial.css  ${(out.length / 1024).toFixed(1)} kB`);
