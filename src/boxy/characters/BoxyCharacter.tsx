import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Box, RBox, Vec3 } from "../primitives";
import { palette } from "../theme";
import { hairStyles } from "./hair";
import type { Action, CharacterSpec, Expression } from "./types";

/**
 * RIG KARAKTER BOXY
 * -----------------
 * Origin di telapak kaki (y=0), menghadap +Z (ke kamera default).
 * Proporsi (skala 1):
 *   sepatu 0.14 | kaki 0.30 | badan 0.62 | kepala 0.92  → total ±2.02 (+ rambut ≈ 2.2)
 *   Kepala ≈ 45% tinggi total dan LEBIH LEBAR dari badan (1.0 vs 0.72) → kesan chibi.
 * Semua animasi diturunkan dari useCurrentFrame() → deterministik & bisa di-scrub.
 */

export type BoxyCharacterProps = {
  spec: CharacterSpec;
  position?: Vec3;
  /** Rotasi Y dalam radian (0 = menghadap kamera). */
  facing?: number;
  expression?: Expression;
  action?: Action;
  /** Mulut bergerak seperti bicara. */
  talking?: boolean;
  /** Arah lirikan pupil, -1..1 per sumbu. */
  gaze?: [number, number];
  /** Offset frame supaya dua karakter tidak berkedip/bergerak bersamaan. */
  seed?: number;
  /** Benda di tangan kiri karakter (sisi kanan layar). */
  heldItem?: React.ReactNode;
};

// ---- dimensi dasar ----
const HEAD = { w: 1.0, h: 0.92, d: 0.9 };
const TORSO = { w: 0.72, h: 0.62, d: 0.42 };
const ARM = { w: 0.22, len: 0.6 };
const LEG = { w: 0.28, h: 0.3 };
const SHOE = { w: 0.32, h: 0.14, d: 0.44 };
const HIP_Y = SHOE.h + LEG.h; // 0.44
const SHOULDER_Y = HIP_Y + TORSO.h - 0.08; // titik pivot lengan
const HEAD_Y = HIP_Y + TORSO.h + 0.02 + HEAD.h / 2; // pusat kepala
const FACE_Z = HEAD.d / 2 + 0.006;
const DECAL = 0.02;

const darken = (hex: string, k = 0.85) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.round(v * k);
  return `#${((c((n >> 16) & 255) << 16) | (c((n >> 8) & 255) << 8) | c(n & 255))
    .toString(16)
    .padStart(6, "0")}`;
};

/* ------------------------------ WAJAH ------------------------------ */

type FaceState = {
  browY: number;
  browTilt: number; // + = ujung dalam turun (marah), - = ujung dalam naik (sedih)
  eyeScaleY: [number, number]; // kiri, kanan (dari sudut pandang penonton)
  mouth: "line" | "smile" | "open" | "o" | "frown" | "smirk";
  mouthOpen: number; // 0..1 untuk "open"
};

const expressionPresets: Record<Expression, Omit<FaceState, "mouthOpen">> = {
  neutral: { browY: 0, browTilt: 0, eyeScaleY: [1, 1], mouth: "line" },
  happy: { browY: 0.03, browTilt: -0.1, eyeScaleY: [1, 1], mouth: "smile" },
  surprised: { browY: 0.07, browTilt: -0.05, eyeScaleY: [1.12, 1.12], mouth: "o" },
  worried: { browY: 0.03, browTilt: -0.35, eyeScaleY: [1, 1], mouth: "frown" },
  angry: { browY: -0.03, browTilt: 0.4, eyeScaleY: [0.85, 0.85], mouth: "frown" },
  smug: { browY: 0.01, browTilt: 0.15, eyeScaleY: [0.6, 0.6], mouth: "smirk" },
  wink: { browY: 0.03, browTilt: 0, eyeScaleY: [1, 0.12], mouth: "smile" },
  sleepy: { browY: -0.02, browTilt: 0, eyeScaleY: [0.35, 0.35], mouth: "line" },
};

