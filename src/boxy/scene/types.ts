import type { ShotDef, ShotId } from "../camera/shots";
import type { Action, Expression } from "../characters/types";
import type { Vec3 } from "../primitives";
import type { EnvironmentId } from "../world/environments";

/** Satu karakter di dalam scene. */
export type CastSpec = {
  /** id dari characters/registry.ts */
  id: string;
  position?: Vec3;
  /** Jalan dari position ke walkTo sepanjang scene (action otomatis "walk" jika tidak diisi). */
  walkTo?: Vec3;
  facing?: number;
  expression?: Expression;
  action?: Action;
  talking?: boolean;
  gaze?: [number, number];
  /** id aset yang dipegang (mis. "key"). */
  holding?: string;
};

/** Satu aset di dalam scene (di luar aset bawaan environment). */
export type PropSpec = {
  /** id dari assets/registry.ts */
  asset: string;
  position: Vec3;
  rotation?: Vec3;
  scale?: number;
  seed?: number;
  /** props khusus komponen aset, mis. { title: "PENDUDUK", value: "0" } */
  props?: Record<string, unknown>;
  /** Muncul "pop" mulai detik ke-n dalam scene. */
  appearAt?: number;
};

export type CaptionSpec = {
  big?: string;
  sub?: string;
  highlight?: string[];
  subPosition?: "above" | "below";
  y?: number;
  /** detik mulai dalam scene (default 0) */
  at?: number;
  /** detik selesai (default akhir scene) */
  until?: number;
};

export type SceneSpec = {
  /** Nama pendek untuk dokumentasi/debug. */
  name?: string;
  /** Durasi detik. Patokan gaya: 1.5–3.5 detik per scene (potongan cepat). */
  seconds: number;
  environment?: EnvironmentId | "none";
  envSeed?: number;
  mood?: "day" | "golden" | "night";
  shot?: ShotId | ShotDef;
  /** Titik fokus kamera. Default: posisi cast pertama. */
  focus?: Vec3;
  cast?: CastSpec[];
  props?: PropSpec[];
  title?: { kicker?: string; title: string; icon?: string };
  captions?: CaptionSpec[];
  labels?: { text: string; x: number; y: number; variant?: "dark" | "accent"; tilt?: number; at?: number }[];
  badge?: string;
  numberBadge?: number | string;
  subtitle?: string;
  /** File di /public, mis. "vo/ep1-s1.mp3" */
  voice?: string;
  sfx?: { src: string; at?: number; volume?: number }[];
};

export type EpisodeSpec = {
  /** id composition di Remotion (huruf, angka, -). */
  id: string;
  title: string;
  handle?: string;
  counters?: { icon: string; value: string | number }[];
  /** Musik latar di /public, volume kecil (0.15–0.25). */
  music?: { src: string; volume?: number };
  scenes: SceneSpec[];
};
