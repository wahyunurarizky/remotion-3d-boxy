import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import type { ShotDef } from "./shots";

const easings = {
  linear: Easing.linear,
  inOut: Easing.inOut(Easing.cubic),
  out: Easing.out(Easing.cubic),
  in: Easing.in(Easing.cubic),
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const tmp = new THREE.Vector3();

/**
 * Menggerakkan kamera berdasarkan frame. Pasang di dalam <BoxyStage>.
 * Dihitung saat render (bukan useFrame) supaya deterministik di Remotion.
 */
export const CameraRig: React.FC<{ shot: ShotDef; durationInFrames?: number }> = ({ shot, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { durationInFrames: d, width, height } = useVideoConfig();
  const set = useThree((s) => s.set);
  // Kamera milik rig sendiri, dijadikan kamera default R3F.
  const camera = useMemo(() => new THREE.PerspectiveCamera(42, width / height, 0.1, 400), [width, height]);
  useLayoutEffect(() => {
    set({ camera });
  }, [camera, set]);
  const dur = durationInFrames ?? d;
  const raw = interpolate(frame, [0, Math.max(1, dur - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const t = easings[shot.ease ?? "inOut"](raw);
  const a = shot.from;
  const b = shot.to ?? shot.from;

  const shake = shot.shake ?? 0;
  const sx = shake ? Math.sin(frame * 0.9) * Math.sin(frame * 0.37) * shake : 0;
  const sy = shake ? Math.cos(frame * 0.7) * Math.sin(frame * 0.23) * shake : 0;

  const apply = () => {
  camera.position.set(
    lerp(a.pos[0], b.pos[0], t) + sx,
    lerp(a.pos[1], b.pos[1], t) + sy,
    lerp(a.pos[2], b.pos[2], t),
  );
  tmp.set(lerp(a.target[0], b.target[0], t), lerp(a.target[1], b.target[1], t), lerp(a.target[2], b.target[2], t));
  camera.lookAt(tmp);
  const fov = lerp(a.fov ?? 42, b.fov ?? a.fov ?? 42, t);
  if (camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  };
  apply();
  useLayoutEffect(apply);
  return null;
};
