import { Audio, Video } from "@remotion/media";
import type { ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Captions } from "./editorial/Captions";
import { ProofCameraCard } from "./editorial/ProofCameraCard";
import { Tachometer } from "./editorial/Tachometer";
import { HEADLINE_FONT } from "./editorial/fonts";
import {
  BONE_CREAM,
  CRIMSON_DEEP,
  ICE_BLUE,
  RUST_RED,
  SLATE_DARK,
  STEEL_DEEP,
} from "./editorial/palette";
import {
  BEATS,
  EVENTS,
  PROOF_SIZES,
  VODKA_DURATION_IN_FRAMES,
  frameAt,
  word,
} from "./data/timeline";

const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const OPTIONAL_AUDIO = {
  music: null as string | null,
  whoosh: null as string | null,
  slam: null as string | null,
  click: null as string | null,
};

const clips = [
  { src: "broll_hook_1.mp4", from: 0, to: EVENTS.yet },
  { src: "broll_hook_2.mp4", from: EVENTS.yet, to: BEATS.middle1.start },
  {
    src: "broll_mid_1.mp4",
    from: BEATS.middle1.start,
    to: BEATS.middle2.start,
  },
  {
    src: "broll_mid_2.mp4",
    from: BEATS.middle2.start,
    to: BEATS.middle3.start,
  },
  {
    src: "broll_mid_3.mp4",
    from: BEATS.middle3.start,
    to: BEATS.payoff.start,
    playbackRate: 0.9,
  },
  {
    src: "broll_end_1.mp4",
    from: BEATS.payoff.start,
    to: VODKA_DURATION_IN_FRAMES,
  },
];

const focusAmount = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, from + 8, to - 8, to], [0, 1, 1, 0], {
    ...clamp,
    easing: ease,
  });

const BrollTrack = () => {
  const frame = useCurrentFrame();
  const proof1Start = frameAt(word("2400").startMs);
  const focus = Math.max(
    focusAmount(frame, proof1Start, BEATS.hook.end),
    focusAmount(frame, BEATS.middle1.start, BEATS.middle1.end),
    focusAmount(frame, BEATS.middle2.start, BEATS.middle2.end),
    focusAmount(frame, EVENTS.passwords, EVENTS.dont + 21),
  );
  const blur = interpolate(focus, [0, 1], [0, 4]);
  const brightness = interpolate(focus, [0, 1], [1, 0.74]);

  return (
    <AbsoluteFill
      style={{
        filter: `blur(${blur}px) brightness(${brightness})`,
        backgroundColor: SLATE_DARK,
      }}
    >
      {clips.map((clip) => (
        <Sequence
          key={clip.src}
          from={clip.from}
          durationInFrames={clip.to - clip.from}
          layout="none"
        >
          <AbsoluteFill>
            <Video
              src={staticFile(clip.src)}
              muted
              objectFit="cover"
              playbackRate={clip.playbackRate}
              style={{ width: "100%", height: "100%" }}
            />
          </AbsoluteFill>
        </Sequence>
      ))}
      {frame >= BEATS.middle3.start && frame < BEATS.payoff.start ? (
        <AbsoluteFill
          style={{
            boxShadow: "inset 0 0 150px 35px rgba(26, 38, 48, 0.48)",
          }}
        />
      ) : null}
      {frame >= BEATS.payoff.start ? (
        <AbsoluteFill
          style={{
            boxShadow:
              "inset 0 0 180px 45px rgba(128, 0, 0, 0.36), inset 0 -240px 220px rgba(26, 38, 48, 0.44)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

const Headline = ({
  children,
  from,
  to,
  top = 124,
  size = 78,
}: {
  children: ReactNode;
  from: number;
  to: number;
  top?: number;
  size?: number;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < from || frame >= to) return null;
  const entrance = spring({
    frame: frame - from,
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 54,
        right: 54,
        color: BONE_CREAM,
        fontFamily: HEADLINE_FONT,
        fontSize: size,
        lineHeight: 0.98,
        letterSpacing: "-0.02em",
        textAlign: "center",
        textShadow: "0 6px 20px rgba(26, 38, 48, 0.95)",
        transform: `translateY(${(1 - entrance) * 32}px) scale(${0.92 + entrance * 0.08})`,
      }}
    >
      {children}
    </div>
  );
};

const SlamBadge = ({
  at,
  to,
  text,
  top,
  paper = false,
}: {
  at: number;
  to: number;
  text: string;
  top: number;
  paper?: boolean;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at || frame >= to) return null;
  const impact = spring({
    frame: frame - at,
    fps,
    config: { damping: 12, stiffness: 230 },
  });
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: "50%",
        padding: "20px 34px",
        whiteSpace: "nowrap",
        backgroundColor: paper ? BONE_CREAM : STEEL_DEEP,
        color: paper ? CRIMSON_DEEP : BONE_CREAM,
        border: paper ? `7px solid ${CRIMSON_DEEP}` : `2px solid ${ICE_BLUE}`,
        fontFamily: HEADLINE_FONT,
        fontSize: paper ? 58 : 64,
        letterSpacing: "0.01em",
        boxShadow: "12px 16px 0 rgba(26, 38, 48, 0.42)",
        transform: `translateX(-50%) rotate(${paper ? -7 : -2}deg) scale(${1.45 - impact * 0.45})`,
      }}
    >
      {text}
    </div>
  );
};

const NotBySkuza = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < EVENTS.didnt || frame >= BEATS.middle2.end) return null;
  const impact = spring({
    frame: frame - EVENTS.didnt,
    fps,
    config: { damping: 13, stiffness: 240 },
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 900,
        left: 0,
        right: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        color: CRIMSON_DEEP,
        fontFamily: HEADLINE_FONT,
        fontSize: 66,
        textShadow: `0 3px 0 ${BONE_CREAM}`,
        transform: `scale(${1.35 - impact * 0.35}) rotate(-3deg)`,
      }}
    >
      <svg width="82" height="82" viewBox="0 0 82 82">
        <path
          d="M 12 12 L 70 70 M 70 12 L 12 70"
          stroke={CRIMSON_DEEP}
          strokeWidth="13"
          strokeLinecap="square"
        />
      </svg>
      <span>NOT BY SKUZA</span>
    </div>
  );
};

