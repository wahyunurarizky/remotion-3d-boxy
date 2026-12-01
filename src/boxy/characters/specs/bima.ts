import { hairColors, palette, skinTones } from "../../theme";
import type { CharacterSpec } from "../types";

/** Host utama channel: ceria, sok tahu, suka menjelaskan sambil menunjuk. */
export const bima: CharacterSpec = {
  id: "bima",
  name: "Bima",
  role: "Host/narator utama. Energik, sok tahu tapi lucu, sering menunjuk papan info.",
  skin: skinTones.warm,
  hair: { style: "spiky", color: hairColors.darkBrown },
  headwear: { type: "cap", color: palette.accent, accent: palette.accentDark },
  outfit: {
    top: "hoodie",
    topColor: "#F4F1EA",
    bottom: "pants",
    bottomColor: "#2D3E5C",
    shoes: palette.accentDark,
    soles: palette.paper,
    chestMark: palette.accent,
  },
};
