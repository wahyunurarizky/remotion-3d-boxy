import type { Vec3 } from "../primitives";

export type CamKey = { pos: Vec3; target: Vec3; fov?: number };
export type ShotDef = { from: CamKey; to?: CamKey; ease?: "linear" | "inOut" | "out" | "in"; shake?: number };

/**
 * PRESET SHOT (vertikal 9:16). `f` = titik fokus (biasanya posisi kaki karakter).
 * Patokan framing gaya ini:
 *  - medium/hero: kamera sedikit di bawah mata (y≈1.3–1.6), karakter mengisi ±45–55% tinggi frame,
 *    horizon/garis air di ±40–50% tinggi frame, ada ruang kosong di atas untuk judul.
 *  - closeup: kepala mengisi ±40% frame, untuk punchline/ekspresi.
 *  - aerial: peta dunia dari atas miring (~65°), untuk pembuka/penutup.
 *  - Hampir setiap shot punya gerak pelan (push-in / drift) — jangan diam total.
 */
export const shots = {
  hero: (f: Vec3): ShotDef => ({
    from: { pos: [f[0], f[1] + 1.35, f[2] + 8.2], target: [f[0], f[1] + 1.15, f[2]], fov: 40 },
    to: { pos: [f[0], f[1] + 1.4, f[2] + 7.0], target: [f[0], f[1] + 1.3, f[2]], fov: 40 },
    ease: "inOut",
  }),
  medium: (f: Vec3): ShotDef => ({
    from: { pos: [f[0] + 0.3, f[1] + 1.5, f[2] + 6.4], target: [f[0], f[1] + 1.2, f[2]], fov: 42 },
    to: { pos: [f[0] - 0.2, f[1] + 1.55, f[2] + 5.8], target: [f[0], f[1] + 1.3, f[2]], fov: 42 },
    ease: "inOut",
  }),
  closeup: (f: Vec3): ShotDef => ({
    from: { pos: [f[0], f[1] + 1.65, f[2] + 4.2], target: [f[0], f[1] + 1.4, f[2]], fov: 40 },
    to: { pos: [f[0], f[1] + 1.7, f[2] + 3.7], target: [f[0], f[1] + 1.5, f[2]], fov: 40 },
    ease: "out",
  }),
  lowHero: (f: Vec3): ShotDef => ({
    from: { pos: [f[0] + 0.6, f[1] + 0.5, f[2] + 6.2], target: [f[0], f[1] + 1.5, f[2]], fov: 46 },
    to: { pos: [f[0] - 0.4, f[1] + 0.6, f[2] + 5.6], target: [f[0], f[1] + 1.5, f[2]], fov: 46 },
    ease: "inOut",
  }),
  wide: (f: Vec3): ShotDef => ({
    from: { pos: [f[0], f[1] + 3.2, f[2] + 13], target: [f[0], f[1] + 1.2, f[2] - 2], fov: 42 },
    to: { pos: [f[0], f[1] + 3.0, f[2] + 11], target: [f[0], f[1] + 1.2, f[2] - 2], fov: 42 },
    ease: "inOut",
  }),
  aerial: (f: Vec3): ShotDef => ({
    from: { pos: [f[0], 52, f[2] + 26], target: [f[0], 0, f[2] - 1], fov: 40 },
    to: { pos: [f[0], 46, f[2] + 22], target: [f[0], 0, f[2] - 1], fov: 40 },
    ease: "inOut",
  }),
  aerialDive: (f: Vec3): ShotDef => ({
    from: { pos: [f[0], 40, f[2] + 20], target: [f[0], 0, f[2]], fov: 40 },
    to: { pos: [f[0], f[1] + 2.4, f[2] + 6], target: [f[0], f[1] + 1.2, f[2]], fov: 42 },
    ease: "inOut",
  }),
  topDown: (f: Vec3): ShotDef => ({
    from: { pos: [f[0], 15, f[2] + 6], target: [f[0], 0, f[2]], fov: 42 },
    to: { pos: [f[0], 12, f[2] + 5], target: [f[0], 0, f[2]], fov: 42 },
    ease: "inOut",
  }),
  groundSweep: (f: Vec3): ShotDef => ({
    from: { pos: [f[0] - 4, f[1] + 0.9, f[2] + 8.5], target: [f[0], f[1] + 0.9, f[2]], fov: 46 },
    to: { pos: [f[0] + 1.5, f[1] + 1.0, f[2] + 5.5], target: [f[0], f[1] + 0.8, f[2]], fov: 46 },
    ease: "inOut",
  }),
  orbit: (f: Vec3): ShotDef => ({
    // CameraRig menginterpolasi sudut untuk shot ber-tag orbit (lihat CameraRig)
    from: { pos: [f[0] - 3.5, f[1] + 1.6, f[2] + 5], target: [f[0], f[1] + 1.2, f[2]], fov: 42 },
    to: { pos: [f[0] + 3.5, f[1] + 1.6, f[2] + 5], target: [f[0], f[1] + 1.2, f[2]], fov: 42 },
    ease: "inOut",
  }),
} as const;

export type ShotId = keyof typeof shots;
