# remotion-3d-boxy

Kit + skill Claude untuk membuat **short video vertikal (9:16) bergaya 3D boxy/voxel** dengan
[Remotion](https://remotion.dev) dan three.js: karakter chibi kepala kubus, pulau voxel, awan balok,
caption kinetik. Tema apa pun cukup ditulis sebagai data (`EpisodeSpec`), dan karakter/aset baru bisa
ditambah dengan satu perintah.

![preview](docs/preview/contact.jpg)

## Mulai

```bash
npm install
npm run dev            # Remotion Studio: demo-pulau-kotak, CharacterSheet, AssetGallery
npx remotion render demo-pulau-kotak out/demo.mp4
```

Server tanpa GPU: tambahkan `--gl=swangle`. Jika download Chrome diblokir: `REMOTION_BROWSER=/path/ke/chrome npx remotion render ...`.

## Skill Claude

Skill ada di [`skills/remotion-boxy-world/`](skills/remotion-boxy-world/SKILL.md) (juga di-link ke
`.claude/skills/` sehingga Claude Code otomatis memakainya saat repo ini dibuka).
Untuk claude.ai: zip folder `skills/remotion-boxy-world` lalu upload di Settings → Capabilities → Skills.

Isi skill:

- `SKILL.md` — alur kerja, peta repo, 10 aturan gaya.
- `references/reference-analysis.md` — analisa video referensi per detik.
- `references/style-guide.md` — proporsi, palet, material, cahaya, komposisi 9:16.
- `references/characters.md` — rig, spec, ekspresi, aksi, cara menambah karakter.
- `references/world-and-assets.md` — environment, katalog aset, cara menambah aset/environment.
- `references/camera-and-editing.md` — preset shot, ritme cut, struktur naskah, audio.
- `references/captions-ui.md` — tipografi, overlay, zona aman, cara menulis caption.

## Menambah konten

```bash
npm run new:character -- nama-karakter      # spec baru + otomatis terdaftar
npm run new:asset -- namaAset prop           # komponen aset baru + otomatis terdaftar
```

Episode baru: salin `src/episodes/demo-pulau-kotak.ts`, ubah scene-nya, daftarkan di `src/episodes/index.ts`.

```ts
{
  seconds: 3,
  environment: "meadow",          // meadow | desert | snow | forest | worldMap
  shot: "hero",                   // aerial | wide | hero | medium | closeup | lowHero | groundSweep | orbit ...
  cast: [{ id: "bima", action: "point", expression: "surprised", talking: true }],
  props: [{ asset: "signboard", position: [1.1, 0, -1.3], props: { title: "PENDUDUK", value: "0" } }],
  captions: [{ big: "NOL", sub: "penduduknya ada berapa?", highlight: ["berapa"] }],
}
```

## Struktur

```
src/boxy/theme.ts          palet, ukuran, material
src/boxy/primitives.tsx    RBox / Box / TextPlane
src/boxy/characters/       rig + spec + registry
src/boxy/assets/           aset + registry
src/boxy/world/            tile, air, pulau voxel, environment, cahaya
src/boxy/camera/           preset shot + rig
src/boxy/ui/               overlay caption & HUD
src/boxy/scene/            SceneSpec/EpisodeSpec + renderer
src/episodes/              episode (data)
skills/remotion-boxy-world skill Claude
```

Gaya visual terinspirasi format short video voxel populer; semua karakter, nama, dan aset di repo ini orisinal.
