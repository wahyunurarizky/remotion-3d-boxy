import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { getAsset } from "../assets/registry";
import { BoxyCharacter } from "../characters/BoxyCharacter";
import { getCharacter } from "../characters/registry";
import type { Vec3 } from "../primitives";
import { BoxyStage } from "../stage/BoxyStage";
import { Badge, Hud, KineticCaption, MapLabel, NumberBadge, Subtitle, TitleCard } from "../ui/overlays";
import type { EpisodeSpec, PropSpec, SceneSpec } from "./types";

const PropInstance: React.FC<{ p: PropSpec }> = ({ p }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const A = getAsset(p.asset).component;
  const start = (p.appearAt ?? 0) * fps;
  const pop = p.appearAt !== undefined ? spring({ frame: frame - start, fps, config: { damping: 10, stiffness: 160 } }) : 1;
  if (pop <= 0.001) return null;
  return <A position={p.position} rotation={p.rotation} scale={(p.scale ?? 1) * pop} seed={p.seed} {...(p.props ?? {})} />;
};

/** Render 1 SceneSpec (3D + overlay + audio). */
export const SceneFromSpec: React.FC<{ scene: SceneSpec; handle?: string; counters?: EpisodeSpec["counters"] }> = ({
  scene,
  handle,
  counters,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = Math.round(scene.seconds * fps);
  const progress = interpolate(frame, [0, dur - 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const focus: Vec3 = scene.focus ?? scene.cast?.[0]?.position ?? [0, 0, 0];

  return (
    <AbsoluteFill>
      <BoxyStage
        environment={scene.environment ?? "meadow"}
        envSeed={scene.envSeed}
        mood={scene.mood}
        shot={scene.shot ?? "hero"}
        focus={focus}
        durationInFrames={dur}
      >
        {scene.props?.map((p, i) => <PropInstance key={i} p={p} />)}
        {scene.cast?.map((c, i) => {
          const spec = getCharacter(c.id);
          const from = c.position ?? [0, 0, 0];
          const pos: Vec3 = c.walkTo
            ? [
                from[0] + (c.walkTo[0] - from[0]) * progress,
                from[1] + (c.walkTo[1] - from[1]) * progress,
                from[2] + (c.walkTo[2] - from[2]) * progress,
              ]
            : from;
          const facing =
            c.facing ?? (c.walkTo ? Math.atan2(c.walkTo[0] - from[0], c.walkTo[2] - from[2]) : 0);
          const held = c.holding ? React.createElement(getAsset(c.holding).component, { scale: 0.45, spin: false, rotation: [Math.PI / 2, 0, 0] }) : undefined;
          return (
            <BoxyCharacter
              key={i}
              spec={spec}
              position={pos}
              facing={facing}
              expression={c.expression}
              action={c.action ?? (c.walkTo ? "walk" : "idle")}
              talking={c.talking}
              gaze={c.gaze}
              seed={i * 13}
              heldItem={held}
            />
          );
        })}
      </BoxyStage>

      {/* overlay */}
      <Hud handle={handle} counters={counters} />
      {scene.title ? <TitleCard {...scene.title} /> : null}
      {scene.subtitle ? <Subtitle text={scene.subtitle} /> : null}
      {scene.labels?.map((l, i) => (
        <MapLabel key={i} {...l} delay={Math.round((l.at ?? 0.1 * i) * fps)} />
      ))}
      {scene.captions?.map((c, i) => {
        const from = Math.round((c.at ?? 0) * fps);
        const to = Math.round((c.until ?? scene.seconds) * fps);
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, to - from)} layout="none">
            <KineticCaption {...c} />
          </Sequence>
        );
      })}
      {scene.badge ? <Badge text={scene.badge} /> : null}
      {scene.numberBadge !== undefined ? <NumberBadge n={scene.numberBadge} /> : null}

      {/* audio */}
      {scene.voice ? <Audio src={staticFile(scene.voice)} /> : null}
      {scene.sfx?.map((s, i) => (
        <Sequence key={`sfx${i}`} from={Math.round((s.at ?? 0) * fps)} layout="none">
          <Audio src={staticFile(s.src)} volume={s.volume ?? 0.8} />
        </Sequence>
      ))}
      <FlashIn />
    </AbsoluteFill>
  );
};

/** Kilatan putih 3 frame di awal scene — menyamarkan hard cut. */
const FlashIn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = 1 - spring({ frame, fps, config: { damping: 30 }, durationInFrames: 5 });
  return o > 0.01 ? <AbsoluteFill style={{ background: "white", opacity: o * 0.35 }} /> : null;
};

export const episodeFrames = (ep: EpisodeSpec, fps: number) =>
  ep.scenes.reduce((s, sc) => s + Math.round(sc.seconds * fps), 0);

/** Render seluruh episode: scene berurutan (hard cut) + musik. */
export const Episode: React.FC<{ episode: EpisodeSpec }> = ({ episode }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Series>
        {episode.scenes.map((sc, i) => (
          <Series.Sequence key={i} durationInFrames={Math.round(sc.seconds * fps)} name={sc.name ?? `scene-${i + 1}`}>
            <SceneFromSpec scene={sc} handle={episode.handle} counters={episode.counters} />
          </Series.Sequence>
        ))}
      </Series>
      {episode.music ? <Audio src={staticFile(episode.music.src)} volume={episode.music.volume ?? 0.2} loop /> : null}
    </AbsoluteFill>
  );
};
