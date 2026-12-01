import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import * as THREE from "three";
import { CameraRig } from "../camera/CameraRig";
import { shots, ShotDef, ShotId } from "../camera/shots";
import type { Vec3 } from "../primitives";
import { environments, EnvironmentId, fogFor, Lighting, skyGradient } from "../world/environments";

const CAMERA_INIT = { fov: 42, position: [0, 2, 8] as [number, number, number], near: 0.1, far: 400 };

export type BoxyStageProps = {
  environment?: EnvironmentId | "none";
  envSeed?: number;
  mood?: "day" | "golden" | "night";
  /** Preset shot + titik fokus, atau ShotDef custom. */
  shot?: ShotId | ShotDef;
  focus?: Vec3;
  /** Kabut: [near, far]. Default cocok untuk shot darat; aerial otomatis lebih jauh. */
  fog?: [number, number] | false;
  durationInFrames?: number;
  children?: React.ReactNode;
};

/**
 * Panggung 3D standar: langit gradasi + kabut + cahaya + lingkungan + kamera.
 * Children = karakter & props tambahan untuk scene ini.
 */
export const BoxyStage: React.FC<BoxyStageProps> = ({
  environment = "meadow",
  envSeed = 1,
  mood = "day",
  shot = "hero",
  focus = [0, 0, 0],
  fog,
  durationInFrames,
  children,
}) => {
  const { width, height } = useVideoConfig();
  const shotDef: ShotDef = typeof shot === "string" ? shots[shot](focus) : shot;
  const isAerial = shotDef.from.pos[1] > 20;
  const fogRange: [number, number] | false =
    fog === undefined ? (isAerial ? [60, 160] : [22, 75]) : fog;
  const Env = environment === "none" ? null : environments[environment];

  return (
    <AbsoluteFill style={{ background: skyGradient(mood) }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows={{ type: THREE.PCFSoftShadowMap }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
        camera={CAMERA_INIT}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
      >
        {fogRange ? <fog attach="fog" args={[fogFor(mood), fogRange[0], fogRange[1]]} /> : null}
        <Lighting mood={mood} />
        <CameraRig shot={shotDef} durationInFrames={durationInFrames} />
        {Env ? <Env seed={envSeed} /> : null}
        {children}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
