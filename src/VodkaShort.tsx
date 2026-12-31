import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Captions } from "./editorial/Captions";
import { BODY_FONT, HEADLINE_FONT } from "./editorial/fonts";
import { FrameGeneration } from "./editorial/FrameGeneration";
import { AMBER, ICE_WHITE, OBSIDIAN, VIOLET } from "./editorial/palette";
import { CadenceStage, ObsidianDepthLayer } from "./editorial/ThreeAccents";
import {
  DmcaTerminalCard,
  SecurityAlertModal,
  XPostCard,
} from "./editorial/V3Cards";
import {
  BEATS,
  EVENTS,
  VODKA_DURATION_IN_FRAMES,
} from "./data/timeline";

const ranges = {
  middle1: {
    from: BEATS.middle1.start,
    duration: BEATS.middle2.start - BEATS.middle1.start,
  },
  middle2: {
    from: BEATS.middle2.start,
    duration: BEATS.middle3.start - BEATS.middle2.start,
  },
  middle3: {
    from: BEATS.middle3.start,
    duration: BEATS.payoff.start - BEATS.middle3.start,
  },
  payoff: {
    from: BEATS.payoff.start,
    duration: VODKA_DURATION_IN_FRAMES - BEATS.payoff.start,
  },
};

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const BrollVideo = ({
  file,
  push = false,
  fixedScale = false,
  maxScale = 1.03,
  playbackRate,
}: {
  file: string;
  push?: boolean;
  fixedScale?: boolean;
  maxScale?: number;
  playbackRate?: number;
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = fixedScale
    ? 1
    : push
      ? interpolate(frame, [0, durationInFrames - 1], [1, maxScale], {
          ...clamp,
          easing: ease,
        })
      : 1;

  return (
    <AbsoluteFill style={{ transform: `scale(${scale})` }}>
      <Video
        src={staticFile(file)}
        muted
        playbackRate={playbackRate}
        objectFit="cover"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};

const rack = (frame: number, start: number, end: number, maxBlur: number) =>
  interpolate(
    frame,
    [start, start + 8, end - 8, end],
    [0, maxBlur, maxBlur, 0],
    { ...clamp, easing: ease },
  );

const TopContrastScrim = () => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: 1080,
      height: 620,
      background:
        "linear-gradient(to bottom, rgba(13,17,23,0.78) 0%, rgba(13,17,23,0.35) 55%, rgba(13,17,23,0) 100%)",
      pointerEvents: "none",
    }}
  />
);

const BrollTrack = () => {
  const frame = useCurrentFrame();
  const dmcaFocus = rack(frame, 167, 345, 7);
  const xFocus = rack(frame, 480, 613, 7);
  const securityFocus = rack(frame, 830, 903, 7);
  const tachFocus = rack(frame, 613, 811, 3);
  const evidenceFocus = Math.max(dmcaFocus, xFocus, securityFocus) / 7;
  const closing = interpolate(frame, [909, 921], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const blur = Math.max(dmcaFocus, xFocus, securityFocus);
  const brightness = Math.min(1 - evidenceFocus * 0.55, 1 - closing * 0.28);
  const filter =
    frame >= 613 && frame <= 810
      ? "blur(4px) brightness(0.38) contrast(1.08)"
      : `blur(${blur}px) brightness(${brightness})`;
  const hookScale = interpolate(frame, [0, 166], [1, 1.06], {
    ...clamp,
    easing: ease,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: OBSIDIAN, filter }}>
      <Sequence from={0} durationInFrames={167} layout="none">
        <AbsoluteFill style={{ transform: `scale(${hookScale})` }}>
          <BrollVideo file="broll_hook_1.mp4" fixedScale />
        </AbsoluteFill>
      </Sequence>
      <Sequence
        from={ranges.middle1.from}
        durationInFrames={ranges.middle1.duration}
        layout="none"
      >
        <BrollVideo file="broll_mid_1.mp4" push />
      </Sequence>
      <Sequence
        from={ranges.middle2.from}
        durationInFrames={ranges.middle2.duration}
        layout="none"
      >
        <BrollVideo file="broll_mid_2.mp4" push />
      </Sequence>
      <Sequence
        from={ranges.middle3.from}
        durationInFrames={ranges.middle3.duration}
        layout="none"
      >
        <BrollVideo
          file="broll_mid_3.mp4"
          playbackRate={0.87}
          maxScale={1.03}
        />
      </Sequence>
      <Sequence
        from={ranges.payoff.from}
        durationInFrames={ranges.payoff.duration}
        layout="none"
      >
        <BrollVideo file="broll_end_1.mp4" push />
      </Sequence>
      <AbsoluteFill
        style={{
          boxShadow:
            "inset 0 0 150px 24px rgba(13,17,23,0.42), inset 0 -300px 220px -120px rgba(13,17,23,0.48)",
          opacity: Math.max(tachFocus / 3, closing * 0.8),
        }}
      />
    </AbsoluteFill>
  );
};

