# Analisa video referensi

Sumber: YouTube Short `fr_z2nmEO5k` ("Hari pertama jadi Admin Dunia"), durasi ±55 detik, 9:16.
Dianalisa dari ±17 frame (detik 0.5, 3, 5, 8, 10, 13, 16, 20, 24, 29, 34, 39, 44, 49, 53.5 + 2 close-up).
Yang dipakai di skill ini hanya **bahasa visual & struktur**. Karakter, nama, dan branding channel
referensi **tidak** ditiru; cast di repo ini (Bima, Sari, Pak Darto, Dodo) orisinal.

## Ringkasan per momen

| Detik | Shot | Yang terlihat |
|---|---|---|
| 0.5 | Aerial peta | Laut biru, 5 pulau voxel beda bioma (hutan, gunung salju, gurun, padang), pulau kecil di tengah. Awan balok putih melayang di bawah kamera. Label miring hitam "BENUA ?" + label hijau "PULAU ...". Title card hitam-bingkai-hijau di atas. |
| 3–5 | Medium, sedikit low angle | Karakter berdiri di lantai tile hijau, air & pulau bersalju di latar. Melambai. Awan balok di langit. |
| 10 | Medium | Karakter menunjuk papan hitam bertiang dengan angka hijau besar. Caption "PENDUDUKNYA ADA BERAPA" di pil gelap. |
| 16 | Ground level, wide | Pohon kanopi kubus, lantai tile, monolit hitam di atas alas hijau ("kursi kosong"). Caption kata besar hijau. |
| 20 | Wide, sedikit tinggi | Gurun tile pasir + kaktus balok, laut & pulau di latar. |
| 24–34 | Medium | Menara bertingkat putih dengan jendela hijau menyala + antena, papan angka "0". |
| 39–44 | Close/medium | Karakter mendekat kamera, ekspresi kaget/teriak, memegang kunci emas. Caption 2 baris (pil + kata raksasa). Badge "aturan 2/3", angka bulat emas. |
| 49 | Aerial | Kembali ke peta (bookend). |
| 53.5 | Aerial rendah | Karakter kecil di padang luas penuh pohon kubus, CTA "komen nama negaranya". |

## Karakter (yang diamati)

- **Kepala kubus besar** (±45% tinggi), lebih lebar dari badan, sudut sedikit dibulatkan.
- **Wajah piksel datar**: mata putih persegi + pupil hitam persegi + highlight putih kecil; alis balok tebal
  yang berubah sudut sesuai emosi; hidung kotak kecil sedikit lebih gelap; pipi merah muda persegi panjang;
  mulut persegi gelap yang membuka (lidah merah) saat bicara/teriak.
- **Rambut voxel** tebal bertumpuk + aksesori kepala (ikat kepala dengan simpul berekor).
- **Pakaian berlapis**: kaos lengan panjang + rompi/jersey + tali ID card + celana pendek + sepatu dua warna (sol putih).
- Lengan & kaki balok, tangan kotak warna kulit. Animasi: melambai, menunjuk, gestur bicara, bobbing.

## Dunia

- Lantai **tile** dengan sambungan gelap tipis (grid jelas), sedikit variasi warna per tile.
- **Air** biru jenuh, pantai pasir, **pulau voxel** di latar (gunung bersalju dengan cemara bertingkat).
- **Awan** = tumpukan balok pipih putih dengan bawah abu.
- Vegetasi: pohon kanopi kubus (batang coklat), cemara bertingkat, kaktus kolom + lengan.
- Props: papan info bertiang, menara bertingkat dengan jendela menyala, monolit hitam, kunci emas.

## Render & cahaya

- Matahari siang, bayangan lembut ke kanan-belakang, ambient tinggi (tidak ada bayangan pekat).
- Material matte seperti plastik/clay, tanpa tekstur. Sedikit depth-of-field/blur pada latar jauh.
- Langit gradasi biru muda → hampir putih di horizon; kabut tipis menyatukan latar.

## Editing & UI

- Cut cepat (±2–3 detik/shot), kamera hampir selalu push-in pelan.
- Palet UI: hitam kehijauan + hijau mint + putih (+ emas untuk angka/hadiah).
- Caption kinetik: kata kunci raksasa hijau ber-outline putih + pil gelap berisi kalimat pendek,
  kata penting di pil diwarnai hijau. Pop-in dengan overshoot.
- HUD kecil: handle channel kiri-atas, penghitung (pengikut/komentar/dll) kanan-atas — mendukung format interaktif
  ("follow = jadi penduduk, komen = request").
- Struktur: hook peta → perkenalan → masalah (serba "belum ada") → aksi (bangun menara) → aturan interaktif → CTA.

## Yang diadopsi vs diubah

| Diadopsi | Diubah/ditambah |
|---|---|
| Proporsi chibi kepala kubus, wajah piksel decal | Cast orisinal + sistem spec (rambut, headwear, outfit, aksesori) |
| Lantai tile, pulau voxel, awan balok, vegetasi kubus | Preset environment (meadow/desert/snow/forest/worldMap) + mood |
| Palet hitam-mint-putih untuk UI | Aksen dapat diganti 1 baris di `theme.ts` |
| Caption kinetik 2 lapis, title card, HUD | Komponen reusable + zona aman platform |
| Ritme cut 2–3 dtk + push-in | Preset shot + SceneSpec berbasis data |

## Catatan keterbatasan

Analisa dari frame diam (bukan file video penuh) dan tanpa audio, jadi detail animasi (timing kedip,
lip-sync, SFX) adalah inferensi terbaik. Struktur kalimat narasi dibaca dari caption otomatis YouTube.
