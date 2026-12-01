import type React from "react";
import { Bush, Cactus, Cloud, Flower, PineTree, Rock, Tree } from "./nature";
import { Crate, Flag, House, Key, Monolith, Podium, Signboard, Tower } from "./props";
// @new-asset-import (jangan hapus baris ini — dipakai scripts/new-asset.mjs)

export type AssetCategory = "nature" | "sky" | "building" | "prop" | "icon";

export type AssetEntry = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: React.FC<any>;
  category: AssetCategory;
  /** Deskripsi + props penting — dibaca Claude saat menyusun scene. */
  description: string;
  /** Kira-kira lebar x tinggi (unit) untuk penataan & framing. */
  footprint: [number, number];
};

export const assets = {
  tree: { component: Tree, category: "nature", description: "Pohon kanopi kubus. props: leaf, trunk, seed", footprint: [1.4, 2.4] },
  pineTree: { component: PineTree, category: "nature", description: "Cemara bertingkat. props: snow(bool), seed", footprint: [1.2, 2.6] },
  cactus: { component: Cactus, category: "nature", description: "Kaktus kolom + lengan acak. props: seed", footprint: [0.9, 1.8] },
  bush: { component: Bush, category: "nature", description: "Semak rendah. props: color, seed", footprint: [1, 0.5] },
  rock: { component: Rock, category: "nature", description: "Batu abu. props: seed", footprint: [1, 0.5] },
  flower: { component: Flower, category: "nature", description: "Bunga kecil. props: color", footprint: [0.2, 0.4] },
  cloud: { component: Cloud, category: "sky", description: "Awan voxel melayang. props: seed, drift (unit/frame)", footprint: [4, 0.6] },
  signboard: { component: Signboard, category: "prop", description: "Papan info bertiang. props: title, value, valueColor, width", footprint: [1.6, 2.4] },
  tower: { component: Tower, category: "building", description: "Menara bertingkat, jendela menyala, antena berkedip. props: floors, label, glow", footprint: [1.9, 5] },
  podium: { component: Podium, category: "prop", description: "Podium/kotak suara. props: top(color), label", footprint: [1.3, 0.9] },
  house: { component: House, category: "building", description: "Rumah kotak atap bertingkat. props: wall, roof", footprint: [2.7, 2.5] },
  flag: { component: Flag, category: "prop", description: "Bendera berkibar 2 warna. props: color, color2", footprint: [1.2, 2.6] },
  key: { component: Key, category: "icon", description: "Kunci emas berputar. props: spin, color", footprint: [0.5, 1.2] },
  crate: { component: Crate, category: "prop", description: "Peti kayu.", footprint: [0.8, 0.8] },
  monolith: { component: Monolith, category: "prop", description: "Layar/monolit hitam di atas alas warna aksen (kursi kosong, TV, portal). props: color, base", footprint: [1, 1.6] },
  // @new-asset-entry (jangan hapus baris ini)
} satisfies Record<string, AssetEntry>;

export type AssetId = keyof typeof assets;

export const getAsset = (id: string): AssetEntry => {
  const a = (assets as Record<string, AssetEntry>)[id];
  if (!a) throw new Error(`Aset "${id}" belum terdaftar di assets/registry.ts`);
  return a;
};
