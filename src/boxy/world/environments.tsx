import React from "react";
import { Cactus, Cloud, PineTree, Rock, Tree, Bush, Flower } from "../assets/nature";
import { mulberry32 } from "../rng";
import { palette } from "../theme";
import { Ground, VoxelIsland, Water } from "./terrain";

/**
 * LIGHTING STANDAR — matahari siang dari kiri-atas-depan, bayangan lembut,
 * hemisphere langit/tanah untuk fill. Jangan ubah per-scene kecuali mood khusus.
 */
export const Lighting: React.FC<{ mood?: "day" | "golden" | "night" }> = ({ mood = "day" }) => {
  const sun = mood === "golden" ? "#FFD7A0" : mood === "night" ? "#9DB4FF" : "#FFF6E8";
  const sunI = mood === "night" ? 0.6 : 2.4;
  const hemiI = mood === "night" ? 0.35 : 1.05;
  return (
    <>
      <hemisphereLight args={[palette.skyHorizon, palette.grassSeam, hemiI]} />
      <ambientLight intensity={mood === "night" ? 0.15 : 0.25} />
      <directionalLight
        color={sun}
        intensity={sunI}
        position={[-14, 22, 12]}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-near={1}
        shadow-camera-far={80}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
    </>
  );
};

/** Gradasi langit (dipasang sebagai background CSS di belakang canvas transparan). */
export const skyGradient = (mood: "day" | "golden" | "night" = "day") =>
  mood === "golden"
    ? "linear-gradient(180deg, #F6B67A 0%, #FFE2B8 60%, #FFF1DC 100%)"
    : mood === "night"
      ? "linear-gradient(180deg, #0E1B3D 0%, #29406E 65%, #3D5A8A 100%)"
      : `linear-gradient(180deg, ${palette.skyTop} 0%, ${palette.skyHorizon} 62%, #F4FAFE 100%)`;

export const fogFor = (mood: "day" | "golden" | "night" = "day") =>
  mood === "golden" ? "#FFE6C4" : mood === "night" ? "#34507F" : palette.fog;

/* ------------------------------------------------------------------ */
/* Lapisan pendukung                                                   */
/* ------------------------------------------------------------------ */

export const CloudLayer: React.FC<{ seed?: number; count?: number; height?: number; spread?: number }> = ({
  seed = 11,
  count = 8,
  height = 9,
  spread = 30,
}) => {
  const r = mulberry32(seed);
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Cloud
          key={i}
          seed={seed + i}
          position={[(r() - 0.5) * spread, height + r() * 4, -6 - r() * spread]}
          scale={0.8 + r() * 0.8}
          drift={0.004 + r() * 0.006}
        />
      ))}
    </>
  );
};

/** Pulau-pulau latar di kejauhan (terlihat di belakang air). */
export const DistantIslands: React.FC<{ seed?: number }> = ({ seed = 21 }) => (
  <>
    <VoxelIsland biome="mountain" radius={18} maxHeight={6} voxel={0.7} seed={seed} position={[-6, -0.3, -42]} trees={0.25} />
    <VoxelIsland biome="forest" radius={12} maxHeight={3} voxel={0.6} seed={seed + 1} position={[22, -0.3, -30]} />
    <VoxelIsland biome="grass" radius={10} maxHeight={2} voxel={0.6} seed={seed + 2} position={[-26, -0.3, -26]} trees={0.3} />
  </>
);

/* ------------------------------------------------------------------ */
/* PRESET LINGKUNGAN — pilih di scene: environment: "meadow" dst.      */
/* Area aman untuk karakter: x -6..6, z -4..6 (dekat kamera).          */
/* ------------------------------------------------------------------ */

type EnvProps = { seed?: number };

const scatter = (seed: number, n: number, avoidRadius = 5, area = 13) => {
  const r = mulberry32(seed);
  const pts: [number, number, number][] = [];
  let guard = 0;
  while (pts.length < n && guard++ < n * 20) {
    const x = (r() - 0.5) * area * 2;
    const z = -r() * area * 1.0 + 2;
    if (Math.hypot(x, z - 1) < avoidRadius) continue;
    pts.push([x, 0, z]);
  }
  return pts;
};

