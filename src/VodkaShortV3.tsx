import type React from 'react';
import {Audio} from '@remotion/media';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {V3Captions} from './v3/V3Captions';
import {
  DmcaScene,
  ForkScene,
  HardwareScene,
  HookScene,
  SecurityScene,
} from './v3/V3Scenes';

export const VODKA_V3_DURATION_IN_FRAMES = 960;
export const V3_SCENE_CUTS = [0, 150, 360, 600, 810] as const;

const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

type SceneKind = 'hook' | 'dmca' | 'fork' | 'hardware' | 'security';

const sceneFilter = (kind: SceneKind, frame: number) => {
  if (kind === 'dmca') {
    const blur = interpolate(frame, [0, 12], [0, 12], {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      ...CLAMP,
    });
    const brightness = interpolate(frame, [0, 12], [0.72, 0.4], {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      ...CLAMP,
    });
    return `blur(${blur}px) brightness(${brightness}) saturate(1.05)`;
  }
  if (kind === 'fork') {
    return 'brightness(0.72) saturate(1.14)';
  }
  if (kind === 'hardware') {
    return 'brightness(0.44) saturate(1.08)';
  }
  if (kind === 'security') {
    return 'brightness(0.36) saturate(0.92)';
  }
  return 'brightness(0.64) saturate(1.12)';
};

const CameraRig: React.FC<{
  src: string;
  kind: SceneKind;
  durationInFrames: number;
  playbackRate?: number;
}> = ({src, kind, durationInFrames, playbackRate = 1}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const impact = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 200},
  });
  const impactScale = 1.02 + 0.12 * (1 - impact);
  const ambientDrift = interpolate(
    frame,
    [0, durationInFrames - 1],
    [1.02, 1.07],
    CLAMP,
  );
  const scale = impactScale + ambientDrift - 1.02;
  const shakeX = frame < 4 ? [10, -7, 4, -1][frame] : 0;
  const shakeY = frame < 4 ? [-6, 4, -2, 1][frame] : 0;

  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#07070B'}}>
      <OffthreadVideo
        src={staticFile(src)}
        muted
        playbackRate={playbackRate}
        style={{
          width: 1080,
          height: 1920,
          objectFit: 'cover',
          objectPosition: '50% 50%',
          transform: `translate3d(${shakeX}px,${shakeY}px,0) scale(${scale})`,
          transformOrigin: '50% 50%',
          filter: sceneFilter(kind, frame),
        }}
      />
    </AbsoluteFill>
  );
};

export const VodkaShortV3: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#07070B'}}>
      <Sequence from={0} durationInFrames={150} layout="none">
        <CameraRig
          src="broll_hook_1.mp4"
          kind="hook"
          durationInFrames={150}
        />
      </Sequence>
      <Sequence from={150} durationInFrames={210} layout="none">
        <CameraRig
          src="broll_mid_1.mp4"
          kind="dmca"
          durationInFrames={210}
        />
      </Sequence>
      <Sequence from={360} durationInFrames={240} layout="none">
        <CameraRig
          src="broll_mid_2.mp4"
          kind="fork"
          durationInFrames={240}
        />
      </Sequence>
      <Sequence from={600} durationInFrames={210} layout="none">
        <CameraRig
          src="broll_mid_3.mp4"
          kind="hardware"
          durationInFrames={210}
          playbackRate={6.05 / 7}
        />
      </Sequence>
      <Sequence from={810} durationInFrames={150} layout="none">
        <CameraRig
          src="broll_end_1.mp4"
          kind="security"
          durationInFrames={150}
        />
      </Sequence>

      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          boxShadow: 'inset 0 0 180px rgba(7,7,11,0.58)',
        }}
      />
      <AbsoluteFill
        style={{
          top: 'auto',
          height: 660,
          pointerEvents: 'none',
          background:
            'linear-gradient(0deg, rgba(7,7,11,0.98) 0%, rgba(7,7,11,0.72) 42%, rgba(7,7,11,0) 100%)',
        }}
      />

      <Sequence from={0} durationInFrames={150} layout="none">
        <HookScene />
      </Sequence>
      <Sequence from={150} durationInFrames={210} layout="none">
        <DmcaScene />
      </Sequence>
      <Sequence from={360} durationInFrames={240} layout="none">
        <ForkScene />
      </Sequence>
      <Sequence from={600} durationInFrames={210} layout="none">
        <HardwareScene />
      </Sequence>
      <Sequence from={810} durationInFrames={150} layout="none">
        <SecurityScene />
      </Sequence>

      <V3Captions />
      <Audio src={staticFile('voiceover.mp3')} volume={1} />
    </AbsoluteFill>
  );
};
