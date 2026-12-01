import type { EpisodeSpec } from "../boxy/scene/types";

/**
 * EPISODE DEMO — contoh lengkap pemakaian SceneSpec.
 * Duplikat file ini untuk episode baru, lalu daftarkan di episodes/index.ts.
 */
export const demoPulauKotak: EpisodeSpec = {
  id: "demo-pulau-kotak",
  title: "Hari pertama di Pulau Kotak",
  handle: "@channelkamu",
  counters: [
    { icon: "👥", value: 0 },
    { icon: "💬", value: 0 },
    { icon: "🏠", value: 0 },
  ],
  scenes: [
    {
      name: "pembuka-peta",
      seconds: 3,
      environment: "worldMap",
      shot: "aerial",
      title: { kicker: "Hari pertama", title: "Pulau Kotak", icon: "🌍" },
      labels: [
        { text: "Pulau Bima", x: 540, y: 905, variant: "accent", at: 0.4 },
        { text: "Benua ?", x: 300, y: 640, tilt: -12, at: 0.6 },
        { text: "Benua ?", x: 800, y: 620, tilt: 10, at: 0.7 },
        { text: "Benua ?", x: 230, y: 1230, tilt: -55, at: 0.8 },
        { text: "Benua ?", x: 860, y: 1230, tilt: 55, at: 0.9 },
      ],
      captions: [{ big: "PULAU", sub: "aku nemu", subPosition: "above", y: 1500, at: 1.2 }],
    },
    {
      name: "perkenalan",
      seconds: 2.6,
      environment: "meadow",
      shot: "hero",
      cast: [{ id: "bima", position: [0, 0, 0], action: "wave", expression: "happy", talking: true }],
      captions: [{ big: "HALO!", sub: "kenalin aku bima", highlight: ["bima"], at: 0.3 }],
    },
    {
      name: "papan-penduduk",
      seconds: 3,
      environment: "meadow",
      shot: "hero",
      focus: [0.2, 0, -0.4],
      cast: [{ id: "bima", position: [-0.7, 0, 0], facing: 0.25, action: "point", expression: "surprised", talking: true }],
      props: [{ asset: "signboard", position: [1.1, 0, -1.3], rotation: [0, -0.25, 0], props: { title: "PENDUDUK", value: "0" } }],
      captions: [{ big: "NOL", sub: "penduduknya ada berapa?", highlight: ["berapa"], at: 0.5 }],
    },
    {
      name: "kursi-kosong",
      seconds: 2.4,
      environment: "desert",
      shot: "groundSweep",
      focus: [0, 0, 0],
      props: [{ asset: "monolith", position: [0, 0, 0], rotation: [0, 0.3, 0] }],
      captions: [{ big: "KOSONG", sub: "presidennya? belum ada", highlight: ["belum"], at: 0.2 }],
    },
    {
      name: "bangun-menara",
      seconds: 3.2,
      environment: "meadow",
      shot: "wide",
      focus: [0, 0, 0],
      cast: [
        { id: "bima", position: [0.2, 0, 0.4], action: "cheer", expression: "happy" },
        { id: "sari", position: [3, 0, 1.8], walkTo: [1.5, 0, 1.2] },
      ],
      props: [{ asset: "tower", position: [-1.6, 0, -1.4], scale: 0.8, appearAt: 0.3, props: { label: "MENARA", floors: 6 } }],
      captions: [{ big: "MENARA", sub: "aku bangun dulu", highlight: ["bangun"], y: 1300, at: 0.6 }],
    },
    {
      name: "protes-sari",
      seconds: 2.6,
      environment: "meadow",
      shot: "medium",
      focus: [0, 0, 0],
      cast: [
        { id: "sari", position: [0.55, 0, 0.2], facing: -0.4, expression: "worried", action: "talk", talking: true },
        { id: "bima", position: [-0.7, 0, -0.4], facing: 0.4, expression: "smug" },
      ],
      captions: [{ big: "TAPI...", sub: "siapa yang mau tinggal?", highlight: ["tinggal"], at: 0.2 }],
    },
    {
      name: "penutup-cta",
      seconds: 3.2,
      environment: "snow",
      shot: "wide",
      focus: [0, 0, 0],
      cast: [
        { id: "dodo", position: [-1.4, 0, 0.6], action: "jump", expression: "surprised" },
        { id: "pak-darto", position: [1.3, 0, 0], action: "present", expression: "happy", talking: true },
        { id: "bima", position: [0, 0, -0.8], action: "wave", expression: "happy", holding: "key" },
      ],
      props: [{ asset: "flag", position: [3, 0, -2] }],
      title: { kicker: "Giliran kalian", title: "Kasih nama pulaunya", icon: "💬" },
      captions: [{ big: "KOMEN", sub: "nama pulaunya", highlight: ["nama"], y: 1420, at: 0.4 }],
    },
  ],
};
