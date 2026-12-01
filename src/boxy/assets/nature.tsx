import React from "react";
import { useCurrentFrame } from "remotion";
import { Box, RBox, Vec3 } from "../primitives";
import { mulberry32, jitterColor } from "../rng";
import { palette } from "../theme";

export type AssetBaseProps = {
  position?: Vec3;
  rotation?: Vec3;
  scale?: number;
  seed?: number;
};

const Wrap: React.FC<AssetBaseProps & { children: React.ReactNode }> = ({
  position,
  rotation,
  scale = 1,
  children,
}) => (
  <group position={position} rotation={rotation} scale={scale}>
    {children}
  </group>
);

/** Pohon bulat-kotak: batang + 1–3 kubus kanopi bertumpuk. Tinggi ±2.4 unit. */
export const Tree: React.FC<AssetBaseProps & { leaf?: string; trunk?: string }> = ({
  leaf = palette.leaf,
  trunk = palette.trunk,
  seed = 1,
  ...p
}) => {
  const r = mulberry32(seed);
  const h = 0.9 + r() * 0.5;
  const c = 1.1 + r() * 0.4;
  const l1 = jitterColor(leaf, r(), 0.08);
  return (
    <Wrap {...p}>
      <RBox size={[0.28, h, 0.28]} color={trunk} position={[0, h / 2, 0]} />
      <RBox size={[c, c * 0.8, c]} color={l1} position={[0, h + c * 0.35, 0]} />
      <RBox size={[c * 0.7, c * 0.5, c * 0.7]} color={jitterColor(palette.leafLight, r(), 0.06)} position={[(r() - 0.5) * 0.2, h + c * 0.9, (r() - 0.5) * 0.2]} />
      {r() > 0.5 ? (
        <RBox size={[c * 0.45, c * 0.4, c * 0.45]} color={jitterColor(palette.leafDark, r(), 0.06)} position={[c * 0.45, h + c * 0.15, 0.1]} />
      ) : null}
    </Wrap>
  );
};

/** Cemara bertingkat. snow=true untuk daerah bersalju. Tinggi ±2.6 unit. */
export const PineTree: React.FC<AssetBaseProps & { snow?: boolean }> = ({ snow = false, seed = 1, ...p }) => {
  const r = mulberry32(seed);
  const tiers = 3 + Math.floor(r() * 2);
  return (
    <Wrap {...p}>
      <RBox size={[0.24, 0.6, 0.24]} color={palette.trunk} position={[0, 0.3, 0]} />
      {Array.from({ length: tiers }).map((_, i) => {
        const w = 1.2 - i * (0.85 / tiers);
        const y = 0.6 + i * 0.42;
        return (
          <group key={i}>
            <RBox size={[w, 0.42, w]} color={jitterColor(palette.pine, r(), 0.06)} position={[0, y + 0.21, 0]} />
            {snow ? <Box size={[w * 0.8, 0.06, w * 0.8]} color={palette.snow} position={[0, y + 0.44, 0]} /> : null}
          </group>
        );
      })}
    </Wrap>
  );
};

/** Kaktus kolom + 0–2 lengan. */
export const Cactus: React.FC<AssetBaseProps> = ({ seed = 1, ...p }) => {
  const r = mulberry32(seed);
  const h = 1.0 + r() * 0.8;
  const col = jitterColor(palette.cactus, r(), 0.08);
  return (
    <Wrap {...p}>
      <RBox size={[0.34, h, 0.34]} color={col} position={[0, h / 2, 0]} />
      {r() > 0.3 ? (
        <>
          <RBox size={[0.3, 0.18, 0.22]} color={col} position={[0.3, h * 0.45, 0]} />
          <RBox size={[0.22, 0.45, 0.22]} color={col} position={[0.4, h * 0.45 + 0.25, 0]} />
        </>
      ) : null}
      {r() > 0.5 ? (
        <>
          <RBox size={[0.3, 0.18, 0.22]} color={col} position={[-0.3, h * 0.6, 0]} />
          <RBox size={[0.22, 0.35, 0.22]} color={col} position={[-0.4, h * 0.6 + 0.2, 0]} />
        </>
      ) : null}
    </Wrap>
  );
};

/** Semak rendah. */
export const Bush: React.FC<AssetBaseProps & { color?: string }> = ({ color = palette.leafLight, seed = 1, ...p }) => {
  const r = mulberry32(seed);
  return (
    <Wrap {...p}>
      <RBox size={[0.7, 0.45, 0.6]} color={jitterColor(color, r())} position={[0, 0.22, 0]} />
      <RBox size={[0.45, 0.35, 0.45]} color={jitterColor(palette.leaf, r())} position={[0.35, 0.18, 0.1]} />
    </Wrap>
  );
};

/** Batu: 2–3 balok abu tumpang tindih. */
export const Rock: React.FC<AssetBaseProps> = ({ seed = 1, ...p }) => {
  const r = mulberry32(seed);
  return (
    <Wrap {...p}>
      <RBox size={[0.8, 0.5, 0.7]} color={jitterColor(palette.stone, r())} position={[0, 0.25, 0]} rotation={[0, r(), 0]} />
      <RBox size={[0.5, 0.35, 0.5]} color={jitterColor(palette.stoneDark, r())} position={[0.35, 0.17, 0.2]} rotation={[0, r(), 0]} />
    </Wrap>
  );
};

/** Bunga kecil (penghias tanah). */
export const Flower: React.FC<AssetBaseProps & { color?: string }> = ({ color = palette.danger, ...p }) => (
  <Wrap {...p}>
    <Box size={[0.05, 0.3, 0.05]} color={palette.leaf} position={[0, 0.15, 0]} />
    <RBox size={[0.18, 0.12, 0.18]} color={color} position={[0, 0.34, 0]} />
    <Box size={[0.08, 0.13, 0.08]} color={palette.gold} position={[0, 0.34, 0]} />
  </Wrap>
);

/** Awan voxel: tumpukan balok pipih putih, alas sedikit abu. Melayang pelan. */
export const Cloud: React.FC<AssetBaseProps & { drift?: number }> = ({ seed = 1, drift = 0.01, position = [0, 8, 0], ...p }) => {
  const frame = useCurrentFrame();
  const r = mulberry32(seed);
  const parts = Array.from({ length: 3 + Math.floor(r() * 3) }).map(() => ({
    x: (r() - 0.5) * 3,
    z: (r() - 0.5) * 1.6,
    w: 1.2 + r() * 1.6,
    d: 0.9 + r() * 1.0,
    y: Math.floor(r() * 2) * 0.35,
  }));
  return (
    <Wrap position={[position[0] + frame * drift, position[1], position[2]]} {...p}>
      {parts.map((c, i) => (
        <group key={i}>
          <RBox size={[c.w, 0.4, c.d]} color={palette.cloud} position={[c.x, c.y + 0.05, c.z]} castShadow={false} />
          <Box size={[c.w * 0.92, 0.12, c.d * 0.92]} color={palette.cloudShade} position={[c.x, c.y - 0.18, c.z]} castShadow={false} />
        </group>
      ))}
    </Wrap>
  );
};
