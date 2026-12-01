import { hairColors, skinTones } from "../../theme";
import type { CharacterSpec } from "../types";

/** Tokoh tua bijak / pejabat lokal. */
export const pakDarto: CharacterSpec = {
  id: "pak-darto",
  name: "Pak Darto",
  role: "Bapak-bapak bijak (pak RT / kakek / pejabat). Bicara pelan, suka menasihati.",
  skin: skinTones.brown,
  hair: { style: "short", color: hairColors.grey },
  brows: { color: hairColors.grey, thickness: 0.08 },
  facialHair: { type: "mustache", color: hairColors.grey },
  glasses: { color: "#2A2A2A" },
  blush: false,
  outfit: {
    top: "jacket",
    topColor: "#7A4E2E",
    vest: "#E9D9B8",
    bottom: "pants",
    bottomColor: "#2B2B2B",
    shoes: "#3B2A1E",
    soles: "#2A1D14",
  },
};
