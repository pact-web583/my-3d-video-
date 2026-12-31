import { Audio, Video } from "@remotion/media";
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
import { EditorialProofCard } from "./editorial/EditorialProofCard";
import { Tachometer } from "./editorial/Tachometer";
import { BODY_FONT, HEADLINE_FONT } from "./editorial/fonts";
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
  VODKA_DURATION_IN_FRAMES,
  frameAt,
  word,
} from "./data/timeline";

const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
const ranges = {
  hook: { from: 0, to: BEATS.middle1.start },
  middle1: { from: BEATS.middle1.start, to: BEATS.middle2.start },
  middle2: { from: BEATS.middle2.start, to: BEATS.middle3.start },
  middle3: { from: BEATS.middle3.start, to: BEATS.payoff.start },
  payoff: { from: BEATS.payoff.start, to: VODKA_DURATION_IN_FRAMES },
};

const BrollVideo = ({
  src,
  duration,
  playbackRate,
}: {
  src: string;
  duration: number;
  playbackRate?: number;
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, Math.max(1, duration - 1)], [1, 1.06], {
    ...clamp,
    easing: ease,
  });
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})` }}>
      <Video
        src={staticFile(src)}
        muted
        objectFit="cover"
        playbackRate={playbackRate}
        style={{ width: "100%", height: "100%", objectPosition: "50% 50%" }}
      />
    </AbsoluteFill>
  );
};

const rack = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, from + 8, to - 8, to], [0, 1, 1, 0], {
    ...clamp,
    easing: ease,
  });

const BrollTrack = () => {
  const frame = useCurrentFrame();
  const proof1Start = frameAt(word("2400").startMs);
  const proofFocus = Math.max(
    rack(frame, proof1Start, EVENTS.yet),
    rack(frame, ranges.middle1.from, ranges.middle1.to),
    rack(frame, EVENTS.heres, ranges.middle2.to),
    rack(frame, EVENTS.passwords, EVENTS.dont + 8),
  );
  const tachFocus = rack(frame, ranges.middle3.from, ranges.middle3.to);
  const blur = Math.max(proofFocus * 6, tachFocus * 3);
  const brightness = Math.min(
    1 - proofFocus * 0.45,
    1 - tachFocus * 0.35,
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SLATE_DARK,
        filter: `blur(${blur}px) brightness(${brightness})`,
      }}
    >
      <Sequence
        from={ranges.hook.from}
        durationInFrames={ranges.hook.to - ranges.hook.from}
        layout="none"
      >
        <Sequence from={0} durationInFrames={EVENTS.yet} layout="none">
          <BrollVideo src="broll_hook_1.mp4" duration={EVENTS.yet} />
        </Sequence>
        <Sequence
          from={EVENTS.yet}
          durationInFrames={ranges.hook.to - EVENTS.yet}
          layout="none"
        >
          <BrollVideo
            src="broll_hook_2.mp4"
            duration={ranges.hook.to - EVENTS.yet}
          />
        </Sequence>
      </Sequence>
      <Sequence
        from={ranges.middle1.from}
        durationInFrames={ranges.middle1.to - ranges.middle1.from}
        layout="none"
      >
        <BrollVideo
          src="broll_mid_1.mp4"
          duration={ranges.middle1.to - ranges.middle1.from}
        />
      </Sequence>
      <Sequence
        from={ranges.middle2.from}
        durationInFrames={ranges.middle2.to - ranges.middle2.from}
        layout="none"
      >
        <BrollVideo
          src="broll_mid_2.mp4"
          duration={ranges.middle2.to - ranges.middle2.from}
        />
      </Sequence>
      <Sequence
        from={ranges.middle3.from}
        durationInFrames={ranges.middle3.to - ranges.middle3.from}
        layout="none"
      >
        <BrollVideo
          src="broll_mid_3.mp4"
          duration={ranges.middle3.to - ranges.middle3.from}
          playbackRate={0.95}
        />
      </Sequence>
      <Sequence
        from={ranges.payoff.from}
        durationInFrames={ranges.payoff.to - ranges.payoff.from}
        layout="none"
      >
        <BrollVideo
          src="broll_end_1.mp4"
          duration={ranges.payoff.to - ranges.payoff.from}
        />
      </Sequence>
      {frame >= ranges.middle3.from && frame < ranges.middle3.to ? (
        <AbsoluteFill
          style={{ boxShadow: "inset 0 0 160px 36px rgba(26, 38, 48, 0.48)" }}
        />
      ) : null}
      {frame >= ranges.payoff.from ? (
        <AbsoluteFill
          style={{
            boxShadow:
              "inset 0 0 180px 42px rgba(128, 0, 0, 0.32), inset 0 -240px 220px rgba(26, 38, 48, 0.40)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

const HookHeadline = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame >= EVENTS.back) return null;
  const entry = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180 },
  });
  const slash = interpolate(frame, [0, 8], [0, 1], {
    ...clamp,
    easing: ease,
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 112,
        left: 48,
        right: 48,
        textAlign: "center",
        fontFamily: HEADLINE_FONT,
        color: BONE_CREAM,
        textShadow: "0 6px 20px rgba(26, 38, 48, 0.95)",
        transform: `translateY(${(1 - entry) * 32}px) scale(${0.92 + entry * 0.08})`,
      }}
    >
      <div style={{ fontSize: 84, lineHeight: 1 }}>GTA 6 PC PORT</div>
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          marginTop: 16,
          padding: "0 24px 10px",
          fontSize: 122,
          lineHeight: 1,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: RUST_RED,
            transform: `scaleX(${slash}) skewX(-5deg)`,
            transformOrigin: "0% 50%",
          }}
        />
        <span style={{ position: "relative" }}>WIPED</span>
      </div>
    </div>
  );
};

const ImpactBadge = ({
  at,
  to,
  text,
  top,
  kind,
}: {
  at: number;
  to: number;
  text: string;
  top: number;
  kind: "steel" | "paper" | "crimson";
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < at || frame >= to) return null;
  const impact = spring({
    frame: frame - at,
    fps,
    config: { damping: 12, stiffness: 230 },
  });
  const colors =
    kind === "steel"
      ? { background: STEEL_DEEP, border: ICE_BLUE, text: BONE_CREAM }
      : kind === "paper"
        ? { background: BONE_CREAM, border: CRIMSON_DEEP, text: CRIMSON_DEEP }
        : { background: CRIMSON_DEEP, border: BONE_CREAM, text: BONE_CREAM };
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: "50%",
        padding: "20px 32px",
        whiteSpace: "nowrap",
        backgroundColor: colors.background,
        color: colors.text,
        border: `6px solid ${colors.border}`,
        fontFamily: HEADLINE_FONT,
        fontSize: 60,
        boxShadow: "12px 16px 0 rgba(26, 38, 48, 0.40)",
        transform: `translateX(-50%) rotate(${kind === "paper" ? -7 : -3}deg) scale(${1.4 - impact * 0.4})`,
      }}
    >
      {text}
    </div>
  );
};

const ForkIntro = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < ranges.middle2.from || frame >= EVENTS.heres) return null;
  const entry = spring({
    frame: frame - ranges.middle2.from,
    fps,
    config: { damping: 17, stiffness: 180 },
  });
  const branchAt = frameAt(word("fork").startMs);
  const branch = interpolate(frame, [branchAt, branchAt + 12], [0, 1], {
    ...clamp,
    easing: ease,
  });
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 132,
          left: 42,
          right: 42,
          textAlign: "center",
          fontFamily: HEADLINE_FONT,
          fontSize: 82,
          lineHeight: 1,
          textShadow: "0 6px 20px rgba(26, 38, 48, 0.95)",
          transform: `translateY(${(1 - entry) * 30}px)`,
        }}
      >
        <span style={{ color: ICE_BLUE }}>VODKA </span>
        <span style={{ color: BONE_CREAM }}>CONTINUED</span>
      </div>
      <svg
        viewBox="0 0 560 250"
        width="560"
        height="250"
        style={{ position: "absolute", top: 370, left: 260 }}
      >
        <path
          d="M 80 42 L 80 198 M 80 96 C 80 96 170 96 238 48 M 80 148 C 80 148 188 148 278 198"
          pathLength={1}
          fill="none"
          stroke={ICE_BLUE}
          strokeWidth="10"
          strokeLinecap="square"
          strokeDasharray={1}
          strokeDashoffset={1 - branch}
        />
        <rect x="64" y="26" width="32" height="32" fill={BONE_CREAM} />
        <rect x="222" y="32" width="32" height="32" fill={BONE_CREAM} />
        <rect x="262" y="182" width="32" height="32" fill={BONE_CREAM} />
        <rect x="322" y="72" width="220" height="70" fill={STEEL_DEEP} />
        <text
          x="432"
          y="119"
          textAnchor="middle"
          fill={BONE_CREAM}
          fontFamily={HEADLINE_FONT}
          fontSize="42"
        >
          NEW FORK
        </text>
      </svg>
    </>
  );
};

const ClosingWarning = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < EVENTS.dont) return null;
  const entry = spring({
    frame: frame - EVENTS.dont,
    fps,
    config: { damping: 15, stiffness: 170 },
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "rgba(26, 38, 48, 0.20)" }}>
      <div
        style={{
          position: "absolute",
          top: 790,
          left: 46,
          right: 46,
          textAlign: "center",
          fontFamily: HEADLINE_FONT,
          fontSize: 106,
          lineHeight: 1,
          textShadow: "0 7px 22px rgba(26, 38, 48, 0.96)",
          transform: `translateY(${(1 - entry) * 52}px) scale(${0.86 + entry * 0.14})`,
        }}
      >
        <div style={{ color: BONE_CREAM }}>FAKE FORKS.</div>
        <div
          style={{
            display: "inline-block",
            color: BONE_CREAM,
            backgroundColor: CRIMSON_DEEP,
            padding: "4px 20px 12px",
            marginTop: 18,
            transform: "rotate(-2deg)",
          }}
        >
          REAL MALWARE.
        </div>
        <div
          style={{
            color: ICE_BLUE,
            fontFamily: BODY_FONT,
            fontWeight: 800,
            fontSize: 34,
            letterSpacing: "0.09em",
            marginTop: 36,
          }}
        >
          DON&apos;T BURN YOUR PC
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const VodkaShort = () => {
  const proof1Start = frameAt(word("2400").startMs);
  return (
    <AbsoluteFill style={{ backgroundColor: SLATE_DARK }}>
      <BrollTrack />
      <HookHeadline />
      <ForkIntro />

      <EditorialProofCard
        from={proof1Start}
        to={EVENTS.yet}
        top={560}
        receipt={{
          badge: "GITHUB DMCA LOG • DEC 22",
          title: "Take-Two DMCA Takes Down GTA 6 PC Port Vodka",
          highlight: "2,441 GITHUB REPOS",
          highlightAt: proof1Start + 10,
        }}
      />
      <EditorialProofCard
        from={ranges.middle1.from}
        to={ranges.middle1.to}
        top={430}
        receipt={{
          badge: "PUBLIC DMCA REPOSITORY • DEC 22",
          title: "GitHub disabled the entire network of 2,441 repositories",
          highlight: "2,441 REPOSITORIES",
          highlightAt: EVENTS.dmca,
        }}
        alternateAt={EVENTS.skuza}
        alternate={{
          badge: "PUBLIC DMCA REPOSITORY • DEC 22",
          title: "VERSION 0.9.2",
          body: "Skuza's final public project state.",
          highlight: "FINAL BUILD",
          highlightAt: EVENTS.skuza + 8,
        }}
      />
      <EditorialProofCard
        from={EVENTS.heres}
        to={ranges.middle2.to}
        top={450}
        receipt={{
          badge: "@SKUZA ON X • DEC 24",
          title: "VODKA has been discontinued.",
          body: "I will no longer be developing, maintaining or distributing the project.",
          highlight: "DISCONTINUED",
          highlightAt: EVENTS.heres + 10,
        }}
      />
      <EditorialProofCard
        from={EVENTS.passwords}
        to={EVENTS.dont + 8}
        top={500}
        receipt={{
          badge: "SECURITY WARNING • FAKE MIRRORS",
          title: "VODKA GTA 6 PC Port Is Back Under a New Name — Fake Version",
          highlight: "STEALS PASSWORDS",
          highlightAt: EVENTS.passwords + 10,
        }}
      />

      <Tachometer />
      <ImpactBadge
        at={EVENTS.back}
        to={ranges.middle1.from}
        text="ALREADY BACK"
        top={1260}
        kind="steel"
      />
      <ImpactBadge
        at={EVENTS.killed}
        to={ranges.middle1.to}
        text="DMCA TERMINATED"
        top={1100}
        kind="paper"
      />
      <ImpactBadge
        at={EVENTS.didnt}
        to={ranges.middle2.to}
        text="NOT BY SKUZA"
        top={1180}
        kind="crimson"
      />
      <ClosingWarning />
      <Captions />
      <Audio src={staticFile("voiceover.mp3")} volume={1} />
    </AbsoluteFill>
  );
};