const Face: React.FC<{
  spec: CharacterSpec;
  state: FaceState;
  gaze: [number, number];
}> = ({ spec, state, gaze }) => {
  const white = spec.eyes?.white ?? palette.eyeWhite;
  const pupil = spec.eyes?.pupil ?? palette.pupil;
  const es = spec.eyes?.size ?? 1;
  const browColor = spec.brows?.color ?? spec.hair.color;
  const browT = spec.brows?.thickness ?? 0.07;
  const skinDark = darken(spec.skin, 0.86);
  const z = FACE_Z;
  const eyeY = 0.0;
  const eyeX = 0.21;

  const eye = (side: -1 | 1, sy: number) => {
    const inner = -side; // pupil condong ke tengah
    const ew = 0.2 * es;
    const eh = 0.24 * es * sy;
    if (sy < 0.2) {
      // mata tertutup = garis
      return (
        <Box key={side} size={[ew, 0.04, DECAL]} color={pupil} position={[side * eyeX, eyeY - 0.04, z]} castShadow={false} />
      );
    }
    const px = side * eyeX + inner * 0.025 + gaze[0] * 0.035;
    const py = eyeY - 0.025 * sy + gaze[1] * 0.03;
    return (
      <group key={side}>
        {spec.glasses ? (
          <Box size={[ew + 0.08, 0.24 * es + 0.08, DECAL]} color={spec.glasses.color} position={[side * eyeX, eyeY, z - 0.004]} castShadow={false} />
        ) : null}
        <Box size={[ew, eh, DECAL]} color={white} position={[side * eyeX, eyeY, z]} castShadow={false} />
        <Box size={[0.12 * es, Math.min(0.16 * es, eh * 0.8), DECAL]} color={pupil} position={[px, py, z + 0.004]} castShadow={false} />
        <Box size={[0.04 * es, 0.04 * es, DECAL]} color={white} position={[px - 0.03 * es, py + 0.045 * es * sy, z + 0.008]} castShadow={false} />
      </group>
    );
  };

  const brow = (side: -1 | 1) => (
    <Box
      key={`b${side}`}
      size={[0.26, browT, DECAL]}
      color={browColor}
      position={[side * eyeX, eyeY + 0.2 + state.browY, z + 0.002]}
      rotation={[0, 0, side * state.browTilt]}
      castShadow={false}
    />
  );

  const mouthY = -0.24;
  const md = palette.mouthDark;
  let mouth: React.ReactNode;
  switch (state.mouth) {
    case "smile":
      mouth = (
        <group>
          <Box size={[0.16, 0.05, DECAL]} color={md} position={[0, mouthY - 0.02, z]} castShadow={false} />
          <Box size={[0.05, 0.05, DECAL]} color={md} position={[-0.1, mouthY + 0.02, z]} castShadow={false} />
          <Box size={[0.05, 0.05, DECAL]} color={md} position={[0.1, mouthY + 0.02, z]} castShadow={false} />
        </group>
      );
      break;
    case "frown":
      mouth = (
        <group>
          <Box size={[0.16, 0.05, DECAL]} color={md} position={[0, mouthY + 0.01, z]} castShadow={false} />
          <Box size={[0.05, 0.05, DECAL]} color={md} position={[-0.1, mouthY - 0.03, z]} castShadow={false} />
          <Box size={[0.05, 0.05, DECAL]} color={md} position={[0.1, mouthY - 0.03, z]} castShadow={false} />
        </group>
      );
      break;
    case "smirk":
      mouth = (
        <group>
          <Box size={[0.16, 0.05, DECAL]} color={md} position={[0.02, mouthY, z]} castShadow={false} />
          <Box size={[0.05, 0.05, DECAL]} color={md} position={[0.12, mouthY + 0.04, z]} castShadow={false} />
        </group>
      );
      break;
    case "o":
      mouth = (
        <group>
          <Box size={[0.13, 0.14, DECAL]} color={md} position={[0, mouthY - 0.02, z]} castShadow={false} />
          <Box size={[0.09, 0.04, DECAL]} color={palette.tongue} position={[0, mouthY - 0.06, z + 0.004]} castShadow={false} />
        </group>
      );
      break;
    case "open": {
      const h = 0.05 + 0.13 * state.mouthOpen;
      mouth = (
        <group>
          <Box size={[0.18, h, DECAL]} color={md} position={[0, mouthY - h / 2 + 0.03, z]} castShadow={false} />
          {h > 0.09 ? (
            <Box size={[0.12, 0.04, DECAL]} color={palette.tongue} position={[0, mouthY - h + 0.06, z + 0.004]} castShadow={false} />
          ) : null}
        </group>
      );
      break;
    }
    default:
      mouth = <Box size={[0.14, 0.045, DECAL]} color={md} position={[0, mouthY, z]} castShadow={false} />;
  }

  return (
    <group>
      {eye(-1, state.eyeScaleY[0])}
      {eye(1, state.eyeScaleY[1])}
      {brow(-1)}
      {brow(1)}
      {/* hidung: kotak kecil sedikit lebih gelap & menonjol */}
      <Box size={[0.07, 0.07, 0.04]} color={skinDark} position={[0, -0.11, z + 0.01]} />
      {spec.blush !== false ? (
        <>
          <Box size={[0.15, 0.065, DECAL]} color={spec.blush ?? palette.blush} position={[-0.34, -0.15, z]} castShadow={false} />
          <Box size={[0.15, 0.065, DECAL]} color={spec.blush ?? palette.blush} position={[0.34, -0.15, z]} castShadow={false} />
        </>
      ) : null}
      {spec.facialHair?.type === "beard" ? (
        <>
          <Box size={[0.84, 0.2, DECAL]} color={spec.facialHair.color} position={[0, -0.33, z - 0.003]} castShadow={false} />
          <Box size={[0.3, 0.06, DECAL]} color={spec.facialHair.color} position={[0, -0.17, z]} castShadow={false} />
        </>
      ) : null}
      {spec.facialHair?.type === "mustache" ? (
        <Box size={[0.3, 0.06, DECAL]} color={spec.facialHair.color} position={[0, -0.17, z + 0.002]} castShadow={false} />
      ) : null}
      {mouth}
    </group>
  );
};

