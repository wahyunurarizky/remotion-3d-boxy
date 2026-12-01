import type { HairStyle } from "./types";

/**
 * Rambut = kumpulan balok [x, y, z, w, h, d] relatif terhadap PUSAT ATAS kepala.
 * Kepala standar: lebar 1.0, tinggi 0.92, dalam 0.9 → atas kepala di y=0, depan di z=+0.45.
 * Aturan gaya: balok tebal 0.12–0.3, sedikit menonjol dari kepala (0.03–0.06),
 * poni tidak rata (2–4 balok dengan tinggi berbeda) supaya terasa "hand-made".
 */
export type Block = [number, number, number, number, number, number];

const cap = (extraH = 0.18): Block[] => [
  [0, 0.06, -0.02, 1.08, extraH, 0.98], // tutup atas
  [-0.52, -0.16, -0.06, 0.08, 0.36, 0.9], // sisi kiri
  [0.52, -0.16, -0.06, 0.08, 0.36, 0.9], // sisi kanan
  [0, -0.18, -0.49, 1.06, 0.44, 0.08], // belakang
];

export const hairStyles: Record<HairStyle, Block[]> = {
  bald: [],
  short: [...cap(0.12), [0, -0.06, 0.47, 1.0, 0.12, 0.06]],
  messy: [
    ...cap(0.2),
    // gumpalan acak di atas
    [-0.28, 0.2, 0.1, 0.34, 0.16, 0.4],
    [0.18, 0.22, -0.12, 0.4, 0.18, 0.44],
    [0.32, 0.18, 0.2, 0.26, 0.12, 0.3],
    // poni tak rata
    [-0.34, -0.08, 0.47, 0.34, 0.2, 0.08],
    [0.02, -0.04, 0.48, 0.3, 0.14, 0.08],
    [0.33, -0.1, 0.47, 0.34, 0.22, 0.08],
  ],
  spiky: [
    ...cap(0.14),
    [-0.3, 0.24, 0.12, 0.2, 0.22, 0.2],
    [0, 0.3, 0.05, 0.22, 0.3, 0.22],
    [0.3, 0.24, 0.12, 0.2, 0.22, 0.2],
    [-0.15, 0.26, -0.25, 0.2, 0.26, 0.2],
    [0.18, 0.26, -0.25, 0.2, 0.26, 0.2],
    [0, -0.05, 0.47, 1.0, 0.12, 0.06],
  ],
  bob: [
    ...cap(0.16),
    [-0.53, -0.42, -0.02, 0.12, 0.62, 0.94],
    [0.53, -0.42, -0.02, 0.12, 0.62, 0.94],
    [0, -0.45, -0.5, 1.12, 0.7, 0.1],
    [0, -0.08, 0.47, 1.02, 0.2, 0.08],
  ],
  long: [
    ...cap(0.16),
    [-0.53, -0.55, -0.05, 0.12, 0.9, 0.9],
    [0.53, -0.55, -0.05, 0.12, 0.9, 0.9],
    [0, -0.75, -0.5, 1.1, 1.3, 0.12],
    [-0.25, -0.08, 0.47, 0.5, 0.2, 0.08],
    [0.28, -0.05, 0.47, 0.44, 0.14, 0.08],
  ],
  bun: [
    ...cap(0.14),
    [0, 0.3, -0.18, 0.4, 0.34, 0.4],
    [0, -0.05, 0.47, 1.0, 0.13, 0.06],
  ],
};
