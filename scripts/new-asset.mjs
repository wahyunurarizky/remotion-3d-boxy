#!/usr/bin/env node
// Pemakaian: npm run new:asset -- nama-aset [kategori]
import fs from "node:fs";
import path from "node:path";

const raw = (process.argv[2] || "").trim();
const category = process.argv[3] || "prop";
if (!raw) {
  console.error("Pakai: npm run new:asset -- nama-aset [nature|sky|building|prop|icon]");
  process.exit(1);
}
const id = raw.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()); // camelCase id
const Comp = id[0].toUpperCase() + id.slice(1);
const dir = path.resolve("src/boxy/assets");
const file = path.join(dir, "custom", `${Comp}.tsx`);
fs.mkdirSync(path.dirname(file), { recursive: true });
if (fs.existsSync(file)) {
  console.error(`Sudah ada: ${file}`);
  process.exit(1);
}
fs.writeFileSync(
  file,
  `import React from "react";
import { Box, RBox } from "../../primitives";
import { palette } from "../../theme";
import type { AssetBaseProps } from "../nature";

/**
 * ${Comp} — jelaskan bentuknya di sini.
 * Aturan: origin di dasar (y=0), bangun dari RBox/Box saja, warna dari palette,
 * ukuran mengikuti skala dunia (karakter tinggi ±2.2 unit, pintu ±1.0, pohon ±2.4).
 */
export const ${Comp}: React.FC<AssetBaseProps & { color?: string }> = ({
  position,
  rotation,
  scale = 1,
  color = palette.accent,
}) => (
  <group position={position} rotation={rotation} scale={scale}>
    <RBox size={[1, 1, 1]} color={color} position={[0, 0.5, 0]} />
    <Box size={[0.6, 0.04, 0.6]} color={palette.ink} position={[0, 1.02, 0]} castShadow={false} />
  </group>
);
`,
);
const regPath = path.join(dir, "registry.ts");
let reg = fs.readFileSync(regPath, "utf8");
reg = reg.replace("// @new-asset-import", `import { ${Comp} } from "./custom/${Comp}";\n// @new-asset-import`);
reg = reg.replace(
  "  // @new-asset-entry",
  `  ${id}: { component: ${Comp}, category: "${category}", description: "TODO: deskripsi + props", footprint: [1, 1] },\n  // @new-asset-entry`,
);
fs.writeFileSync(regPath, reg);
console.log(`✔ Aset dibuat: ${file}\n✔ Terdaftar dengan id "${id}"\n→ Bentuk ulang komponennya, isi description & footprint, cek di composition "AssetGallery".`);
