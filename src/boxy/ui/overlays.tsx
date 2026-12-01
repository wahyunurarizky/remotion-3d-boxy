import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { palette } from "../theme";
import { montserrat } from "./fonts";

/**
 * OVERLAY UI — semua koordinat untuk kanvas 1080×1920.
 * Zona aman Shorts/Reels/TikTok: atas 150px, bawah 380px (tombol & caption platform),
 * kanan 140px (tombol like/comment). Jangan taruh teks penting di sana.
 */

const font: React.CSSProperties = { fontFamily: montserrat, fontWeight: 900, letterSpacing: -1 };

const usePop = (delay = 0, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping, stiffness: 180, mass: 0.7 } });
};

/** Pisah teks jadi span; kata di `highlight` diberi warna aksen. */
const Highlighted: React.FC<{ text: string; highlight?: string[]; color?: string }> = ({
  text,
  highlight = [],
  color = palette.accent,
}) => (
  <>
    {text.split(" ").map((w, i) => (
      <span key={i} style={{ color: highlight.some((h) => h.toUpperCase() === w.toUpperCase().replace(/[^\w]/g, "")) ? color : undefined }}>
        {w}
        {i < text.split(" ").length - 1 ? " " : ""}
      </span>
    ))}
  </>
);

/* ------------------------------------------------------------------ */
/* 1. TITLE CARD — judul episode di atas (kicker kecil + judul besar)  */
/* ------------------------------------------------------------------ */

export const TitleCard: React.FC<{ kicker?: string; title: string; icon?: string; delay?: number; top?: number }> = ({
  kicker,
  title,
  icon,
  delay = 0,
  top = 190,
}) => {
  const p = usePop(delay, 14);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        transform: `translateY(${interpolate(p, [0, 1], [-260, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
        opacity: p,
      }}
    >
      <div
        style={{
          ...font,
          background: "rgba(19,32,26,0.92)",
          border: `5px solid ${palette.accent}`,
          boxShadow: `0 0 0 4px rgba(19,32,26,0.6), 0 14px 30px rgba(0,0,0,0.25)`,
          borderRadius: 30,
          padding: "22px 44px 26px",
          maxWidth: 860,
          textAlign: "left",
        }}
      >
        {kicker ? (
          <div style={{ color: palette.accent, fontSize: 34, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase" }}>
            {icon ? `${icon} ` : ""}
            {kicker}
          </div>
        ) : null}
        <div style={{ color: palette.paper, fontSize: 84, lineHeight: 1.0, textTransform: "uppercase" }}>{title}</div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 2. KINETIC CAPTION — kata kunci raksasa + pil penjelas              */
/* ------------------------------------------------------------------ */

export const KineticCaption: React.FC<{
  /** Kata besar (1–2 kata, KAPITAL). */
  big?: string;
  /** Teks pil kecil (3–5 kata). */
  sub?: string;
  /** Kata di `sub` yang diwarnai aksen. */
  highlight?: string[];
  subPosition?: "above" | "below";
  /** Posisi vertikal pusat caption (px dari atas). Default 1180 (≈ dada karakter di shot medium). */
  y?: number;
  delay?: number;
  bigColor?: string;
}> = ({ big, sub, highlight, subPosition = "below", y = 1180, delay = 0, bigColor = palette.accent }) => {
  const p = usePop(delay, 9);
  const p2 = usePop(delay + 3, 14);
  const pill = sub ? (
    <div
      style={{
        ...font,
        fontWeight: 800,
        fontSize: 50,
        color: palette.paper,
        background: "rgba(19,32,26,0.92)",
        borderRadius: 18,
        padding: "8px 26px 10px",
        transform: `scale(${interpolate(p2, [0, 1], [0.6, 1])})`,
        opacity: p2,
        textTransform: "uppercase",
        boxShadow: "0 8px 18px rgba(0,0,0,0.25)",
      }}
    >
      <Highlighted text={sub} highlight={highlight} />
    </div>
  ) : null;

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 140,
        top: y,
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      {subPosition === "above" ? pill : null}
      {big ? (
        <div
          style={{
            ...font,
            fontSize: big.length > 9 ? 120 : 170,
            lineHeight: 0.95,
            color: bigColor,
            WebkitTextStroke: `12px ${palette.paper}`,
            paintOrder: "stroke fill",
            textShadow: "0 10px 0 rgba(19,32,26,0.85), 0 18px 30px rgba(0,0,0,0.3)",
            transform: `scale(${interpolate(p, [0, 1], [0.4, 1])}) rotate(${interpolate(p, [0, 1], [-6, 0])}deg)`,
            opacity: Math.min(1, p * 2),
            textTransform: "uppercase",
            textAlign: "center",
          }}
        >
          {big}
        </div>
      ) : null}
      {subPosition === "below" ? pill : null}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 3. MAP LABEL — label miring untuk peta / anotasi objek              */
/* ------------------------------------------------------------------ */

export const MapLabel: React.FC<{
  text: string;
  x: number; // px
  y: number; // px
  variant?: "dark" | "accent";
  tilt?: number; // derajat
  delay?: number;
}> = ({ text, x, y, variant = "dark", tilt = 0, delay = 0 }) => {
  const p = usePop(delay, 12);
  const dark = variant === "dark";
  return (
    <div
      style={{
        ...font,
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%,-50%) rotate(${tilt}deg) scale(${p})`,
        background: dark ? palette.ink : palette.accent,
        color: dark ? palette.paper : palette.ink,
        fontSize: 36,
        fontWeight: 800,
        padding: "6px 18px 8px",
        borderRadius: 8,
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        boxShadow: "0 6px 14px rgba(0,0,0,0.25)",
      }}
    >
      {text}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 4. HUD — handle channel kiri-atas + penghitung kanan-atas           */