/* ---------------------------- HEADWEAR ---------------------------- */

const Headwear: React.FC<{ spec: CharacterSpec }> = ({ spec }) => {
  const hw = spec.headwear;
  if (!hw || hw.type === "none") return null;
  const top = HEAD.h / 2;
  const accent = hw.accent ?? darken(hw.color, 0.75);
  switch (hw.type) {
    case "headband":
      return (
        <group>
          <RBox size={[1.12, 0.15, 1.02]} color={hw.color} position={[0, top - 0.16, -0.02]} />
          {/* simpul + ekor pita di sisi kanan layar */}
          <RBox size={[0.08, 0.12, 0.12]} color={accent} position={[0.58, top - 0.16, -0.22]} />
          <RBox size={[0.06, 0.08, 0.3]} color={hw.color} position={[0.6, top - 0.24, -0.38]} rotation={[0.6, 0, 0]} />
          <RBox size={[0.06, 0.08, 0.26]} color={hw.color} position={[0.6, top - 0.08, -0.36]} rotation={[-0.5, 0, 0]} />
        </group>
      );
    case "cap":
      return (
        <group>
          <RBox size={[1.1, 0.3, 1.02]} color={hw.color} position={[0, top + 0.1, -0.02]} />
          <RBox size={[0.92, 0.06, 0.42]} color={accent} position={[0, top - 0.02, 0.62]} />
          <Box size={[0.22, 0.16, DECAL]} color={palette.paper} position={[0, top + 0.12, 0.505]} castShadow={false} />
        </group>
      );
    case "beanie":
      return (
        <group>
          <RBox size={[1.1, 0.42, 1.0]} color={hw.color} position={[0, top + 0.12, -0.02]} />
          <RBox size={[1.14, 0.14, 1.04]} color={accent} position={[0, top - 0.08, -0.02]} />
          <RBox size={[0.2, 0.18, 0.2]} color={accent} position={[0, top + 0.42, -0.02]} />
        </group>
      );
    case "hardhat":
      return (
        <group>
          <RBox size={[1.08, 0.34, 1.0]} color={hw.color} position={[0, top + 0.12, -0.02]} />
          <RBox size={[1.24, 0.06, 1.16]} color={hw.color} position={[0, top - 0.04, 0.02]} />
          <RBox size={[0.14, 0.12, 1.02]} color={accent} position={[0, top + 0.32, -0.02]} />
        </group>
      );
    case "crown":
      return (
        <group>
          <RBox size={[0.86, 0.16, 0.76]} color={hw.color} position={[0, top + 0.2, -0.02]} />
          {[-0.34, 0, 0.34].map((x) => (
            <RBox key={x} size={[0.16, 0.18, 0.16]} color={hw.color} position={[x, top + 0.36, 0.3]} />
          ))}
          <Box size={[0.1, 0.1, DECAL]} color={hw.accent ?? palette.danger} position={[0, top + 0.2, 0.39]} />
        </group>
      );
    default:
      return null;
  }
};

