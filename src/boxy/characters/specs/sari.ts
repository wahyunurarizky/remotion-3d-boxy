import { hairColors, palette, skinTones } from "../../theme";
import type { CharacterSpec } from "../types";

/** Sahabat host: kritis, logis, sering jadi "suara penonton". */
export const sari: CharacterSpec = {
  id: "sari",
  name: "Sari",
  role: "Teman host yang kritis & logis. Mengajukan pertanyaan penonton, ekspresi skeptis.",
  skin: skinTones.tan,
  hair: { style: "bob", color: hairColors.black },
  brows: { thickness: 0.06 },
  outfit: {
    top: "tee",
    topColor: palette.gold,
    bottom: "shorts",
    bottomColor: "#4F7CC4",
    shoes: palette.paper,
    soles: "#D7DCE0",
  },
};
