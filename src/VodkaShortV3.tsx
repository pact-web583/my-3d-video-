import type React from 'react';
import {Audio} from '@remotion/media';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Loop,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {V3Captions} from './v3/V3Captions';
import {
  ClosingScene,
  DmcaScene,
  ForkScene,
  HardwareScene,
  HookScene,
  SecurityIntroScene,
  SkuzaScene,
} from './v3/V3Scenes';
import {
  T_BACK,
  T_CLOSER,
  T_CONTINUED,
  T_DMCA,
  T_FAKE_MIRRORS,
  T_FPS,
  T_SKUZA,
  VODKA_V3_DURATION_IN_FRAMES,
} from './v3/timing';

export {VODKA_V3_DURATION_IN_FRAMES} from './v3/timing';

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const EASE = Easing.bezier(0.16, 1, 0.3, 1);
type SceneKind = 'hook' | 'dmca' | 'fork' | 'skuza' | 'hardware' | 'security';

// Exact ffprobe durations measured from the staged source clips.
const SOURCE_SECONDS: Record<string, number> = {
  'broll_hook_1.mp4': 5.6,
  'broll_mid_1.mp4': 6,
  'broll_mid_2.mp4': 9.566667,
  'broll_mid_3.mp4': 7.066667,
  'broll_end_1.mp4': 5,
};

const BeatExit: React.FC<{durationInFrames: number; children: React.ReactNode}> = ({
  durationInFrames,
  children,
}) => {
  const frame = useCurrentFrame();
  const start = Math.max(0, durationInFrames - 5);
  const end = Math.max(1, durationInFrames - 1);
  const opacity = interpolate(frame, [start, end], [1, 0], CLAMP);
  const translateY = interpolate(frame, [start, end], [0, -16], CLAMP);
  return <AbsoluteFill style={{opacity, transform: `translateY(${translateY}px)`}}>{children}</AbsoluteFill>;
};

const CameraRig: React.FC<{
  src: string;
  kind: SceneKind;
  durationInFrames: number;
}> = ({src, kind, durationInFrames}) => {
  const frame = useCurrentFrame();
  const loopDuration = Math.max(1, Math.round(SOURCE_SECONDS[src] * 30));
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    easing: EASE,
    ...CLAMP,
  });
  const closerFrame = T_CLOSER - T_FAKE_MIRRORS;
  const securityBrightness = interpolate(frame, [closerFrame, closerFrame + 12], [0.3, 0.18], {
    easing: EASE,
    ...CLAMP,
  });
  const scale =
    kind === 'hook'
      ? interpolate(progress, [0, 1], [1.1, 1.24])
      : kind === 'fork'
        ? interpolate(progress, [0, 1], [1.22, 1.3])
        : kind === 'hardware'
          ? interpolate(progress, [0, 1], [1.08, 1.14])
          : kind === 'security'
            ? interpolate(progress, [0, 1], [1.06, 1.18])
            : 1.22;
  const filter =
    kind === 'dmca' || kind === 'skuza'
      ? 'blur(9px) brightness(0.30)'
      : kind === 'fork'
        ? 'brightness(0.38) contrast(1.08)'
        : kind === 'hardware'
          ? 'blur(4px) brightness(0.38) contrast(1.08)'
          : kind === 'security'
            ? `blur(7px) brightness(${securityBrightness})`
            : 'brightness(0.42) contrast(1.14)';

  return (
    <AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#0D1117'}}>
      <Loop durationInFrames={loopDuration} layout="none">
        <OffthreadVideo
          src={staticFile(src)}
          muted
          style={{
            width: 1080,
            height: 1920,
            objectFit: 'cover',
            objectPosition: '50% 50%',
            transform: `translateX(${kind === 'fork' ? 40 : 0}px) scale(${scale})`,
            transformOrigin: '50% 50%',
            filter,
          }}
        />
      </Loop>
      {kind === 'hook' ? (
        <AbsoluteFill style={{backgroundColor: 'rgba(13,17,23,0.20)', pointerEvents: 'none'}} />
      ) : null}
    </AbsoluteFill>
  );
};

