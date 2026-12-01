# Karakter

## Cast bawaan

| id | Nama | Peran | Ciri visual |
|---|---|---|---|
| `bima` | Bima | Host/narator, energik, sok tahu | Topi mint, rambut spiky coklat tua, hoodie putih, celana navy |
| `sari` | Sari | Teman kritis, "suara penonton" | Rambut bob hitam, kaos kuning, celana pendek biru |
| `pak-darto` | Pak Darto | Bapak bijak / pejabat lokal | Rambut uban, kumis, kacamata, jaket coklat |
| `dodo` | Dodo | Bocil penasaran, gampang kaget | Skala 0.78, beanie merah, kaos biru muda |

Lihat semuanya di composition **CharacterSheet**.

## Anatomi rig (`BoxyCharacter`)

- Origin di telapak kaki, menghadap +Z (ke kamera). `facing` = rotasi Y (radian). 0.3–0.5 = sedikit menyamping.
- Hierarki: kaki (pivot pinggul) → badan → lengan (pivot bahu) → kepala (wajah, rambut, headwear).
- Sisi **L** = +X = kanan layar saat menghadap kamera. Tangan yang melambai/menunjuk/memegang = sisi L.
- Semua animasi dihitung dari frame (deterministik). `seed` menggeser fase agar dua karakter tidak sinkron.

## Field `CharacterSpec`

```ts
{
  id: "kebab-case",            // dipakai di scene
  name: "Nama Tampil",
  role: "1 kalimat peran + kepribadian",   // Claude membaca ini saat menulis naskah
  scale?: 1,                   // anak 0.75–0.8, raksasa 1.4+
  skin: skinTones.warm,
  blush?: "#hex" | false,
  hair: { style: "messy"|"short"|"spiky"|"bob"|"long"|"bun"|"bald", color },
  eyes?: { pupil?, white?, size? },     // size 1.1 = lebih imut
  brows?: { color?, thickness? },        // tebal 0.06–0.09
  facialHair?: { type: "mustache"|"beard", color },
  glasses?: { color },
  headwear?: { type: "none"|"headband"|"cap"|"beanie"|"hardhat"|"crown", color, accent? },
  outfit: {
    top: "tee"|"longsleeve"|"hoodie"|"jacket"|"dress", topColor, sleeveColor?,
    vest?,                     // rompi/jersey di atas baju (atau garis dalam untuk jacket)
    bottom: "shorts"|"pants"|"skirt", bottomColor,
    shoes, soles?, badge?, chestMark?,
  },
}
```

## Ekspresi (`expression`)

| Nilai | Alis | Mata | Mulut | Pakai untuk |
|---|---|---|---|---|
| `neutral` | datar | normal | garis | narasi biasa |
| `happy` | naik sedikit | normal | senyum blok | sapaan, kabar baik |
| `surprised` | naik tinggi | membesar | "O" + lidah | hook, fakta mengejutkan |
| `worried` | ujung dalam naik | normal | cemberut | masalah, ragu |
| `angry` | ujung dalam turun | menyipit | cemberut | protes |
| `smug` | miring | setengah | seringai | sok tahu, punchline |
| `wink` | normal | kanan tutup | senyum | CTA, bercanda |
| `sleepy` | turun | sangat sipit | garis | bosan/capek |

`talking: true` membuat mulut membuka-tutup otomatis (menimpa bentuk mulut ekspresi selama terbuka).
Kedip otomatis tiap ±3 detik.

## Aksi (`action`)

`idle` (napas), `talk` (gestur kecil saat bicara), `wave`, `point` (ke kanan layar), `present` (dua tangan terbuka),
`walk`, `run`, `jump`, `think` (tangan ke dagu), `cheer` (dua tangan ke atas).
Untuk berpindah tempat pakai `walkTo` di CastSpec (aksi otomatis `walk`, arah hadap otomatis).
`holding: "key"` menaruh aset di tangan sisi L.

## Menambah karakter baru

1. `npm run new:character -- nama-karakter` → membuat `src/boxy/characters/specs/nama-karakter.ts` dan mendaftarkannya.
2. Isi spec. Pedoman desain:
   - Tentukan **1 ciri siluet** (headwear, gaya rambut, skala) yang beda dari cast lain.
   - Maksimal 4–5 warna, ambil dari `theme.ts`. Hindari warna atasan yang sama dengan karakter yang sering satu frame.
   - Tulis `role` jelas: profesi/hubungan + sifat + cara bicara.
3. `npm run typecheck`, lalu render `CharacterSheet` (`npx remotion still CharacterSheet out/cs.png --frame=40 --scale=0.5`).
4. Butuh bentuk yang belum ada (mis. rambut kuncir, helm astronot, sayap)?
   - Rambut: tambah style baru di `characters/hair.ts` (daftar balok `[x,y,z,w,h,d]` relatif atas kepala) + union `HairStyle`.
   - Headwear: tambah `case` di komponen `Headwear` + union `HeadwearType`.
   - Aksesori badan: tambah field opsional di `CharacterSpec` dan render kondisional di rig.
   Jaga agar fitur baru **opsional** sehingga karakter lama tidak berubah.

## Karakter non-manusia

Hewan/robot tetap pakai prinsip yang sama: kepala kubus besar + decal wajah. Cara cepat:
buat komponen baru di `src/boxy/characters/` yang memakai `RBox` dan meniru struktur `BoxyCharacter`
(atau bungkus `BoxyCharacter` lalu tambahkan telinga/ekor sebagai children di group yang sama).
