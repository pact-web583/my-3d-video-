import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { RoundedBox } from "../RoundedBox";
import {
  AMBER,
  CYAN,
  ICE_WHITE,
  OBSIDIAN,
  SURFACE,
  VIOLET,
} from "./palette";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

type Slab = {
  width: number;
  height: number;
  position: [number, number, number];
  rotation: [number, number, number];
};

const slabs: Slab[] = [
  {
    width: 0.28,
    height: 4.9,
    position: [-1.52, 0.08, -0.35],
    rotation: [0.04, 0.3, -0.045],
  },
  {
    width: 0.28,
    height: 4.6,
    position: [1.5, -0.08, -0.65],
    rotation: [-0.05, -0.32, 0.055],
  },
  {
    width: 2.65,
    height: 0.2,
    position: [0.08, 2.62, -0.85],
    rotation: [0.18, 0.02, -0.035],
  },
  {
    width: 2.4,
    height: 0.2,
    position: [-0.08, -2.58, -0.5],
    rotation: [-0.16, -0.03, 0.04],
  },
];

export const ObsidianDepthLayer = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 177], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const depth = interpolate(progress, [0, 1], [-0.35, 0.35]);
  const floatY = interpolate(progress, [0, 1], [-0.06, 0.06]);

  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 8], fov: 42, near: 0.1, far: 50 }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <directionalLight
        position={[-3, 4, 6]}
        intensity={1.6}
        color={ICE_WHITE}
      />
      <pointLight
        position={[3, 1, 3]}
        intensity={3.2}
        color={VIOLET}
      />
      <pointLight
        position={[-3, -2, 2]}
        intensity={1.4}
        color={AMBER}
      />
      <group>
        {slabs.map((slab, index) => (
          <RoundedBox
            key={index}
            width={slab.width}
            height={slab.height}
            radius={0.08}
            curveSegments={4}
            depth={0.16}
            position={[
              slab.position[0],
              slab.position[1] + floatY * (index % 2 === 0 ? 1 : -1),
              slab.position[2] + depth * (index % 2 === 0 ? 1 : -1),
            ]}
            rotation={slab.rotation}
          >
            <meshStandardMaterial
              color={SURFACE}
              roughness={0.25}
              metalness={0.45}
              transparent
              opacity={0.72}
            />
          </RoundedBox>
        ))}
      </group>
    </ThreeCanvas>
  );
};

const CameraDolly = () => {
  const frame = useCurrentFrame();
  const { camera } = useThree();
  const progress = interpolate(frame, [0, 197], [0, 1], {
    ...clamp,
    easing: ease,
  });
  camera.position.x = interpolate(progress, [0, 1], [-0.42, 0.42]);
  camera.position.z = interpolate(progress, [0, 1], [7.1, 6.65]);
  camera.lookAt(0, 0, 0);
  return null;
};

export const CadenceStage = () => {
  const frame = useCurrentFrame();
  const breathe = interpolate(frame, [0, 197], [0.9, 1.04], {
    ...clamp,
    easing: ease,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        top: 585,
        width: 824,
        height: 210,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <ThreeCanvas
        width={824}
        height={210}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [-0.42, 0.65, 7.1], fov: 40, near: 0.1, far: 50 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <CameraDolly />
        <directionalLight
          position={[-3, 4, 6]}
          intensity={1.5}
          color={ICE_WHITE}
        />
        <pointLight position={[3, 2, 3]} intensity={2.2} color={VIOLET} />
        <pointLight position={[-3, -1, 2]} intensity={1.1} color={CYAN} />
        <group rotation={[-0.18, -0.24, -0.025]} scale={[1, breathe, 1]}>
          {Array.from({ length: 18 }, (_, index) => {
            const generated = index % 2 === 1;
            const barHeight = 0.82 + (index % 3) * 0.18;
            return (
              <mesh
                key={index}
                position={[(index - 8.5) * 0.82, 0, generated ? -0.16 : 0.16]}
                rotation={[0, generated ? -0.08 : 0.08, 0]}
              >
                <boxGeometry args={[0.54, barHeight, 0.34]} />
                <meshStandardMaterial
                  color={OBSIDIAN}
                  emissive={generated ? VIOLET : CYAN}
                  emissiveIntensity={0.45}
                  roughness={0.3}
                  metalness={0.35}
                />
              </mesh>
            );
          })}
        </group>
      </ThreeCanvas>
    </div>
  );
};
