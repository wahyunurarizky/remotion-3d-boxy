import { loadFont } from "@remotion/google-fonts/Montserrat";

// Montserrat 800/900 = font "heavy geometric" untuk caption kinetik.
export const { fontFamily: montserrat } = loadFont("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin"],
});
