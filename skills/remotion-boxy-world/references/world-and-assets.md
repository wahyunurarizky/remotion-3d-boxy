# Dunia & aset

## Environment preset (`environment` di SceneSpec)

| id | Isi | Cocok untuk |
|---|---|---|
| `meadow` | Lantai tile rumput, bunga, pohon & semak di belakang, laut + 3 pulau latar, awan | default, dialog, perkenalan |
| `desert` | Tile pasir, kaktus, batu | "tempat kosong", perjalanan, panas |
| `snow` | Tile salju, cemara bersalju | dingin, penutup, variasi |
| `forest` | Rumput terang + banyak pohon | petualangan, tersesat |
| `worldMap` | Laut luas + 6 pulau beda bioma + awan rendah | pembuka/penutup **aerial**, peta |
| `none` | Kosong (hanya langit) | studio/galeri/scene custom |

`envSeed` mengubah susunan pohon/awan; `mood`: `day` (default), `golden`, `night`.
**Area aman karakter**: x −6..6, z −4..6 (environment tidak menaruh pohon di dekat titik 0,0,1).

## Bahan pembentuk dunia (`world/terrain.tsx`)

- `Ground` — grid tile instanced: `size`, `tile`, `color`, `seam`, `bumpiness`.
- `Water` — bidang air, y = −0.35.
- `VoxelIsland` — pulau prosedural: `radius` (voxel), `voxel` (ukuran), `maxHeight`, `biome`
  (`grass|forest|desert|snow|mountain`), `trees` (kepadatan pohon mini), `seed`.
- `Instanced` — render ribuan box `{p, s, c}` dalam 1 draw call. Pakai untuk apa pun yang berulang banyak.

## Katalog aset (`assets/registry.ts`)

| id | Kategori | Props penting |
|---|---|---|
| `tree` | nature | `leaf`, `trunk`, `seed` |
| `pineTree` | nature | `snow`, `seed` |
| `cactus` | nature | `seed` |
| `bush` | nature | `color`, `seed` |
| `rock` | nature | `seed` |
| `flower` | nature | `color` |
| `cloud` | sky | `seed`, `drift` |
| `signboard` | prop | `title`, `value`, `valueColor`, `width` |
| `tower` | building | `floors`, `label`, `glow` |
| `podium` | prop | `top`, `label` |
| `house` | building | `wall`, `roof` |
| `flag` | prop | `color`, `color2` |
| `key` | icon | `spin`, `color` |
| `crate` | prop | — |
| `monolith` | prop | `color`, `base` |

Semua aset menerima `position`, `rotation`, `scale`, `seed`. Di SceneSpec:

```ts
props: [
  { asset: "signboard", position: [1.1, 0, -1.3], rotation: [0, -0.25, 0], props: { title: "PENDUDUK", value: "0" } },
  { asset: "tower", position: [-1.6, 0, -1.4], scale: 0.8, appearAt: 0.3 }, // muncul pop di detik 0.3
]
```

Lihat semuanya di composition **AssetGallery**.

## Menambah aset baru

1. `npm run new:asset -- namaAset kategori` → membuat `src/boxy/assets/custom/NamaAset.tsx` + entri registry.
2. Bangun bentuknya:
   - Origin di **dasar** benda (y = 0), menghadap +Z.
   - Hanya `RBox`/`Box` (+ `TextPlane` untuk tulisan). Warna dari `palette`.
   - Skala mengikuti dunia (lihat style-guide §1). Bandingkan dengan karakter tinggi 2.2.
   - 3–15 balok biasanya cukup. Detail kecil = decal tipis.
   - Benda yang berulang ratusan kali → `Instanced`.
   - Animasi (berputar, berkedip, berkibar) dari `useCurrentFrame()`.
   - Variasi acak → prop `seed` + `mulberry32(seed)`.
3. Isi `description` (bentuk + props) dan `footprint` [lebar, tinggi] di registry — ini yang dibaca Claude saat menyusun scene.
4. Cek di AssetGallery.

### Contoh pola cepat

- **Kendaraan**: badan RBox panjang + kabin RBox lebih kecil + 4 roda RBox gelap (kotak, bukan silinder) + lampu emissive.
- **Makanan**: tumpukan RBox warna kontras (mis. burger = 5 lapis), sedikit offset acak.
- **Gedung**: ulangi lantai seperti `Tower`, jendela = decal emissive.
- **Hewan**: lihat characters.md §non-manusia.

## Menambah environment baru

Tambahkan komponen di `world/environments.tsx` (gabungan `Ground` + `Water` + `DistantIslands`/`VoxelIsland` +
aset sebar via `scatter(seed, n, avoidRadius)` + `CloudLayer`), lalu daftarkan di objek `environments`.
Contoh ide: `city` (tile abu + rumah/tower), `beach` (pasir + air dekat + pohon kelapa kotak), `moon` (tile abu gelap, mood night).