const Meadow: React.FC<EnvProps> = ({ seed = 1 }) => (
  <>
    <Ground size={26} color={palette.grass} seam={palette.grassSeam} seed={seed} position={[0, 0, 0]} />
    <Water />
    <DistantIslands seed={seed + 20} />
    {/* pepohonan di tepi kanan & kiri belakang */}
    {scatter(seed + 3, 12, 6).map((p, i) =>
      i % 4 === 0 ? <Bush key={i} position={p} seed={i} /> : <Tree key={i} position={[p[0], 0, p[2] - 3]} seed={seed + i} />,
    )}
    {scatter(seed + 9, 10, 3.5, 8).map((p, i) => (
      <Flower key={`f${i}`} position={p} color={i % 2 ? palette.gold : palette.paper} />
    ))}
    <CloudLayer seed={seed + 30} />
  </>
);

const Desert: React.FC<EnvProps> = ({ seed = 1 }) => (
  <>
    <Ground size={26} color={palette.sand} seam={palette.sandSeam} seed={seed} bumpiness={0.05} />
    <Water />
    <DistantIslands seed={seed + 20} />
    {scatter(seed + 3, 16, 4.5).map((p, i) =>
      i % 5 === 0 ? <Rock key={i} position={p} seed={i} /> : <Cactus key={i} position={p} seed={seed + i} />,
    )}
    <CloudLayer seed={seed + 30} count={5} />
  </>
);

const Snow: React.FC<EnvProps> = ({ seed = 1 }) => (
  <>
    <Ground size={26} color={palette.snow} seam="#C9D3DB" seed={seed} />
    <Water color="#5FA6D6" />
    <DistantIslands seed={seed + 20} />
    {scatter(seed + 3, 16, 5).map((p, i) => (
      <PineTree key={i} position={p} seed={seed + i} snow />
    ))}
    <CloudLayer seed={seed + 30} />
  </>
);

const Forest: React.FC<EnvProps> = ({ seed = 1 }) => (
  <>
    <Ground size={30} color={palette.grassLight} seam={palette.grassSeam} seed={seed} />
    <Water />
    {scatter(seed + 3, 40, 3.5, 15).map((p, i) => (
      <Tree key={i} position={p} seed={seed + i} scale={1 + (i % 3) * 0.15} />
    ))}
    <CloudLayer seed={seed + 30} count={5} />
  </>
);

/** Peta dunia dari udara: laut + beberapa benua beda bioma. Pakai dengan shot "aerial". */
const WorldMap: React.FC<EnvProps> = ({ seed = 1 }) => (
  <>
    <Water size={600} />
    <VoxelIsland biome="grass" radius={4} maxHeight={2} voxel={0.6} seed={seed} position={[0, -0.3, 0]} trees={0.2} />
    <VoxelIsland biome="forest" radius={13} maxHeight={3} voxel={0.6} seed={seed + 1} position={[-11, -0.3, -12]} />
    <VoxelIsland biome="mountain" radius={13} maxHeight={6} voxel={0.6} seed={seed + 2} position={[11, -0.3, -13]} trees={0.3} />
    <VoxelIsland biome="snow" radius={7} maxHeight={3} voxel={0.6} seed={seed + 3} position={[1, -0.3, -22]} trees={0.2} />
    <VoxelIsland biome="desert" radius={14} maxHeight={2} voxel={0.6} seed={seed + 4} position={[-13, -0.3, 13]} trees={0.4} />
    <VoxelIsland biome="grass" radius={15} maxHeight={3} voxel={0.6} seed={seed + 5} position={[13, -0.3, 14]} trees={0.12} />
    <CloudLayer seed={seed + 30} count={14} height={6} spread={40} />
  </>
);

export const environments = {
  meadow: Meadow,
  desert: Desert,
  snow: Snow,
  forest: Forest,
  worldMap: WorldMap,
} as const;

export type EnvironmentId = keyof typeof environments;