const FilmGrain: React.FC = () => (
  <svg
    aria-hidden="true"
    style={{position: 'absolute', inset: 0, width: 1080, height: 1920, opacity: 0.035, pointerEvents: 'none'}}
  >
    <filter id="v3-film-grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={11} />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" fill="#F8FAFC" filter="url(#v3-film-grain)" />
  </svg>
);

export const VodkaShortV3: React.FC = () => {
  const scene = (from: number, to: number, children: React.ReactNode, key: string) => (
    <Sequence key={key} from={from} durationInFrames={to - from} layout="none">
      <BeatExit durationInFrames={to - from}>{children}</BeatExit>
    </Sequence>
  );

  return (
    <AbsoluteFill style={{backgroundColor: '#0D1117'}}>
      <AbsoluteFill style={{zIndex: 0, backgroundColor: '#0D1117'}} />
      <AbsoluteFill style={{zIndex: 1}}>
        {scene(0, T_DMCA, <CameraRig src="broll_hook_1.mp4" kind="hook" durationInFrames={T_DMCA} />, 'hook-video')}
        {scene(T_DMCA, T_CONTINUED, <CameraRig src="broll_mid_1.mp4" kind="dmca" durationInFrames={T_CONTINUED - T_DMCA} />, 'dmca-video')}
        {scene(T_CONTINUED, T_SKUZA, <CameraRig src="broll_mid_2.mp4" kind="fork" durationInFrames={T_SKUZA - T_CONTINUED} />, 'fork-video')}
        {scene(T_SKUZA, T_FPS, <CameraRig src="broll_mid_2.mp4" kind="skuza" durationInFrames={T_FPS - T_SKUZA} />, 'skuza-video')}
        {scene(T_FPS, T_FAKE_MIRRORS, <CameraRig src="broll_mid_3.mp4" kind="hardware" durationInFrames={T_FAKE_MIRRORS - T_FPS} />, 'hardware-video')}
        {scene(T_FAKE_MIRRORS, VODKA_V3_DURATION_IN_FRAMES, <CameraRig src="broll_end_1.mp4" kind="security" durationInFrames={VODKA_V3_DURATION_IN_FRAMES - T_FAKE_MIRRORS} />, 'security-video')}
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          zIndex: 2,
          pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, rgba(13,17,23,0) 42%, rgba(13,17,23,0.64) 100%)',
        }}
      />
      <AbsoluteFill
        style={{
          zIndex: 2,
          top: 'auto',
          height: 560,
          pointerEvents: 'none',
          background: 'linear-gradient(0deg, rgba(13,17,23,0.96) 0%, rgba(13,17,23,0.68) 46%, rgba(13,17,23,0) 100%)',
        }}
      />

      <AbsoluteFill style={{zIndex: 3}}>
        {scene(0, T_BACK, <HookScene variant="counter" />, 'hook-counter')}
        {scene(T_BACK, T_DMCA, <HookScene variant="back" />, 'hook-back')}
        {scene(T_DMCA, T_CONTINUED, <DmcaScene />, 'dmca-scene')}
        {scene(T_CONTINUED, T_SKUZA, <ForkScene />, 'fork-scene')}
        {scene(T_SKUZA, T_FPS, <SkuzaScene />, 'skuza-scene')}
        {scene(T_FPS, T_FAKE_MIRRORS, <HardwareScene />, 'hardware-scene')}
        {scene(T_FAKE_MIRRORS, T_CLOSER, <SecurityIntroScene />, 'security-intro')}
        {scene(T_CLOSER, VODKA_V3_DURATION_IN_FRAMES, <ClosingScene />, 'closing-scene')}
      </AbsoluteFill>

      <AbsoluteFill style={{zIndex: 4, pointerEvents: 'none'}}>
        <V3Captions />
      </AbsoluteFill>
      <AbsoluteFill style={{zIndex: 5, pointerEvents: 'none'}}>
        <FilmGrain />
      </AbsoluteFill>
      <Audio src={staticFile('voiceover.mp3')} volume={1} />
    </AbsoluteFill>
  );
};
