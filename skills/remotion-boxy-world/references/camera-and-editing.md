# Kamera, ritme & naskah

## Preset shot (`shot` di SceneSpec, fokus = `focus` atau posisi cast pertama)

| id | Framing | Gerak | Kapan |
|---|---|---|---|
| `aerial` | Peta dari atas miring (~65°) | turun pelan | hook pembuka, penutup, "dunia ini luas" |
| `aerialDive` | Dari udara menukik ke karakter | dive | transisi peta → karakter |
| `wide` | Karakter kecil + lingkungan | push-in | memperkenalkan tempat, banyak karakter (≤3) |
| `hero` | Seluruh tubuh, sedikit di bawah mata | push-in | perkenalan, menunjuk props |
| `medium` | Lutut ke atas | drift | dialog 1–2 karakter |
| `closeup` | Kepala + bahu | push-in cepat | punchline, ekspresi, kaget |
| `lowHero` | Rendah, mendongak | drift | momen "keren"/menang |
| `groundSweep` | Setinggi lutut menyapu | sweep | memperlihatkan props di tanah |
| `topDown` | Dari atas karakter | turun | denah, susunan |
| `orbit` | Mengitari fokus | geser kiri→kanan | reveal bangunan/karakter baru |

ShotDef custom: `{ from: { pos, target, fov }, to: {...}, ease: "inOut"|"out"|"in"|"linear", shake: 0.03 }`.

### Framing 9:16

- Lebar terlihat ≈ 0.41 × jarak kamera (fov 40). Shot `hero` (jarak ±7.5) ≈ 3 unit lebar → maksimal 2 karakter berdekatan.
- `wide` (jarak ±12) ≈ 5 unit → 3 karakter + 1 props besar.
- Pastikan `focus` di tengah kelompok, bukan di satu karakter, jika ada lebih dari satu.
- Props yang ditunjuk diletakkan sedikit di belakang (z −1..−1.5) dan dekat (x ±1.2) supaya masuk frame.

## Ritme

- 1 scene = 1 kalimat narasi = **1.5–3.5 detik**. Lebih dari 4 detik → pecah jadi 2 shot.
- Selang-seling ukuran shot (wide → medium → closeup → wide). Hindari dua shot sama berturut-turut.
- Hard cut + flash putih 3 frame (otomatis). Tidak perlu transisi lain.
- Caption muncul 0.2–0.6 detik setelah scene mulai, tepat di kata kunci voice-over.

## Struktur naskah short (15–60 dtk)

1. **Hook (0–3 dtk)** — pernyataan/pertanyaan aneh + visual besar (aerial peta atau closeup kaget).
   Contoh: "Hari pertama aku jadi ___", "Kalau ___ tiba-tiba hilang?".
2. **Setup (3–10)** — perkenalan karakter & aturan dunia. Shot hero/medium, `wave` / `talk`.
3. **Eskalasi (10–40)** — 3–6 beat masalah → aksi. Tiap beat punya kata besar sendiri. Tunjukkan props baru (`appearAt`).
4. **Twist/punchline** — closeup, ekspresi `smug`/`surprised`, caption paling besar.
5. **CTA (3–5 dtk terakhir)** — ajakan spesifik yang memicu komentar ("komen nama negaranya", "pilih A atau B").
   Shot wide/aerial (bookend dengan hook), `title` berisi CTA.

Format interaktif (seperti referensi): penonton "mengatur" dunia lewat komentar → episode berikutnya
memakai `counters` di HUD dan papan `signboard` untuk menampilkan angka yang berubah.

## Audio

- Voice-over per scene: taruh file di `public/vo/…` lalu `voice: "vo/ep1-s01.mp3"`. Sesuaikan `seconds` dengan durasi VO + 0.2 dtk.
- Musik latar: `music: { src: "music/loop.mp3", volume: 0.15–0.25 }` di EpisodeSpec.
- SFX pop untuk caption/props: `sfx: [{ src: "sfx/pop.mp3", at: 0.3 }]`.
- Gaya narasi: kalimat pendek, santai, bahasa sehari-hari, banyak pertanyaan retoris.