/* ------------------------------------------------------------------ */

export const Hud: React.FC<{ handle?: string; counters?: { icon: string; value: string | number }[] }> = ({
  handle,
  counters = [],
}) => (
  <>
    {handle ? (
      <div style={{ ...font, position: "absolute", top: 120, left: 50, fontSize: 30, fontWeight: 800, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 6px rgba(0,0,0,0.35)" }}>
        {handle}
      </div>
    ) : null}
    {counters.length ? (
      <div
        style={{
          ...font,
          position: "absolute",
          top: 110,
          right: 50,
          display: "flex",
          gap: 22,
          padding: "10px 22px",
          background: "rgba(19,32,26,0.85)",
          borderRadius: 40,
          fontSize: 30,
          color: palette.paper,
        }}
      >
        {counters.map((c, i) => (
          <span key={i}>
            {c.icon} {c.value}
          </span>
        ))}
      </div>
    ) : null}
  </>
);

/* ------------------------------------------------------------------ */
/* 5. BADGE — pil kecil (mis. "📜 aturan 2/3") & angka bulat emas       */
/* ------------------------------------------------------------------ */

export const Badge: React.FC<{ text: string; y?: number; delay?: number }> = ({ text, y = 1440, delay = 0 }) => {
  const p = usePop(delay);
  return (
    <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ ...font, fontSize: 34, fontWeight: 800, color: palette.paper, background: "rgba(19,32,26,0.88)", padding: "8px 22px", borderRadius: 30, transform: `scale(${p})` }}>
        {text}
      </div>
    </div>
  );
};

export const NumberBadge: React.FC<{ n: number | string; x?: number; y?: number; delay?: number }> = ({ n, x = 900, y = 330, delay = 0 }) => {
  const p = usePop(delay, 8);
  return (
    <div
      style={{
        ...font,
        position: "absolute",
        left: x,
        top: y,
        width: 110,
        height: 110,
        borderRadius: 60,
        background: palette.gold,
        border: `6px solid ${palette.ink}`,
        color: palette.ink,
        fontSize: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translate(-50%,-50%) scale(${p}) rotate(${interpolate(p, [0, 1], [-30, 0])}deg)`,
      }}
    >
      {n}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 6. SUBTITLE — teks narasi kecil (opsional, bila tidak pakai CC)     */
/* ------------------------------------------------------------------ */

export const Subtitle: React.FC<{ text: string; y?: number }> = ({ text, y = 360 }) => (
  <div style={{ position: "absolute", top: y, left: 120, right: 160, display: "flex", justifyContent: "center" }}>
    <div style={{ fontFamily: montserrat, fontWeight: 700, fontSize: 34, color: palette.paper, background: "rgba(19,32,26,0.72)", padding: "6px 16px", borderRadius: 8, textAlign: "center" }}>
      {text}
    </div>
  </div>
);