/* ------------------------------ RIG ------------------------------ */

const TAU = Math.PI * 2;

export const BoxyCharacter: React.FC<BoxyCharacterProps> = ({
  spec,
  position = [0, 0, 0],
  facing = 0,
  expression = "neutral",
  action = "idle",
  talking = false,
  gaze = [0, 0],
  seed = 0,
  heldItem,
}) => {
  const frame = useCurrentFrame() + seed * 37;
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const s = spec.scale ?? 1;

  // ---- pose dasar ----
  let bodyY = Math.sin(t * TAU * 0.5) * 0.012; // napas
  let bodyTilt = 0;
  let headTilt = Math.sin(t * TAU * 0.27) * 0.04;
  let headNod = 0;
  // lengan: [rotX, rotZ] — L = sisi +X (kanan layar), R = sisi -X
  let armL: [number, number] = [0, 0.08];
  let armR: [number, number] = [0, -0.08];
  let legL = 0;
  let legR = 0;

  const swing = (hz: number) => Math.sin(t * TAU * hz);

  switch (action) {
    case "talk":
      armL = [-0.35 + swing(0.9) * 0.18, 0.22];
      armR = [-0.15 + swing(0.7) * 0.1, -0.12];
      headNod = swing(1.6) * 0.03;
      break;
    case "wave":
      armL = [0, 2.55 + swing(2) * 0.35];
      headTilt += 0.06;
      break;
    case "point":
      armL = [-0.15, 1.45];
      bodyTilt = -0.04;
      break;
    case "present":
      armL = [-0.6, 0.65];
      armR = [-0.6, -0.65];
      break;
    case "cheer": {
      const b = Math.abs(swing(1.5));
      armL = [0, 2.7 + b * 0.2];
      armR = [0, -2.7 - b * 0.2];
      bodyY += b * 0.12;
      break;
    }
    case "think":
      armR = [-2.0, -0.55];
      armL = [-0.2, 0.1];
      headTilt = 0.12;
      break;
    case "walk":
    case "run": {
      const hz = action === "run" ? 2.6 : 1.6;
      const amp = action === "run" ? 0.9 : 0.55;
      const p = swing(hz);
      legL = p * amp;
      legR = -p * amp;
      armL = [-p * amp * 0.9, 0.08];
      armR = [p * amp * 0.9, -0.08];
      bodyY += Math.abs(Math.cos(t * TAU * hz)) * (action === "run" ? 0.08 : 0.04);
      bodyTilt = action === "run" ? 0.12 : 0.03;
      break;
    }
    case "jump": {
      const cyc = (t * 1.2) % 1;
      const h = Math.max(0, Math.sin(cyc * Math.PI * 1.25));
      bodyY += h * 0.6;
      armL = [0, 0.4 + h * 2.2];
      armR = [0, -0.4 - h * 2.2];
      legL = -h * 0.3;
      legR = -h * 0.3;
      break;
    }
    default:
      armL = [Math.sin(t * TAU * 0.5) * 0.04, 0.08];
      armR = [-Math.sin(t * TAU * 0.5) * 0.04, -0.08];
  }

  // ---- wajah ----
  const preset = expressionPresets[expression];
  const blinkPhase = frame % 97;
  const blinking = blinkPhase < 4 && expression !== "wink" && expression !== "sleepy";
  const talkOpen = talking
    ? Math.max(0, Math.sin(t * TAU * 4.2) * 0.6 + Math.sin(t * TAU * 6.7) * 0.4)
    : 0;
  const face: FaceState = {
    ...preset,
    eyeScaleY: blinking ? [0.1, 0.1] : preset.eyeScaleY,
    mouth: talking && talkOpen > 0.15 ? "open" : preset.mouth,
    mouthOpen: talkOpen,
  };

  const o = spec.outfit;
  const sleeve = o.sleeveColor ?? o.topColor;
  const shortSleeve = o.top === "tee";
  const soles = o.soles ?? palette.paper;
  // Topi menutup ubun-ubun: buang balok rambut yang menembus atas topi.
  const covered = ["cap", "beanie", "hardhat"].includes(spec.headwear?.type ?? "none");
  const hair = hairStyles[spec.hair.style].filter((b) => !covered || b[1] < 0.1);

  const arm = (side: -1 | 1, rot: [number, number]) => (
    <group key={side} position={[side * (TORSO.w / 2 + ARM.w / 2 + 0.01), SHOULDER_Y, 0]} rotation={[rot[0], 0, rot[1]]}>
      {shortSleeve ? (
        <>
          <RBox size={[ARM.w + 0.03, 0.24, ARM.w + 0.03]} color={sleeve} position={[0, -0.1, 0]} />
          <RBox size={[ARM.w, ARM.len - 0.2, ARM.w]} color={spec.skin} position={[0, -0.22 - (ARM.len - 0.2) / 2 + 0.04, 0]} />
        </>
      ) : (
        <>
          <RBox size={[ARM.w, ARM.len - 0.12, ARM.w]} color={sleeve} position={[0, -(ARM.len - 0.12) / 2 + 0.06, 0]} />
          <RBox size={[ARM.w - 0.02, 0.16, ARM.w - 0.02]} color={spec.skin} position={[0, -ARM.len + 0.06, 0]} />
        </>
      )}
      {side === 1 && heldItem ? <group position={[0, -ARM.len, 0.08]}>{heldItem}</group> : null}
    </group>
  );

  const leg = (side: -1 | 1, rx: number) => {
    const pants = o.bottom === "pants";
    return (
      <group key={side} position={[side * 0.17, HIP_Y, 0]} rotation={[rx, 0, 0]}>
        <RBox size={[LEG.w, LEG.h + 0.04, LEG.w]} color={pants ? o.bottomColor : spec.skin} position={[0, -LEG.h / 2, 0]} />
        <RBox size={[SHOE.w, SHOE.h * 0.62, SHOE.d]} color={o.shoes} position={[0, -LEG.h - SHOE.h * 0.38, 0.05]} />
        <Box size={[SHOE.w + 0.01, SHOE.h * 0.38, SHOE.d + 0.01]} color={soles} position={[0, -LEG.h - SHOE.h * 0.81, 0.05]} />
      </group>
    );
  };

  return (
    <group position={position} rotation={[0, facing, 0]} scale={s}>
      <group position={[0, bodyY, 0]} rotation={[bodyTilt, 0, 0]}>
        {leg(-1, legR)}
        {leg(1, legL)}

        {/* pinggul / bawahan */}
        {o.bottom === "skirt" ? (
          <RBox size={[TORSO.w + 0.14, 0.26, TORSO.d + 0.12]} color={o.bottomColor} position={[0, HIP_Y + 0.06, 0]} />
        ) : (
          <RBox size={[TORSO.w, 0.2, TORSO.d]} color={o.bottomColor} position={[0, HIP_Y + 0.06, 0]} />
        )}
        {o.bottom === "shorts" ? (
          <>
            <RBox size={[LEG.w + 0.04, 0.16, LEG.w + 0.04]} color={o.bottomColor} position={[-0.17, HIP_Y - 0.04, 0]} />
            <RBox size={[LEG.w + 0.04, 0.16, LEG.w + 0.04]} color={o.bottomColor} position={[0.17, HIP_Y - 0.04, 0]} />
          </>
        ) : null}

        {/* badan */}
        <RBox size={[TORSO.w, TORSO.h - 0.14, TORSO.d]} color={o.topColor} position={[0, HIP_Y + 0.16 + (TORSO.h - 0.14) / 2, 0]} />
        {o.top === "dress" ? (
          <RBox size={[TORSO.w + 0.16, 0.4, TORSO.d + 0.14]} color={o.topColor} position={[0, HIP_Y + 0.02, 0]} />
        ) : null}
        {o.top === "hoodie" ? (
          <>
            <RBox size={[0.62, 0.2, 0.18]} color={darken(o.topColor, 0.9)} position={[0, HIP_Y + TORSO.h - 0.02, -0.2]} />
            <Box size={[0.42, 0.14, DECAL]} color={darken(o.topColor, 0.9)} position={[0, HIP_Y + 0.3, TORSO.d / 2 + 0.006]} castShadow={false} />
          </>
        ) : null}
        {o.top === "jacket" ? (
          <Box size={[0.14, TORSO.h - 0.16, DECAL]} color={o.vest ?? palette.paper} position={[0, HIP_Y + 0.16 + (TORSO.h - 0.16) / 2, TORSO.d / 2 + 0.006]} castShadow={false} />
        ) : null}
        {o.vest && o.top !== "jacket" ? (
          <RBox size={[TORSO.w * 0.72, TORSO.h - 0.12, TORSO.d + 0.04]} color={o.vest} position={[0, HIP_Y + 0.17 + (TORSO.h - 0.12) / 2, 0]} />
        ) : null}
        {o.badge ? (
          <group>
            <Box size={[0.03, 0.18, DECAL]} color={palette.ink} position={[-0.08, HIP_Y + TORSO.h - 0.12, TORSO.d / 2 + 0.03]} castShadow={false} />
            <Box size={[0.03, 0.18, DECAL]} color={palette.ink} position={[0.08, HIP_Y + TORSO.h - 0.12, TORSO.d / 2 + 0.03]} castShadow={false} />
            <RBox size={[0.18, 0.13, 0.03]} color={o.badge} position={[0, HIP_Y + TORSO.h - 0.26, TORSO.d / 2 + 0.035]} />
          </group>
        ) : null}
        {o.chestMark ? (
          <Box size={[0.12, 0.14, DECAL]} color={o.chestMark} position={[0, HIP_Y + 0.3, TORSO.d / 2 + 0.03]} castShadow={false} />
        ) : null}

        {arm(-1, armR)}
        {arm(1, armL)}

        {/* kepala */}
        <group position={[0, HEAD_Y, 0]} rotation={[headNod, 0, headTilt]}>
          <RBox size={[HEAD.w, HEAD.h, HEAD.d]} color={spec.skin} bevel={0.06} />
          <Face spec={spec} state={face} gaze={gaze} />
          <group position={[0, HEAD.h / 2, 0]}>
            {hair.map(([x, y, z, w, h, d], i) => (
              <RBox key={i} size={[w, h, d]} color={spec.hair.color} position={[x, y, z]} bevel={0.03} />
            ))}
          </group>
          <Headwear spec={spec} />
        </group>
      </group>
    </group>
  );
};

/** Tinggi karakter (unit dunia) — berguna untuk framing kamera. */
export const characterHeight = (spec: CharacterSpec) => 2.2 * (spec.scale ?? 1);
export const characterHeadY = (spec: CharacterSpec) => HEAD_Y * (spec.scale ?? 1);
