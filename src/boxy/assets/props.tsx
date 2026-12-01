import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Box, RBox, TextPlane } from "../primitives";
import { palette } from "../theme";
import type { AssetBaseProps } from "./nature";

const Wrap: React.FC<AssetBaseProps & { children: React.ReactNode }> = ({ position, rotation, scale = 1, children }) => (
  <group position={position} rotation={rotation} scale={scale}>
    {children}
  </group>
);

/** Papan info hitam bertiang, teks kecil + angka/teks besar warna aksen. */
export const Signboard: React.FC<
  AssetBaseProps & { title?: string; value?: string; valueColor?: string; width?: number }
> = ({ title = "PAPAN INFO", value = "0", valueColor = palette.danger, width = 1.6, ...p }) => (
  <Wrap {...p}>
    <RBox size={[0.08, 1.6, 0.08]} color={palette.board} position={[-width / 2 + 0.2, 0.8, -0.02]} />
    <RBox size={[0.08, 1.6, 0.08]} color={palette.board} position={[width / 2 - 0.2, 0.8, -0.02]} />
    <RBox size={[width, 1.0, 0.1]} color={palette.board} position={[0, 1.9, 0]} />
    <Box size={[width - 0.08, 0.94, 0.02]} color={palette.accentDark} position={[0, 1.9, 0.045]} castShadow={false} />
    <TextPlane
      width={width - 0.12}
      height={0.9}
      background={palette.board}
      position={[0, 1.9, 0.058]}
      lines={[
        { text: title, color: palette.paper, size: 0.13, weight: 800 },
        { text: value, color: valueColor, size: 0.5 },
      ]}
    />
  </Wrap>
);

