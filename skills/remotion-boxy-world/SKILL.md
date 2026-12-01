---
name: remotion-boxy-world
description: Panduan karakter & dunia untuk membuat short video vertikal 9:16 di Remotion bergaya 3D boxy/voxel (karakter chibi kepala kubus, pulau voxel, awan balok, caption kinetik). Pakai saat diminta membuat episode/scene/video baru bertema apa pun, menambah karakter, menambah aset/props, atau mengatur kamera, caption, dan gaya visual di repo remotion-3d-boxy.
---

# Remotion Boxy World

Skill ini adalah "bible" visual + cara kerja untuk channel short video 3D bergaya boxy.
Semua video dibuat dari kit komponen di repo ini (`src/boxy/*`), jadi tugas utamamu biasanya
**menulis data** (EpisodeSpec, CharacterSpec, aset kecil), bukan menulis ulang engine.

## Kapan dipakai

- "Bikin video/episode tentang X" → tulis `EpisodeSpec` baru (lihat alur di bawah).
- "Tambah karakter Y" → `npm run new:character -- y`, isi spec. Baca `references/characters.md`.
- "Tambah aset/props Z" → `npm run new:asset -- z kategori`, bangun dari `RBox`. Baca `references/world-and-assets.md`.
- Ubah tampilan/kamera/caption → baca reference yang relevan dulu, jaga konsistensi.

## Peta repo

| Path | Isi |
|---|---|
| `src/boxy/theme.ts` | Palet warna, skin tone, warna rambut, material, ukuran video. **Satu-satunya sumber warna.** |
| `src/boxy/primitives.tsx` | `RBox` (kotak bevel, default), `Box` (tajam, untuk decal/voxel), `TextPlane` (teks di dunia 3D). |
| `src/boxy/characters/` | `BoxyCharacter` (rig), `types.ts` (spec, Expression, Action), `specs/*.ts`, `registry.ts`. |
| `src/boxy/assets/` | `nature.tsx`, `props.tsx`, `custom/*`, `registry.ts` (id → komponen + deskripsi). |
| `src/boxy/world/` | `terrain.tsx` (Ground tile, Water, VoxelIsland), `environments.tsx` (preset + Lighting + langit). |
| `src/boxy/camera/` | `shots.ts` (preset shot), `CameraRig.tsx`. |
| `src/boxy/ui/overlays.tsx` | TitleCard, KineticCaption, MapLabel, Hud, Badge, NumberBadge, Subtitle. |
| `src/boxy/scene/` | `types.ts` (SceneSpec, EpisodeSpec), `Episode.tsx` (renderer data → video). |
| `src/episodes/` | Satu file per episode + `index.ts` (daftar → otomatis jadi Composition). |

## Alur membuat episode baru (tema apa pun)

1. **Naskah dulu.** Pecah ide jadi 6–12 beat, tiap beat 1.5–3.5 detik, total 15–60 detik.
   Struktur wajib: *hook* (0–3 dtk, pertanyaan/klaim nyeleneh + peta/aerial atau close-up kaget) →
   *setup* → *eskalasi* (2–4 beat) → *twist/punchline* → *CTA* (ajak komen/follow).
   Detail di `references/camera-and-editing.md`.
2. **Pilih cast** dari `characters/registry.ts` (cek field `role`). Butuh tokoh baru? tambah dulu.
3. **Pilih environment per beat**: `meadow`, `desert`, `snow`, `forest`, `worldMap` (+ `mood`: day/golden/night).
4. **Tulis `src/episodes/<id>.ts`** dengan meniru `demo-pulau-kotak.ts`. Per scene isi: `seconds`, `environment`,
   `shot`, `cast` (expression, action, talking), `props`, `captions` (big + sub + highlight), opsional `title`, `labels`, `voice`.
5. **Daftarkan** di `src/episodes/index.ts`.
6. **Cek**: `npm run typecheck`, lalu render still per scene
   (`npx remotion still <id> out/s.png --frame=<n> --scale=0.4`) dan lihat hasilnya sebelum render penuh.
7. **Render**: `npx remotion render <id> out/<id>.mp4`.

## Aturan gaya yang tidak boleh dilanggar

1. **Semua bentuk = kotak.** Tidak ada bola, silinder, atau model impor. Lengkung dibuat dari tumpukan balok.
2. **Proporsi chibi**: kepala ±45% tinggi tubuh dan lebih lebar dari badan. Jangan ubah konstanta rig per karakter;
   variasi lewat `scale`, rambut, headwear, outfit.
3. **Wajah = decal datar piksel** (mata putih + pupil kotak + highlight, alis balok tebal, hidung kotak kecil, pipi merah muda).
   Tidak ada tekstur gambar.
4. **Warna hanya dari `theme.ts`** (atau spec karakter). Material matte (roughness ±0.8, metalness 0).
5. **Cahaya siang tetap**: matahari kiri-atas, bayangan lembut, langit gradasi biru → putih, kabut tipis di kejauhan.
6. **Lantai bertekstur tile** dengan sambungan gelap; dunia selalu terasa "pulau" (ada air & pulau lain di latar).
7. **Kamera selalu bergerak pelan** (push-in/drift). Cut cepat 1.5–3.5 detik. Tidak ada transisi wipe norak.
8. **Caption kinetik**: 1–2 kata KAPITAL raksasa warna aksen ber-outline putih + pil gelap 3–5 kata,
   kata kunci di pil diwarnai aksen. Ikuti zona aman (atas 150px, bawah 380px, kanan 140px).
9. **Deterministik**: animasi hanya dari `useCurrentFrame()`; random pakai `mulberry32(seed)`/`fbm`, bukan `Math.random`.
10. **Orisinal**: gaya boleh terinspirasi referensi, tapi jangan meniru karakter/nama/logo channel lain.

## Referensi (baca sesuai kebutuhan)

- `references/reference-analysis.md` — apa yang diamati dari video referensi (per detik) & apa yang diadopsi.
- `references/style-guide.md` — proporsi, palet, material, cahaya, langit, do & don't.
- `references/characters.md` — anatomi rig, field spec, ekspresi & aksi, cara menambah karakter.
- `references/world-and-assets.md` — skala dunia, environment, katalog aset, cara menambah aset.
- `references/camera-and-editing.md` — preset shot, framing 9:16, ritme cut, struktur naskah, audio.
- `references/captions-ui.md` — tipografi, komponen overlay, zona aman, cara menulis caption.

## Gotcha teknis

- Render three.js butuh WebGL: `Config.setChromiumOpenGlRenderer("angle")` sudah di `remotion.config.ts`;
  di server tanpa GPU tambahkan `--gl=swangle`. Jika download Chrome diblokir, set env `REMOTION_BROWSER=/path/ke/chrome`.
- Dengan `--gl=swangle` (software GL) render dengan `--concurrency=1` (default di config). Render paralel
  bisa menghasilkan frame rusak (gambar berulang seperti mosaik) pada scene berat.
- Jangan pakai `useFrame` dari R3F; semua gerak dari frame Remotion.
- Kamera dikendalikan `CameraRig` (kamera milik rig dijadikan default). Jangan pasang kamera kedua.
- Banyak objek kecil (terrain, tile) → pakai `Instanced` di `world/terrain.tsx`, bukan ratusan `<mesh>`.
- Teks 3D lewat `TextPlane` (CanvasTexture); font mengikuti Montserrat bila sudah termuat.