const Hook = () => {
  const frame = useCurrentFrame();
  const entry = interpolate(frame, [0, 10], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const secondEntry = interpolate(frame, [105, 115], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const count = Math.round(
    interpolate(frame, [0, 24], [0, 2441], { ...clamp, easing: ease }),
  );
  const drift = interpolate(frame, [0, 166], [1, 1.06], {
    ...clamp,
    easing: ease,
  });

  return (
    <AbsoluteFill
      style={{
        opacity: entry,
        transform: `translateY(${(1 - entry) * 28}px) scale(${drift})`,
        transformOrigin: "64px 400px",
      }}
    >
      {frame < 105 ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 64,
              top: 310,
              width: 824,
              color: ICE_WHITE,
              fontFamily: BODY_FONT,
              fontWeight: 800,
              fontSize: 44,
              letterSpacing: 3,
            }}
          >
            GTA 6 PC PORT
          </div>
          <div
            style={{
              position: "absolute",
              left: 64,
              top: 368,
              width: 824,
              color: VIOLET,
              fontFamily: HEADLINE_FONT,
              fontSize: 156,
              lineHeight: 1,
              textShadow: "0 8px 32px rgba(139, 92, 246, 0.45)",
            }}
          >
            {count.toLocaleString("en-US")}
          </div>
          <div
            style={{
              position: "absolute",
              left: 64,
              top: 544,
              padding: "12px 28px",
              borderRadius: 10,
              backgroundColor: AMBER,
              color: OBSIDIAN,
              fontFamily: HEADLINE_FONT,
              fontSize: 42,
            }}
          >
            REPOS WIPED
          </div>
        </>
      ) : (
        <div style={{ opacity: secondEntry }}>
          <div
            style={{
              position: "absolute",
              left: 64,
              top: 340,
              width: 824,
              color: ICE_WHITE,
              fontFamily: HEADLINE_FONT,
              fontSize: 112,
              lineHeight: 1,
            }}
          >
            PC PORT
          </div>
          <div
            style={{
              position: "absolute",
              left: 64,
              top: 472,
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "14px 28px",
              borderRadius: 12,
              backgroundColor: "rgba(13, 17, 23, 0.90)",
              border: `2px solid ${VIOLET}`,
              color: ICE_WHITE,
              fontFamily: BODY_FONT,
              fontWeight: 800,
              fontSize: 38,
            }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                backgroundColor: VIOLET,
              }}
            />
            ALREADY BACK
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const ForkTitle = () => {
  const frame = useCurrentFrame();
  const entry = interpolate(frame, [0, 10], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const underline = interpolate(frame, [350 - 345, 365 - 345], [0, 320], {
    ...clamp,
    easing: ease,
  });
  const drift = interpolate(frame, [0, 134], [1, 1.03], {
    ...clamp,
    easing: ease,
  });

  return (
    <AbsoluteFill
      style={{
        opacity: entry,
        transform: `translateY(${(1 - entry) * 24}px) scale(${drift})`,
        transformOrigin: "64px 360px",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 320,
          width: 824,
          color: ICE_WHITE,
          fontFamily: HEADLINE_FONT,
          fontSize: 84,
          lineHeight: 1.05,
        }}
      >
        VODKA CONTINUED
        <div
          style={{
            width: underline,
            height: 4,
            marginTop: 16,
            backgroundColor: VIOLET,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 432,
          padding: "10px 22px",
          backgroundColor: "rgba(13, 17, 23, 0.90)",
          border: `1.5px solid ${VIOLET}`,
          color: ICE_WHITE,
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 28,
        }}
      >
        UNOFFICIAL FORK
      </div>
    </AbsoluteFill>
  );
};

const SecurityScene = () => {
  const frame = useCurrentFrame();
  const entry = interpolate(frame, [0, 10], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const exit = interpolate(frame, [81, 91], [0, 1], {
    ...clamp,
    easing: ease,
  });

  return (
    <AbsoluteFill
      style={{
        opacity: entry * (1 - exit),
        transform: `translateY(${(1 - entry) * 24 - exit * 22}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 320,
          width: 824,
          color: AMBER,
          fontFamily: HEADLINE_FONT,
          fontSize: 76,
          lineHeight: 1,
        }}
      >
        FAKE MIRRORS
      </div>
    </AbsoluteFill>
  );
};

const ClosingWarning = () => {
  const frame = useCurrentFrame();
  const entry = interpolate(frame, [0, 10], [0, 1], {
    ...clamp,
    easing: ease,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "rgba(13,17,23,0.34)",
        opacity: entry,
        transform: `translateY(${(1 - entry) * 36}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 720,
          width: 824,
          color: ICE_WHITE,
          fontFamily: HEADLINE_FONT,
          fontSize: 96,
          lineHeight: 1,
        }}
      >
        FAKE FORKS.
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 830,
          width: 824,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "10px 26px",
            backgroundColor: VIOLET,
            borderRadius: 8,
            color: ICE_WHITE,
            fontFamily: HEADLINE_FONT,
            fontSize: 96,
            lineHeight: 1,
          }}
        >
          REAL MALWARE.
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 966,
          width: 824,
          color: AMBER,
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 36,
          letterSpacing: 3,
        }}
      >
        DON&apos;T BURN YOUR PC
      </div>
    </AbsoluteFill>
  );
};

const OptionalAudio = ({
  file,
  volume,
  loop = false,
}: {
  file: string | null;
  volume: number;
  loop?: boolean;
}) => {
  if (file === null) return null;
  return <Audio src={staticFile(file)} volume={volume} loop={loop} />;
};

const AudioMix = () => (
  <>
    <Audio src={staticFile("voiceover.mp3")} volume={1} />
    <OptionalAudio file={null} volume={0.14} loop />
    {[
      { at: EVENTS.yet, file: null },
      { at: EVENTS.heres, file: null },
      { at: EVENTS.frameGen, file: null },
    ].map((effect) => (
      <Sequence key={effect.at} from={effect.at} layout="none">
        <OptionalAudio file={effect.file} volume={0.35} />
      </Sequence>
    ))}
    {[
      { at: EVENTS.back, file: null },
      { at: EVENTS.killed, file: null },
      { at: EVENTS.worse, file: null },
    ].map((effect) => (
      <Sequence key={effect.at} from={effect.at} layout="none">
        <OptionalAudio file={effect.file} volume={0.35} />
      </Sequence>
    ))}
    <Sequence from={EVENTS.didnt} layout="none">
      <OptionalAudio file={null} volume={0.35} />
    </Sequence>
  </>
);

export const VodkaShort = () => {
  useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: OBSIDIAN }}>
      <BrollTrack />
      <AudioMix />
      <Sequence from={0} durationInFrames={167} layout="none">
        <TopContrastScrim />
        <Hook />
      </Sequence>
      <Sequence
        from={ranges.middle1.from}
        durationInFrames={ranges.middle1.duration}
        layout="none"
      >
        <ObsidianDepthLayer />
        <DmcaTerminalCard />
      </Sequence>
      <Sequence from={345} durationInFrames={135} layout="none">
        <TopContrastScrim />
        <ForkTitle />
      </Sequence>
      <Sequence from={480} durationInFrames={133} layout="none">
        <XPostCard />
      </Sequence>
      <Sequence from={613} durationInFrames={198} layout="none">
        <CadenceStage />
      </Sequence>
      <FrameGeneration />
      <Sequence from={811} durationInFrames={92} layout="none">
        <SecurityScene />
      </Sequence>
      <Sequence from={830} durationInFrames={73} layout="none">
        <SecurityAlertModal />
      </Sequence>
      <Sequence from={909} durationInFrames={81} layout="none">
        <ClosingWarning />
      </Sequence>
      <Captions />
    </AbsoluteFill>
  );
};
