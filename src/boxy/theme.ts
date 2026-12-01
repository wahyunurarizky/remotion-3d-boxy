/**
 * BOXY THEME — satu-satunya sumber warna, ukuran & material.
 * Semua aset/karakter WAJIB mengambil warna dari sini (atau dari spec karakter),
 * jangan hardcode hex baru di komponen supaya dunia tetap konsisten.
 */

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/** 1 unit three.js = 1 "voxel" = lebar kepala karakter standar. */
export const UNIT = 1;

export const palette = {
  // Langit & atmosfer
  skyTop: "#6FBCEB",
  skyHorizon: "#DCEFFB",
  fog: "#CFE6F5",

  // Air
  waterDeep: "#3A97D4",
  waterShallow: "#7CCFE6",
  foam: "#EAF8FF",

  // Tanah
  grass: "#8ACF67",
  grassLight: "#A3DC80",
  grassSeam: "#5E9F46",
  sand: "#E8CE95",
  sandSeam: "#C9AA6C",
  dirt: "#9C7350",
  stone: "#A8AEB5",
  stoneDark: "#7A8189",
  snow: "#F3F6F8",

  // Vegetasi
  leaf: "#3F8F3B",
  leafLight: "#5AAA4D",
  leafDark: "#2E6E32",
  pine: "#2F6A3B",
  cactus: "#5DAA45",
  trunk: "#6B4A2F",

  // Awan
  cloud: "#FFFFFF",
  cloudShade: "#DCE3EA",

  // Bangunan / props netral
  wallWhite: "#ECEFF1",
  wallShade: "#CDD3D8",
  roof: "#D9604C",
  wood: "#B5835A",
  metal: "#5D6670",
  board: "#18221D",

  // Aksen merek (UI + props penting). Ganti di sini = ganti seluruh nuansa channel.
  accent: "#5BE38D",
  accentDark: "#1F6B45",
  accentGlow: "#9CFFC0",
  ink: "#13201A",
  paper: "#FFFFFF",
  gold: "#F4CF5B",
  danger: "#F2635B",

  // Kulit & wajah
  blush: "#F08F8F",
  mouthDark: "#3A1E1E",
  tongue: "#E2716F",
  eyeWhite: "#FFFFFF",
  pupil: "#141414",
} as const;

export type PaletteKey = keyof typeof palette;

export const skinTones = {
  light: "#F3D2B0",
  warm: "#E7BC93",
  tan: "#D19E72",
  brown: "#A86F48",
  deep: "#6E4630",
} as const;

export const hairColors = {
  black: "#1C1C20",
  darkBrown: "#3E2A20",
  brown: "#6A4630",
  blonde: "#E1BC6A",
  ginger: "#C8622E",
  grey: "#B9BDC2",
  white: "#F1F1F1",
} as const;

/** Material default: matte, tanpa metal, sedikit roughness — tampilan "clay/plastik mainan". */
export const material = {
  roughness: 0.82,
  metalness: 0,
  /** Radius bevel untuk RBox, relatif terhadap sisi terpendek. */
  bevel: 0.08,
} as const;

/** Tipografi UI overlay. */
export const typography = {
  family: "Montserrat, 'Arial Black', system-ui, sans-serif",
  weightHeavy: 900,
  weightBold: 800,
} as const;
