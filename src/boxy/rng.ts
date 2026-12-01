/** Random & noise deterministik — WAJIB dipakai (bukan Math.random) supaya tiap render identik. */

export const mulberry32 = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const hash2 = (x: number, y: number, seed: number) => {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

const smooth = (t: number) => t * t * (3 - 2 * t);

/** Value noise 2D, output 0..1 */
export const noise2 = (x: number, y: number, seed = 1) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = smooth(x - xi);
  const yf = smooth(y - yi);
  const a = hash2(xi, yi, seed);
  const b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed);
  const d = hash2(xi + 1, yi + 1, seed);
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
};

/** Fractal noise (beberapa oktaf), output kira-kira 0..1 */
export const fbm = (x: number, y: number, seed = 1, octaves = 4) => {
  let amp = 0.5;
  let freq = 1;
  let sum = 0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += noise2(x * freq, y * freq, seed + i * 17) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return sum / norm;
};

/** Variasi kecil warna hex (±amount pada lightness kasar). */
export const jitterColor = (hex: string, r: number, amount = 0.06) => {
  const n = parseInt(hex.slice(1), 16);
  const k = 1 + (r - 0.5) * 2 * amount;
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  const rr = c((n >> 16) & 255);
  const gg = c((n >> 8) & 255);
  const bb = c(n & 255);
  return `#${((rr << 16) | (gg << 8) | bb).toString(16).padStart(6, "0")}`;
};
