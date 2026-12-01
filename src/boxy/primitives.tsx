import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { material as matCfg } from "./theme";

export type Vec3 = [number, number, number];

/* ------------------------------------------------------------------ */
/* Cache geometri & material: ribuan box tetap ringan.                */
/* ------------------------------------------------------------------ */

const geoCache = new Map<string, THREE.BufferGeometry>();
const matCache = new Map<string, THREE.MeshStandardMaterial>();

export const boxGeo = (w: number, h: number, d: number, bevel = 0) => {
  const key = `${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}|${bevel.toFixed(3)}`;
  let g = geoCache.get(key);
  if (!g) {
    g =
      bevel > 0
        ? new RoundedBoxGeometry(w, h, d, 2, Math.min(bevel, Math.min(w, h, d) / 2 - 0.001))
        : new THREE.BoxGeometry(w, h, d);
    geoCache.set(key, g);
  }
  return g;
};

export type MatOpts = {
  emissive?: string;
  emissiveIntensity?: number;
  opacity?: number;
  roughness?: number;
};

export const mat = (color: string, o: MatOpts = {}) => {
  const key = `${color}|${o.emissive ?? ""}|${o.emissiveIntensity ?? 0}|${o.opacity ?? 1}|${o.roughness ?? matCfg.roughness}`;
  let m = matCache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      roughness: o.roughness ?? matCfg.roughness,
      metalness: matCfg.metalness,
      emissive: o.emissive ?? "#000000",
      emissiveIntensity: o.emissiveIntensity ?? 0,
      transparent: (o.opacity ?? 1) < 1,
      opacity: o.opacity ?? 1,
    });
    matCache.set(key, m);
  }
  return m;
};

/* ------------------------------------------------------------------ */
/* Box primitif. SEMUA bentuk di dunia Boxy dibangun dari ini.         */
/* ------------------------------------------------------------------ */

export type BoxProps = {
  size: Vec3;
  color: string;
  position?: Vec3;
  rotation?: Vec3;
  /** Radius bevel absolut. 0 = sudut tajam (untuk decal wajah / voxel terrain). */
  bevel?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
} & MatOpts;

/** Box sudut tajam (untuk decal, tile, voxel). */
export const Box: React.FC<BoxProps> = ({
  size,
  color,
  position,
  rotation,
  bevel = 0,
  castShadow = true,
  receiveShadow = true,
  ...m
}) => (
  <mesh
    geometry={boxGeo(size[0], size[1], size[2], bevel)}
    material={mat(color, m)}
    position={position}
    rotation={rotation}
    castShadow={castShadow}
    receiveShadow={receiveShadow}
  />
);

/** Rounded box — default untuk karakter & props (bevel lembut khas gaya boxy). */
export const RBox: React.FC<BoxProps> = ({ bevel, size, ...rest }) => (
  <Box size={size} bevel={bevel ?? Math.min(...size) * matCfg.bevel} {...rest} />
);

/* ------------------------------------------------------------------ */
/* Teks di dalam dunia 3D (papan nama, label) via CanvasTexture.       */
/* ------------------------------------------------------------------ */

export type TextPlaneProps = {
  lines: { text: string; color: string; size: number; weight?: number }[];
  width: number; // unit dunia
  height: number; // unit dunia
  background?: string;
  position?: Vec3;
  rotation?: Vec3;
};

export const TextPlane: React.FC<TextPlaneProps> = ({
  lines,
  width,
  height,
  background,
  position,
  rotation,
}) => {
  const texture = useMemo(() => {
    const pxPerUnit = 256;
    const c = document.createElement("canvas");
    c.width = Math.round(width * pxPerUnit);
    c.height = Math.round(height * pxPerUnit);
    const ctx = c.getContext("2d")!;
    if (background) {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, c.width, c.height);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const total = lines.reduce((s, l) => s + l.size * 1.15, 0);
    let y = (c.height - total * pxPerUnit) / 2;
    for (const l of lines) {
      const px = l.size * pxPerUnit;
      ctx.font = `${l.weight ?? 900} ${px}px Montserrat, 'Arial Black', sans-serif`;
      ctx.fillStyle = l.color;
      ctx.fillText(l.text, c.width / 2, y + px * 0.575);
      y += px * 1.15;
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [JSON.stringify(lines), width, height, background]);

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} transparent={!background} toneMapped={false} />
    </mesh>
  );
};

/** Group helper dengan posisi/rotasi/skala uniform. */
export const G: React.FC<{
  position?: Vec3;
  rotation?: Vec3;
  scale?: number;
  children?: React.ReactNode;
}> = ({ position, rotation, scale = 1, children }) => (
  <group position={position} rotation={rotation} scale={scale}>
    {children}
  </group>
);
