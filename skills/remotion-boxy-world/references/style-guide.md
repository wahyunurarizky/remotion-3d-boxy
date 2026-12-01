# Style guide visual

## 1. Skala dunia

- **1 unit = lebar kepala karakter standar.**
- Karakter dewasa: tinggi ±2.2 unit (termasuk rambut). Anak: `scale: 0.75–0.8`. Raksasa/bos: `1.4–2`.
- Tile lantai: 1 × 1 unit. Pintu rumah ±1 unit. Pohon ±2.4. Menara 6 lantai ±4.8.
- Voxel pulau latar: 0.5–0.7 unit (lebih kasar = terasa jauh).

## 2. Proporsi karakter (dari rig, jangan diubah per karakter)

| Bagian | Ukuran (w × h × d) | Catatan |
|---|---|---|
| Kepala | 1.00 × 0.92 × 0.90 | bevel 0.06, ±45% tinggi total |
| Badan | 0.72 × 0.62 × 0.42 | lebih sempit dari kepala |
| Lengan | 0.22 × 0.60 | pivot di bahu, tangan = balok kulit |
| Kaki | 0.28 × 0.30 | pendek, sepatu 0.32 × 0.14 × 0.44 + sol |

Silhouette harus terbaca dari jauh: kepala besar + rambut/headwear khas + 1 warna baju dominan.

## 3. Palet

Semua di `src/boxy/theme.ts`. Kelompok:

- **Atmosfer**: skyTop `#6FBCEB` → skyHorizon `#DCEFFB`, fog `#CFE6F5`.
- **Air**: waterDeep `#3A97D4`, waterShallow `#7CCFE6`.
- **Tanah**: grass `#8ACF67` (seam `#5E9F46`), sand `#E8CE95`, snow `#F3F6F8`, stone `#A8AEB5`.
- **Vegetasi**: leaf `#3F8F3B`, leafLight `#5AAA4D`, pine `#2F6A3B`, cactus `#5DAA45`, trunk `#6B4A2F`.
- **Aksen merek/UI**: accent `#5BE38D`, accentDark `#1F6B45`, ink `#13201A`, paper `#FFFFFF`, gold `#F4CF5B`, danger `#F2635B`.
- **Kulit**: `skinTones.light/warm/tan/brown/deep`. **Rambut**: `hairColors.*`.

Aturan:
- Dunia memakai warna alam yang **cerah tapi sedikit pastel**; saturasi tinggi hanya untuk aksen & caption.
- Per karakter maksimal **4–5 warna** (kulit, rambut, atasan, bawahan, sepatu/aksen).
- Warna aksen merek hanya untuk hal penting (UI, objek kunci cerita, jendela menyala).
- Ganti nuansa channel = ubah `accent/accentDark/accentGlow` saja.

## 4. Material & bentuk

- `MeshStandardMaterial`, roughness 0.8, metalness 0 → tampilan mainan plastik/clay.
- `RBox` (bevel ±8% sisi terpendek) untuk semua benda; `Box` tajam hanya untuk decal wajah, tile, voxel terrain.
- Detail = balok tipis (decal) ditempel 0.005–0.01 di depan permukaan, bukan tekstur.
- Logam/kaca "palsu": roughness 0.35–0.4 atau `emissive` kecil (jendela, lampu).
- Variasi alami: `jitterColor(hex, rng(), 0.05–0.08)` per tile/daun supaya tidak flat.

## 5. Cahaya & langit (`Lighting`, `skyGradient`, `fogFor`)

- Matahari: directional dari (-14, 22, 12), warna `#FFF6E8`, intensitas 2.4, shadow PCF soft 2048.
- Fill: hemisphere (langit `skyHorizon`, tanah `grassSeam`) 1.05 + ambient 0.25.
- Tone mapping ACES, exposure 1.05.
- Kabut: 22–75 unit untuk shot darat, 60–160 untuk aerial.
- Mood alternatif: `golden` (sore, oranye) dan `night` (biru tua, cahaya lemah, jendela menyala jadi fokus).

## 6. Komposisi frame 9:16

- Lebar frame hanya 56% dari tingginya → jangan taruh dua karakter berjauhan lebih dari ±1.5 unit dalam shot medium.
- Horizon/garis air di 35–50% tinggi frame. Langit kosong di atas = ruang untuk title card.
- Karakter utama di tengah atau sepertiga; caption besar boleh menimpa badan karakter (gaya referensi), jangan menimpa wajah.
- Selalu ada lapisan kedalaman: lantai depan → karakter/props → air → pulau → awan.

## 7. Do & Don't

| Do | Don't |
|---|---|
| Bentuk dari balok, sudut sedikit bulat | Bola, silinder, model GLTF realistis |
| Wajah decal piksel, ekspresi lewat alis+mulut | Mata bulat kartun/anime, tekstur wajah |
| Warna dari theme | Hex acak di komponen |
| Gerak pelan terus-menerus | Shot diam total > 1 detik |
| Pulau & air di latar | Lantai tak berujung tanpa horizon |
| Caption singkat KAPITAL | Paragraf teks di layar |
