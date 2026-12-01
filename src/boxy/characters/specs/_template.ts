/**
 * TEMPLATE KARAKTER BARU
 * 1. Jalankan:  npm run new:character -- nama-karakter   (atau copy file ini manual)
 * 2. Isi spec di bawah (ambil warna dari theme.ts bila bisa).
 * 3. Daftarkan di ../registry.ts  (script new:character melakukannya otomatis).
 * 4. Cek di Remotion Studio: composition "CharacterSheet".
 */
import { hairColors, palette, skinTones } from "../../theme";
import type { CharacterSpec } from "../types";

export const __NAME__: CharacterSpec = {
  id: "__ID__",
  name: "__TITLE__",
  role: "Jelaskan peran & kepribadian dalam 1 kalimat.",
  scale: 1,
  skin: skinTones.warm,
  hair: { style: "short", color: hairColors.black }, // messy | short | spiky | bob | long | bun | bald
  headwear: { type: "none", color: palette.accent }, // none | headband | cap | beanie | hardhat | crown
  outfit: {
    top: "tee", // tee | longsleeve | hoodie | jacket | dress
    topColor: palette.paper,
    bottom: "pants", // shorts | pants | skirt
    bottomColor: "#2D3E5C",
    shoes: palette.ink,
    soles: palette.paper,
  },
};