const ClosingWarning = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < EVENTS.dont) return null;
  const entrance = spring({
    frame: frame - EVENTS.dont,
    fps,
    config: { damping: 15, stiffness: 170 },
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 1080,
        left: 48,
        right: 48,
        textAlign: "center",
        fontFamily: HEADLINE_FONT,
        fontSize: 102,
        lineHeight: 0.98,
        letterSpacing: "-0.02em",
        textShadow: "0 7px 22px rgba(26, 38, 48, 0.96)",
        transform: `translateY(${(1 - entrance) * 54}px) scale(${0.84 + entrance * 0.16})`,
      }}
    >
      <div style={{ color: BONE_CREAM }}>FAKE FORKS.</div>
      <div style={{ color: RUST_RED }}>REAL MALWARE.</div>
    </div>
  );
};

const OptionalAudio = ({
  file,
  volume,
  at = 0,
  loop = false,
}: {
  file: string | null;
  volume: number;
  at?: number;
  loop?: boolean;
}) => {
  if (!file) return null;
  return (
    <Sequence
      from={at}
      durationInFrames={VODKA_DURATION_IN_FRAMES - at}
      layout="none"
    >
      <Audio src={staticFile(file)} volume={volume} loop={loop} />
    </Sequence>
  );
};

export const VodkaShort = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: SLATE_DARK }}>
      <BrollTrack />

      <Headline from={0} to={BEATS.middle1.start} size={82}>
        GTA 6 PC PORT
        <div style={{ color: ICE_BLUE, fontSize: 112 }}>WIPED</div>
      </Headline>
      <Headline
        from={BEATS.middle2.start}
        to={BEATS.middle2.end}
        size={76}
      >
        VODKA CONTINUED
      </Headline>
      <Headline from={EVENTS.worse} to={EVENTS.dont} size={88}>
        FAKE MIRRORS
      </Headline>

      <ProofCameraCard
        source="proof_1.png"
        sourceWidth={PROOF_SIZES.proof1.width}
        sourceHeight={PROOF_SIZES.proof1.height}
        from={frameAt(word("2400").startMs)}
        to={BEATS.hook.end}
        top={620}
        targetFrom={{ x: 47, y: 72, width: 28, height: 36 }}
        panStart={frameAt(word("2400").startMs)}
        panEnd={frameAt(word("2400").startMs) + 10}
        highlights={[
          {
            at: frameAt(word("2400").startMs) + 6,
            target: { x: 47, y: 72, width: 28, height: 36 },
            color: ICE_BLUE,
          },
        ]}
      />
      <ProofCameraCard
        source="proof_2.png"
        sourceWidth={PROOF_SIZES.proof2.width}
        sourceHeight={PROOF_SIZES.proof2.height}
        from={BEATS.middle1.start}
        to={BEATS.middle1.end}
        top={570}
        targetFrom={{ x: 52, y: 35, width: 38, height: 18 }}
        targetTo={{ x: 78, y: 74, width: 18, height: 26 }}
        panStart={EVENTS.dmca}
        panEnd={EVENTS.killed}
        highlights={[
          {
            at: EVENTS.dmca,
            target: { x: 52, y: 35, width: 38, height: 18 },
            color: ICE_BLUE,
          },
          {
            at: EVENTS.killed,
            target: { x: 78, y: 74, width: 18, height: 26 },
            color: RUST_RED,
          },
        ]}
      />
      <ProofCameraCard
        source="proof_3.png"
        sourceWidth={PROOF_SIZES.proof3.width}
        sourceHeight={PROOF_SIZES.proof3.height}
        from={BEATS.middle2.start}
        to={BEATS.middle2.end}
        top={600}
        imageWidth={940}
        cropRatio={0.44}
        targetFrom={{ x: 65, y: 20, width: 22, height: 20 }}
        panStart={BEATS.middle2.start}
        panEnd={BEATS.middle2.start + 10}
        pushFrame={EVENTS.heres}
        highlights={[
          {
            at: EVENTS.vodka,
            target: { x: 65, y: 20, width: 22, height: 20 },
            color: RUST_RED,
          },
        ]}
      />

      <Tachometer />

      <ProofCameraCard
        source="proof_4.png"
        sourceWidth={PROOF_SIZES.proof4.width}
        sourceHeight={PROOF_SIZES.proof4.height}
        from={EVENTS.passwords}
        to={EVENTS.dont + 21}
        top={620}
        targetFrom={{ x: 28, y: 82, width: 28, height: 28 }}
        panStart={EVENTS.passwords}
        panEnd={EVENTS.passwords + 10}
        highlights={[
          {
            at: EVENTS.passwords + 4,
            target: { x: 28, y: 82, width: 28, height: 28 },
            color: RUST_RED,
          },
        ]}
      />

      <SlamBadge
        at={EVENTS.back}
        to={BEATS.middle1.start}
        text="ALREADY BACK"
        top={1280}
      />
      <SlamBadge
        at={EVENTS.killed}
        to={BEATS.middle1.end}
        text="DMCA TERMINATED"
        top={940}
        paper
      />
      <NotBySkuza />
      <ClosingWarning />

      <Captions />

      <Audio src={staticFile("voiceover.mp3")} volume={1} />
      <OptionalAudio file={OPTIONAL_AUDIO.music} volume={0.14} loop />
      {[EVENTS.yet, EVENTS.heres, EVENTS.frameGen].map((at) => (
        <OptionalAudio
          key={`whoosh-${at}`}
          file={OPTIONAL_AUDIO.whoosh}
          volume={0.35}
          at={at}
        />
      ))}
      {[EVENTS.back, EVENTS.killed, EVENTS.worse].map((at) => (
        <OptionalAudio
          key={`slam-${at}`}
          file={OPTIONAL_AUDIO.slam}
          volume={0.35}
          at={at}
        />
      ))}
      <OptionalAudio
        file={OPTIONAL_AUDIO.click}
        volume={0.35}
        at={EVENTS.didnt}
      />
    </AbsoluteFill>
  );
};
