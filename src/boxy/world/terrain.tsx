import React, { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { boxGeo, mat, Vec3 } from "../primitives";
import { fbm, jitterColor, mulberry32 } from "../rng";
import { palette } from "../theme";

type Inst = { p: Vec3; s: Vec3; c: string };

/** Render ribuan box dalam 1 draw call. */
export const Instanced: React.FC<{ items: Inst[]; castShadow?: boolean; receiveShadow?: boolean }> = ({
  items,
  castShadow = true,
  receiveShadow = true,
}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const col = new THREE.Color();
    items.forEach((it, i) => {
      o.position.set(...it.p);
      o.scale.set(...it.s);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, col.set(it.c));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere();
  }, [items]);
  return (
    <instancedMesh
      ref={ref}
      args={[boxGeo(1, 1, 1), mat("#ffffff"), items.length]}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
      frustumCulled={false}
    />
  );
};

/* ------------------------------------------------------------------ */
/* Lantai tile: kotak-kotak dengan sambungan gelap (ciri khas gaya).  */
/* ------------------------------------------------------------------ */

export type GroundProps = {
  size?: number; // jumlah tile per sisi
  tile?: number; // ukuran tile (unit)
  color?: string;
  seam?: string;
  seed?: number;
  position?: Vec3;
  /** Variasi tinggi tile (0 = rata). Sedikit (0.04) bikin terasa voxel. */
  bumpiness?: number;
};

export const Ground: React.FC<GroundProps> = ({
  size = 28,
  tile = 1,
  color = palette.grass,
  seam = palette.grassSeam,
  seed = 3,
  position = [0, 0, 0],
  bumpiness = 0.03,
}) => {
  const items = useMemo(() => {
    const r = mulberry32(seed);
    const out: Inst[] = [];
    const half = (size * tile) / 2;
    for (let i = 0; i < size; i++)
      for (let j = 0; j < size; j++) {
        const h = 0.3 + Math.floor(r() * 3) * bumpiness;
        out.push({
          p: [i * tile - half + tile / 2, h / 2 - 0.3, j * tile - half + tile / 2],
          s: [tile * 0.96, h, tile * 0.96],
          c: jitterColor(color, r(), 0.05),
        });
      }
    return out;
  }, [size, tile, color, seed, bumpiness]);
  return (
    <group position={position}>
      <mesh position={[0, -0.32, 0]} receiveShadow>
        <boxGeometry args={[size * tile, 0.3, size * tile]} />
        <meshStandardMaterial color={seam} roughness={0.9} />
      </mesh>
      <Instanced items={items} castShadow={false} />
    </group>
  );
};

/* ------------------------------------------------------------------ */
/* Air: bidang datar biru + bayangan lembut.                          */
/* ------------------------------------------------------------------ */

export const Water: React.FC<{ size?: number; y?: number; color?: string }> = ({
  size = 400,
  y = -0.35,
  color = palette.waterDeep,
}) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow>
    <planeGeometry args={[size, size]} />
    <meshStandardMaterial color={color} roughness={0.35} metalness={0} />
  </mesh>
);

/* ------------------------------------------------------------------ */
/* Pulau voxel prosedural (untuk latar jauh & peta dunia).            */
/* ------------------------------------------------------------------ */

export type Biome = "grass" | "forest" | "desert" | "snow" | "mountain";

export type VoxelIslandProps = {
  radius?: number; // dalam voxel
  voxel?: number; // ukuran 1 voxel (unit)
  maxHeight?: number; // level maksimum
  biome?: Biome;
  seed?: number;
  position?: Vec3;
  /** Kepadatan pohon mini di atas pulau 0..1 */
  trees?: number;
};

export const VoxelIsland: React.FC<VoxelIslandProps> = ({
  radius = 16,
  voxel = 0.5,
  maxHeight = 4,
  biome = "grass",
  seed = 7,
  position = [0, 0, 0],
  trees = 0.15,
}) => {
  const items = useMemo(() => {
    const r = mulberry32(seed);
    const out: Inst[] = [];
    const hs = voxel * 0.5; // tinggi 1 level
    const R = radius;
    for (let x = -R - 4; x <= R + 4; x++)
      for (let z = -R - 4; z <= R + 4; z++) {
        const d = Math.sqrt(x * x + z * z) / R;
        const n = fbm(x * 0.12, z * 0.12, seed, 4);
        let shape = 1 - d + (n - 0.5) * 0.7;
        if (biome === "mountain") shape = shape * 1.15;
        const px = x * voxel;
        const pz = z * voxel;
        if (shape <= 0) {
          if (shape > -0.18) {
            out.push({ p: [px, -0.3, pz], s: [voxel, 0.1, voxel], c: jitterColor(palette.waterShallow, r(), 0.04) });
          }
          continue;
        }
        let level: number;
        if (biome === "mountain") {
          const peak = Math.max(0, shape - 0.35) / 0.65;
          level = 1 + Math.floor(Math.min(1, shape * 2) * 2 + Math.pow(peak, 1.3) * maxHeight * 2.5);
        } else {
          level = 1 + Math.floor(Math.min(1, shape * 1.6) * maxHeight);
        }
        const top = level * hs;
        let c: string;
        if (shape < 0.08) c = palette.sand;
        else if (biome === "desert") c = palette.sand;
        else if (biome === "snow") c = palette.snow;
        else if (biome === "mountain") c = level > maxHeight * 2 ? palette.snow : level > 3 ? palette.stone : palette.grass;
        else c = biome === "forest" ? palette.leafLight : palette.grass;
        out.push({ p: [px, (top - 0.35) / 2, pz], s: [voxel, top + 0.35, voxel], c: jitterColor(c, r(), 0.07) });

        // pohon/kaktus mini di permukaan
        const canTree = shape > 0.12 && (biome !== "mountain" || level <= 3);
        const density = biome === "forest" ? Math.max(trees, 0.45) : biome === "desert" ? trees * 0.3 : trees;
        if (canTree && r() < density) {
          const tc =
            biome === "desert" ? palette.cactus : biome === "snow" ? palette.pine : r() > 0.5 ? palette.leaf : palette.leafDark;
          const th = voxel * (biome === "desert" ? 1.2 : 1.6);
          out.push({ p: [px, top + th / 2, pz], s: [voxel * 0.8, th, voxel * 0.8], c: jitterColor(tc, r(), 0.08) });
          if (biome === "snow") out.push({ p: [px, top + th + 0.03, pz], s: [voxel * 0.6, 0.06, voxel * 0.6], c: palette.snow });
        }
      }
    return out;
  }, [radius, voxel, maxHeight, biome, seed, trees]);

  return (
    <group position={position}>
      <Instanced items={items} />
    </group>
  );
};
