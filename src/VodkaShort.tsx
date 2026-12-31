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
import {
  EvidenceDocument,
  EvidenceWorld,
} from "./editorial/EditorialProofCard";
import { FrameGeneration } from "./editorial/FrameGeneration";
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
  push = false,
  enterFrom = 0,
  exitTo = 0,
}: {
  src: string;
  duration: number;
  playbackRate?: number;
  push?: boolean;
  enterFrom?: number;
  exitTo?: number;
}) => {
  const frame = useCurrentFrame();
  const entry = interpolate(frame, [0, 6], [enterFrom, 0], {
    ...clamp,
    easing: ease,
  });
  const exit = interpolate(
    frame,
    [Math.max(0, duration - 6), Math.max(1, duration)],
    [0, exitTo],
    { ...clamp, easing: ease },
  );
  const scale = push
    ? interpolate(frame, [0, Math.min(153, duration)], [1, 1.04], {
        ...clamp,
        easing: ease,
      })
    : interpolate(frame, [0, 12], [1.04, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${entry + exit}px) scale(${scale})`,
      }}
    >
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

const rack = (frame: number, from: number, to: number, blur = 6) =>
  interpolate(frame, [from, from + 8, to - 8, to], [0, blur, blur, 0], {
    ...clamp,
    easing: ease,
  });

const BrollTrack = () => {
  const frame = useCurrentFrame();
  const proof1Start = frameAt(word("2400").startMs);
  const securityStart = frameAt(word("fake").startMs);
  const proofBlur = Math.max(
    rack(frame, proof1Start, EVENTS.yet, 3),
    rack(frame, ranges.middle1.from, ranges.middle1.to),
    rack(frame, EVENTS.heres, ranges.middle2.to),
    rack(frame, securityStart, EVENTS.dont - 6),
  );
  const tachBlur = rack(frame, ranges.middle3.from, ranges.middle3.to, 3);
  const closing = interpolate(
    frame,
    [EVENTS.dont, EVENTS.dont + 10],
    [0, 1],
    { ...clamp, easing: ease },
  );
  const darkening = Math.max(proofBlur / 6, tachBlur / 3);
  const brightness = Math.min(1 - darkening * 0.42, 1 - closing * 0.28);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SLATE_DARK,
        filter: `blur(${Math.max(proofBlur, tachBlur)}px) brightness(${brightness})`,
      }}
    >
      <Sequence
        from={0}
        durationInFrames={ranges.hook.to}
        layout="none"
      >
        <Sequence
          from={0}
          durationInFrames={EVENTS.yet + 6}
          layout="none"
        >
          <BrollVideo
            src="broll_hook_1.mp4"
            duration={EVENTS.yet + 6}
            exitTo={-170}
          />
        </Sequence>
        <Sequence
          from={EVENTS.yet}
          durationInFrames={ranges.hook.to - EVENTS.yet}
          layout="none"
        >
          <BrollVideo
            src="broll_hook_2.mp4"
            duration={ranges.hook.to - EVENTS.yet}
            enterFrom={170}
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
          push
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

const Hook = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const proofStart = frameAt(word("2400").startMs);
  const nuked = frameAt(word("nuked").startMs);
  const entry = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 190 },
  });
  const shake =
    frame >= nuked ? Math.max(0, 1 - (frame - nuked) / 10) : 0;
  const proofEntry = spring({
    frame: Math.max(0, frame - proofStart),
    fps,
    config: { damping: 16, stiffness: 190 },
  });
  const proofExit = interpolate(
    frame,
    [EVENTS.yet - 8, EVENTS.yet],
    [0, 1],
    { ...clamp, easing: ease },
  );

  if (frame < EVENTS.yet) {
    return (
      <>
        <div
          style={{
            position: "absolute",
            top: 120,
            left: 50,
            right: 50,
            textAlign: "center",
            color: BONE_CREAM,
            fontFamily: HEADLINE_FONT,
            fontSize: 76,
            textShadow: "0 6px 20px rgba(26, 38, 48, 0.95)",
          }}
        >
          GTA 6 PC PORT
        </div>
        <div
          style={{
            position: "absolute",
            top: 270,
            left: 30,
            right: 30,
            textAlign: "center",
            color: ICE_BLUE,
            fontFamily: HEADLINE_FONT,
            fontSize: 238,
            lineHeight: 0.95,
            textShadow: "0 9px 26px rgba(26, 38, 48, 0.96)",
            transform: `translateX(${Math.sin(frame * 2.6) * shake * 9}px) scale(${0.72 + entry * 0.28})`,
          }}
        >
          2,441
        </div>
        <div
          style={{
            position: "absolute",
            top: 570,
            left: "50%",
            padding: "8px 26px 16px",
            color: BONE_CREAM,
            backgroundColor: RUST_RED,
            fontFamily: HEADLINE_FONT,
            fontSize: 86,
            whiteSpace: "nowrap",
            transform: `translateX(-50%) skewX(-4deg) scaleX(${entry})`,
          }}
        >
          REPOS WIPED
        </div>
        {frame >= proofStart ? (
          <div
            style={{
              position: "absolute",
              top: 810,
              left: 70,
              transform: `perspective(1200px) translateX(${-proofExit * 190}px) translateY(${(1 - proofEntry) * 70}px) rotateX(${6 - proofEntry * 4.5}deg)`,
              opacity: proofEntry * (1 - proofExit),
            }}
          >
            <EvidenceDocument
              kind="hook"
              width={940}
              highlightAt={proofStart}
            />
          </div>
        ) : null}
      </>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 250,
        left: 50,
        right: 50,
        textAlign: "center",
        fontFamily: HEADLINE_FONT,
        color: BONE_CREAM,
        textShadow: "0 8px 24px rgba(26, 38, 48, 0.95)",
      }}
    >
      <div style={{ fontSize: 180, lineHeight: 1 }}>PC PORT</div>
      {frame >= EVENTS.back ? (
        <div
          style={{
            display: "inline-block",
            marginTop: 80,
            padding: "24px 30px",
            backgroundColor: STEEL_DEEP,
            border: `5px solid ${ICE_BLUE}`,
            color: BONE_CREAM,
            fontSize: 78,
            transform: `scale(${spring({ frame: frame - EVENTS.back, fps, config: { damping: 13, stiffness: 220 } })})`,
          }}
        >
          ALREADY BACK
        </div>
      ) : (
        <div
          style={{
            width: 360,
            height: 10,
            margin: "70px auto 0",
            backgroundColor: ICE_BLUE,
            transform: `scaleX(${(frame - EVENTS.yet) / Math.max(1, EVENTS.back - EVENTS.yet)})`,
          }}
        />
      )}
    </div>
  );
};

const Beat3Title = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entry = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 180 },
  });
  const exit = interpolate(frame, [127, 134], [0, 1], {
    ...clamp,
    easing: ease,
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 140,
        left: 40,
        right: 40,
        textAlign: "center",
        opacity: entry * (1 - exit),
        transform: `translateY(${(1 - entry) * 34 - exit * 24}px)`,
      }}
    >
      <div
        style={{
          fontFamily: HEADLINE_FONT,
          fontSize: 82,
          textShadow: "0 6px 20px rgba(26, 38, 48, 0.95)",
        }}
      >
        <span style={{ color: ICE_BLUE }}>VODKA </span>
        <span style={{ color: BONE_CREAM }}>CONTINUED</span>
      </div>
      <div
        style={{
          display: "inline-block",
          marginTop: 22,
          padding: "10px 18px",
          backgroundColor: STEEL_DEEP,
          color: BONE_CREAM,
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 28,
          letterSpacing: "0.08em",
        }}
      >
        UNOFFICIAL FORK
      </div>
    </div>
  );
};

const QuoteScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < EVENTS.heres || frame >= ranges.middle2.to) return null;
  const entry = spring({
    frame: frame - EVENTS.heres,
    fps,
    config: { damping: 17, stiffness: 190 },
  });
  const exit = interpolate(
    frame,
    [ranges.middle2.to - 8, ranges.middle2.to],
    [0, 1],
    { ...clamp, easing: ease },
  );
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 340,
          left: 70,
          opacity: entry * (1 - exit),
          transform: `perspective(1200px) translateX(${(1 - entry) * 160 - exit * 100}px) rotateY(${-4 + entry * 4}deg) rotateX(${5 - entry * 3.5}deg)`,
        }}
      >
        <EvidenceDocument
          kind="quote"
          width={940}
          highlightAt={EVENTS.heres + 10}
        />
      </div>
      {frame >= EVENTS.didnt ? (
        <div
          style={{
            position: "absolute",
            top: 1250,
            left: 100,
            right: 100,
            textAlign: "center",
            fontFamily: BODY_FONT,
            fontWeight: 800,
            color: BONE_CREAM,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              fontSize: 32,
            }}
          >
            <span>NEW FORK</span>
            <span style={{ color: ICE_BLUE, fontSize: 58 }}>×</span>
            <span>SKUZA</span>
          </div>
          <div
            style={{
              display: "inline-block",
              marginTop: 16,
              padding: "12px 20px",
              backgroundColor: CRIMSON_DEEP,
              fontSize: 31,
              letterSpacing: "0.045em",
            }}
          >
            NO DEVELOPER CONNECTION
          </div>
        </div>
      ) : null}
    </>
  );
};

const SecurityScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = frameAt(word("fake").startMs) - ranges.payoff.from;
  const end = EVENTS.dont - 6 - ranges.payoff.from;
  const entry = spring({
    frame: Math.max(0, frame - start),
    fps,
    config: { damping: 16, stiffness: 200 },
  });
  const exit = interpolate(frame, [end - 9, end - 1], [0, 1], {
    ...clamp,
    easing: ease,
  });
  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 50,
          right: 50,
          textAlign: "center",
          fontFamily: HEADLINE_FONT,
          fontSize: 76,
          color: BONE_CREAM,
          textShadow: "0 6px 20px rgba(26, 38, 48, 0.95)",
          opacity: 1 - exit,
        }}
      >
        FAKE <span style={{ color: ICE_BLUE }}>MIRRORS</span>
      </div>
      {frame >= start ? (
        <div
          style={{
            position: "absolute",
            top: 400,
            left: 70,
            opacity: entry * (1 - exit),
            transform: `perspective(1200px) translateY(${(1 - entry) * 90 - exit * 60}px) rotateX(${7 - entry * 5.5}deg) scale(${0.9 + entry * 0.1 - exit * 0.08})`,
          }}
        >
          <EvidenceDocument
            kind="security"
            width={940}
            highlightAt={EVENTS.passwords - ranges.payoff.from}
          />
        </div>
      ) : null}
    </>
  );
};

const ClosingWarning = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entry = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 170 },
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "rgba(26, 38, 48, 0.34)" }}>
      <div
        style={{
          position: "absolute",
          top: 650,
          left: 44,
          right: 44,
          textAlign: "center",
          fontFamily: HEADLINE_FONT,
          fontSize: 108,
          lineHeight: 1,
          textShadow: "0 7px 22px rgba(26, 38, 48, 0.96)",
          transform: `translateY(${(1 - entry) * 60}px) scale(${1.16 - entry * 0.16})`,
        }}
      >
        <div style={{ color: BONE_CREAM }}>FAKE FORKS.</div>
        <div
          style={{
            display: "inline-block",
            color: BONE_CREAM,
            backgroundColor: CRIMSON_DEEP,
            padding: "5px 20px 13px",
            marginTop: 20,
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
            marginTop: 40,
          }}
        >
          DON&apos;T BURN YOUR PC
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const VodkaShort = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: SLATE_DARK }}>
      <BrollTrack />
      <Sequence from={0} durationInFrames={167} layout="none">
        <Hook />
      </Sequence>
      <EvidenceWorld from={ranges.middle1.from} to={ranges.middle1.to} />
      <Sequence from={345} durationInFrames={135} layout="none">
        <Beat3Title />
      </Sequence>
      <QuoteScene />
      <FrameGeneration />
      <Sequence
        from={ranges.payoff.from}
        durationInFrames={EVENTS.dont - 6 - ranges.payoff.from}
        layout="none"
      >
        <SecurityScene />
      </Sequence>
      <Sequence
        from={EVENTS.dont}
        durationInFrames={VODKA_DURATION_IN_FRAMES - EVENTS.dont}
        layout="none"
      >
        <ClosingWarning />
      </Sequence>
      <Captions />
      <Audio src={staticFile("voiceover.mp3")} volume={1} />
    </AbsoluteFill>
  );
};
