# Caption & UI overlay

Semua komponen di `src/boxy/ui/overlays.tsx`, koordinat untuk kanvas 1080 × 1920.

## Tipografi

- Font: **Montserrat** 800/900 (dimuat via `@remotion/google-fonts`), fallback Arial Black.
- Semua caption KAPITAL, letter-spacing −1.
- Warna: kata besar = `accent` dengan outline putih 12px + bayangan gelap; teks pil = putih di `ink` 92%;
  kata kunci di pil = `accent`. Angka/hadiah = `gold`. Peringatan = `danger`.

## Zona aman

- Atas 150px (status bar / judul platform), bawah 380px (nama akun, deskripsi, tombol), kanan 140px (like/comment/share).
- Title card: top 190. Kata besar: y 1100–1450. Badge: y 1440.

## Komponen

| Komponen | Fungsi | Field SceneSpec |
|---|---|---|
| `TitleCard` | Kicker kecil hijau + judul besar putih dalam kotak gelap berbingkai aksen | `title: { kicker, title, icon }` |
| `KineticCaption` | Kata raksasa + pil penjelas, pop dengan overshoot | `captions: [{ big, sub, highlight, subPosition, y, at, until }]` |
| `MapLabel` | Label miring (gelap atau aksen) untuk peta/anotasi | `labels: [{ text, x, y, variant, tilt, at }]` |
| `Hud` | Handle channel kiri-atas + penghitung kanan-atas | `handle`, `counters` di EpisodeSpec |
| `Badge` | Pil kecil, mis. "📜 aturan 2/3" | `badge` |
| `NumberBadge` | Angka bulat emas berputar masuk | `numberBadge` |
| `Subtitle` | Teks narasi kecil (jika tidak memakai CC platform) | `subtitle` |

## Menulis caption

- `big`: **1 kata** (maks 2, maks ±9 huruf agar ukuran 170px). Kata yang paling "ditekan" di kalimat VO.
- `sub`: 3–5 kata yang memberi konteks; 1 kata di `highlight`.
- Satu scene = satu caption utama. Boleh 2 caption berurutan (`at`/`until`) untuk kalimat panjang.
- Jangan mengulang persis teks VO penuh; caption = ringkasan emosional.
- Contoh: VO "Penduduknya ada berapa? Nol!" → `big: "NOL"`, `sub: "penduduknya ada berapa?"`, `highlight: ["berapa"]`.

## Membuat komponen UI baru

Tambahkan di `overlays.tsx`, pakai `usePop(delay)` untuk animasi masuk dan `font`/`palette` yang sama.
Tambah field opsional di `SceneSpec` lalu render di `SceneFromSpec` (`scene/Episode.tsx`).
