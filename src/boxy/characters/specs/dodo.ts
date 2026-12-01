import { hairColors, palette, skinTones } from "../../theme";
import type { CharacterSpec } from "../types";

/** Bocil penasaran: skala kecil, selalu kaget. */
export const dodo: CharacterSpec = {
  id: "dodo",
  name: "Dodo",
  role: "Anak kecil penasaran, gampang kaget, sering bertanya polos.",
  scale: 0.78,
  skin: skinTones.light,
  hair: { style: "messy", color: hairColors.brown },
  headwear: { type: "beanie", color: palette.danger, accent: "#B8423C" },
  eyes: { size: 1.1 },
  outfit: {
    top: "tee",
    topColor: "#58B7E8",
    bottom: "shorts",
    bottomColor: "#F2F2F2",
    shoes: palette.danger,
    soles: palette.paper,
  },
};
