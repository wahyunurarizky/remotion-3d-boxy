import { Config } from "@remotion/cli/config";

// Wajib untuk scene three.js: WebGL di Chrome headless.
// "angle" bekerja di mac/linux dengan GPU; di server tanpa GPU pakai "swangle".
Config.setChromiumOpenGlRenderer("angle");
Config.setVideoImageFormat("jpeg");
Config.setConcurrency(1);
// Kalau download Chrome Headless Shell diblokir jaringan, isi env REMOTION_BROWSER:
if (process.env.REMOTION_BROWSER) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}
