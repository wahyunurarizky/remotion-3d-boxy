#!/usr/bin/env node
// Pemakaian: npm run new:character -- nama-karakter
import fs from "node:fs";
import path from "node:path";

const id = (process.argv[2] || "").trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
if (!id) {
  console.error("Pakai: npm run new:character -- nama-karakter");
  process.exit(1);
}
const camel = id.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const title = id.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
const dir = path.resolve("src/boxy/characters");
const file = path.join(dir, "specs", `${id}.ts`);
if (fs.existsSync(file)) {
  console.error(`Sudah ada: ${file}`);
  process.exit(1);
}
const tpl = fs.readFileSync(path.join(dir, "specs", "_template.ts"), "utf8");
fs.writeFileSync(file, tpl.replaceAll("__NAME__", camel).replaceAll("__ID__", id).replaceAll("__TITLE__", title));

const regPath = path.join(dir, "registry.ts");
let reg = fs.readFileSync(regPath, "utf8");
reg = reg.replace(
  "// @new-character-import",
  `import { ${camel} } from "./specs/${id}";\n// @new-character-import`,
);
reg = reg.replace("  // @new-character-entry", `  "${id}": ${camel},\n  // @new-character-entry`);
fs.writeFileSync(regPath, reg);
console.log(`✔ Karakter dibuat: ${file}\n✔ Terdaftar di registry dengan id "${id}"\n→ Edit spec-nya, lalu cek composition "CharacterSheet" di Remotion Studio.`);
