import React from "react";
import { Composition } from "remotion";
import { assets } from "./boxy/assets/registry";
import { BoxyCharacter } from "./boxy/characters/BoxyCharacter";
import { characters } from "./boxy/characters/registry";
import type { Expression, Action } from "./boxy/characters/types";
import { Episode, episodeFrames } from "./boxy/scene/Episode";
import { BoxyStage } from "./boxy/stage/BoxyStage";
import { VIDEO } from "./boxy/theme";
import { TitleCard } from "./boxy/ui/overlays";
import { episodes } from "./episodes";

/** Lineup semua karakter terdaftar — cek konsistensi saat menambah karakter. */
const CharacterSheet: React.FC = () => {
  const list = Object.values(characters);
  const exprs: Expression[] = ["happy", "surprised", "neutral", "wink", "smug", "worried"];
  const acts: Action[] = ["wave", "idle", "talk", "cheer", "present", "think"];
  return (
    <>
      <BoxyStage
        environment="meadow"
        shot={{
          from: { pos: [0, 3.4, 8 + list.length * 1.0], target: [0, 1.0, -0.7], fov: 40 },
          to: { pos: [0, 3.2, 7.4 + list.length * 1.0], target: [0, 1.0, -0.7], fov: 40 },
        }}
      >
        {list.map((c, i) => (
          <BoxyCharacter
            key={c.id}
            spec={c}
            position={[(i - (list.length - 1) / 2) * 1.25, 0, -(i % 2) * 1.4]}
            expression={exprs[i % exprs.length]}
            action={acts[i % acts.length]}
            talking={i % 2 === 0}
            seed={i * 7}
          />
        ))}
      </BoxyStage>
      <TitleCard kicker="Boxy cast" title="Character Sheet" />
    </>
  );
};

/** Galeri semua aset dalam grid — cek saat menambah aset. */
const AssetGallery: React.FC = () => {
  const list = Object.entries(assets).filter(([id]) => id !== "cloud");
  const cols = 3;
  return (
    <>
      <BoxyStage
        environment="none"
        shot={{
          from: { pos: [0, 17, 21], target: [0, 0, -4], fov: 42 },
          to: { pos: [0, 16, 20], target: [0, 0, -4], fov: 42 },
        }}
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color="#9ED37E" />
        </mesh>
        {list.map(([id, a], i) => {
          const Comp = a.component;
          const x = ((i % cols) - (cols - 1) / 2) * 3.4;
          const z = -Math.floor(i / cols) * 4.4 + 4;
          return <Comp key={id} position={[x, 0, z]} seed={i + 1} />;
        })}
      </BoxyStage>
      <TitleCard kicker="Boxy assets" title="Asset Gallery" />
    </>
  );
};

export const RemotionRoot: React.FC = () => (
  <>
    {episodes.map((ep) => (
      <Composition
        key={ep.id}
        id={ep.id}
        component={Episode}
        defaultProps={{ episode: ep }}
        durationInFrames={episodeFrames(ep, VIDEO.fps)}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    ))}
    <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={120} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
    <Composition id="AssetGallery" component={AssetGallery} durationInFrames={90} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
  </>
);