/** Menara bertingkat dengan jendela aksen menyala + antena berkedip. */
export const Tower: React.FC<AssetBaseProps & { floors?: number; label?: string; glow?: string }> = ({
  floors = 6,
  label = "MENARA",
  glow = palette.accent,
  ...p
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulse = 0.6 + 0.4 * Math.sin((frame / fps) * Math.PI * 2);
  const fh = 0.62;
  return (
    <Wrap {...p}>
      <RBox size={[1.9, 0.22, 1.9]} color={palette.ink} position={[0, 0.11, 0]} />
      {Array.from({ length: floors }).map((_, i) => (
        <group key={i} position={[0, 0.22 + i * fh, 0]}>
          <RBox size={[1.4, fh - 0.06, 1.4]} color={palette.wallWhite} position={[0, (fh - 0.06) / 2, 0]} />
          <Box size={[1.42, 0.06, 1.42]} color={palette.wallShade} position={[0, fh - 0.03, 0]} />
          {[-0.33, 0.33].map((x) => (
            <Box key={x} size={[0.42, 0.32, 0.02]} color={glow} emissive={glow} emissiveIntensity={0.35} position={[x, fh / 2, 0.71]} castShadow={false} />
          ))}
        </group>
      ))}
      <group position={[0, 0.22 + floors * fh, 0]}>
        <RBox size={[1.2, 0.3, 0.1]} color={palette.ink} position={[0, 0.25, 0.6]} />
        <TextPlane width={1.1} height={0.24} position={[0, 0.25, 0.66]} lines={[{ text: label, color: palette.paper, size: 0.17 }]} />
        <Box size={[0.06, 1.2, 0.06]} color={palette.metal} position={[0, 0.6, 0]} />
        <RBox size={[0.2, 0.2, 0.2]} color={glow} emissive={glow} emissiveIntensity={pulse * 1.5} position={[0, 1.25, 0]} castShadow={false} />
      </group>
    </Wrap>
  );
};

/** Podium / kotak suara. */
export const Podium: React.FC<AssetBaseProps & { top?: string; label?: string }> = ({ top = palette.accent, label, ...p }) => (
  <Wrap {...p}>
    <RBox size={[1.2, 0.8, 0.9]} color={palette.wallShade} position={[0, 0.4, 0]} />
    <RBox size={[1.3, 0.14, 1.0]} color={top} position={[0, 0.86, 0]} />
    {label ? (
      <TextPlane width={1.0} height={0.3} background={palette.accentDark} position={[0, 0.42, 0.456]} lines={[{ text: label, color: palette.paper, size: 0.16 }]} />
    ) : null}
  </Wrap>
);

/** Rumah kotak sederhana dengan atap bertingkat. */
export const House: React.FC<AssetBaseProps & { wall?: string; roof?: string }> = ({ wall = palette.wallWhite, roof = palette.roof, ...p }) => (
  <Wrap {...p}>
    <RBox size={[2.4, 1.6, 2.0]} color={wall} position={[0, 0.8, 0]} />
    <RBox size={[2.7, 0.3, 2.3]} color={roof} position={[0, 1.75, 0]} />
    <RBox size={[2.1, 0.3, 1.7]} color={roof} position={[0, 2.05, 0]} />
    <RBox size={[1.3, 0.3, 0.9]} color={roof} position={[0, 2.35, 0]} />
    <Box size={[0.55, 0.95, 0.04]} color={palette.wood} position={[0, 0.48, 1.01]} />
    <Box size={[0.5, 0.42, 0.04]} color={palette.waterShallow} position={[-0.78, 1.0, 1.01]} emissive={palette.waterShallow} emissiveIntensity={0.15} />
    <Box size={[0.5, 0.42, 0.04]} color={palette.waterShallow} position={[0.78, 1.0, 1.01]} emissive={palette.waterShallow} emissiveIntensity={0.15} />
  </Wrap>
);

/** Bendera berkibar (kain = 4 segmen bergelombang). */
export const Flag: React.FC<AssetBaseProps & { color?: string; color2?: string }> = ({
  color = palette.danger,
  color2 = palette.paper,
  ...p
}) => {
  const frame = useCurrentFrame();
  return (
    <Wrap {...p}>
      <RBox size={[0.08, 2.6, 0.08]} color={palette.metal} position={[0, 1.3, 0]} />
      {Array.from({ length: 4 }).map((_, i) => {
        const z = Math.sin(frame * 0.2 - i * 0.9) * 0.08 * (i + 1) * 0.5;
        return (
          <group key={i} position={[0.2 + i * 0.25, 2.3, z]}>
            <Box size={[0.25, 0.25, 0.04]} color={color} position={[0, 0.125, 0]} />
            <Box size={[0.25, 0.25, 0.04]} color={color2} position={[0, -0.125, 0]} />
          </group>
        );
      })}
    </Wrap>
  );
};

/** Kunci emas (ikon "akses/kekuasaan"). Berputar pelan bila spin=true. */
export const Key: React.FC<AssetBaseProps & { spin?: boolean; color?: string }> = ({ spin = true, color = palette.gold, rotation = [0, 0, 0], ...p }) => {
  const frame = useCurrentFrame();
  return (
    <Wrap rotation={[rotation[0], rotation[1] + (spin ? frame * 0.05 : 0), rotation[2]]} {...p}>
      <RBox size={[0.5, 0.5, 0.1]} color={color} position={[0, 0.9, 0]} roughness={0.4} />
      <Box size={[0.22, 0.22, 0.12]} color={palette.ink} position={[0, 0.9, 0]} />
      <RBox size={[0.12, 0.7, 0.1]} color={color} position={[0, 0.35, 0]} roughness={0.4} />
      <RBox size={[0.2, 0.08, 0.1]} color={color} position={[0.1, 0.1, 0]} />
      <RBox size={[0.16, 0.08, 0.1]} color={color} position={[0.08, 0.26, 0]} />
    </Wrap>
  );
};

/** Peti kayu. */
export const Crate: React.FC<AssetBaseProps> = (p) => (
  <Wrap {...p}>
    <RBox size={[0.8, 0.8, 0.8]} color={palette.wood} position={[0, 0.4, 0]} />
    <Box size={[0.82, 0.1, 0.82]} color="#8E6440" position={[0, 0.7, 0]} />
    <Box size={[0.82, 0.1, 0.82]} color="#8E6440" position={[0, 0.1, 0]} />
  </Wrap>
);

/** Monolit / layar hitam (bisa jadi "kursi presiden kosong", TV, portal). */
export const Monolith: React.FC<AssetBaseProps & { color?: string; base?: string }> = ({ color = palette.board, base = palette.accent, ...p }) => (
  <Wrap {...p}>
    <RBox size={[1.0, 0.25, 0.7]} color={base} position={[0, 0.12, 0]} />
    <RBox size={[0.9, 1.4, 0.16]} color={color} position={[0, 0.95, -0.15]} roughness={0.35} />
  </Wrap>
);
