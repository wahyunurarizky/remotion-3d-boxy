/**
 * Spesifikasi karakter = DATA saja. Rig (BoxyCharacter) yang membangun bentuknya.
 * Menambah karakter baru cukup bikin 1 file spec di ./specs lalu daftarkan di registry.ts.
 */

export type HairStyle = "messy" | "short" | "spiky" | "bob" | "long" | "bun" | "bald";
export type HeadwearType = "none" | "headband" | "cap" | "beanie" | "hardhat" | "crown";
export type TopType = "tee" | "longsleeve" | "hoodie" | "jacket" | "dress";
export type BottomType = "shorts" | "pants" | "skirt";

export type CharacterSpec = {
  /** id unik kebab-case, dipakai di scene: cast: [{ id: "kotak" }] */
  id: string;
  name: string;
  /** Peran/kepribadian singkat — dipakai Claude saat menulis naskah. */
  role: string;
  /** Skala total. 1 = dewasa/standar (tinggi ±2.2 unit). Anak ±0.8, raksasa 1.5+. */
  scale?: number;
  skin: string;
  blush?: string | false;
  hair: { style: HairStyle; color: string };
  eyes?: { pupil?: string; white?: string; size?: number };
  brows?: { color?: string; thickness?: number };
  /** Kumis/jenggot sederhana (blok di bawah hidung / dagu). */
  facialHair?: { type: "mustache" | "beard"; color: string };
  glasses?: { color: string };
  headwear?: { type: HeadwearType; color: string; accent?: string };
  outfit: {
    top: TopType;
    topColor: string;
    /** Warna lengan; default = topColor (tee: lengan pendek pakai skin di bawahnya). */
    sleeveColor?: string;
    /** Rompi/jersey di atas baju (opsional). */
    vest?: string;
    bottom: BottomType;
    bottomColor: string;
    shoes: string;
    soles?: string;
    /** Badge/ID card kecil di dada (warna). */
    badge?: string;
    /** Logo blok kecil di dada (warna). */
    chestMark?: string;
  };
  /** Prop yang dipegang tangan kanan (id aset dari asset registry). */
  holding?: string;
};

export type Expression =
  | "neutral"
  | "happy"
  | "surprised"
  | "worried"
  | "angry"
  | "smug"
  | "wink"
  | "sleepy";

export type Action =
  | "idle"
  | "talk" // idle + gestur tangan kecil
  | "wave"
  | "point" // menunjuk ke kanan layar
  | "present" // dua tangan terbuka
  | "walk"
  | "run"
  | "jump"
  | "think" // tangan di dagu
  | "cheer"; // dua tangan ke atas
