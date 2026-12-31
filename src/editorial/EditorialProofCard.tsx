import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EVENTS } from "../data/timeline";
import { BODY_FONT, HEADLINE_FONT } from "./fonts";
import {
  BONE_CREAM,
  BONE_TAN,
  CRIMSON_DEEP,
  ICE_BLUE,
  RUST_RED,
  SLATE_DARK,
  STEEL_DEEP,
} from "./palette";

type EvidenceKind = "hook" | "dmca" | "quote" | "security";

const evidence = {
  hook: {
    image: "proof_1.png",
    badge: "GITHUB DMCA REPORT • DEC 22",
    highlight: "2,441 GITHUB REPOS",
  },
  dmca: {
    image: "proof_2.png",
    badge: "PUBLIC DMCA REPOSITORY • DEC 22",
    highlight: "2,441 REPOSITORIES",
  },
  quote: {
    image: "proof_3.png",
    badge: "@SKUZA ON X • DEC 24",
    highlight: "DISCONTINUED",
  },
  security: {
    image: "proof_4.png",
    badge: "SECURITY REPORT • FAKE MIRRORS",
    highlight: "STEALS PASSWORDS",
  },
} as const;

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const Highlight = ({
  children,
  at,
  fontSize = 62,
}: {
  children: string;
  at: number;
  fontSize?: number;
}) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [at, at + 10], [0, 1], {
    ...clamp,
    easing: ease,
  });
  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        padding: "5px 14px 9px",
        color: BONE_CREAM,
        backgroundColor: RUST_RED,
        fontFamily: HEADLINE_FONT,
        fontSize,
        lineHeight: 1.02,
        clipPath: `inset(0 ${100 - sweep * 100}% 0 0)`,
      }}
    >
      {children}
    </div>
  );
};

export const EvidenceDocument = ({
  kind,
  width = 900,
  highlightAt,
}: {
  kind: EvidenceKind;
  width?: number;
  highlightAt: number;
}) => {
  const item = evidence[kind];
  return (
    <div
      style={{
        width,
        padding: kind === "hook" ? 22 : 30,
        boxSizing: "border-box",
        backgroundColor: BONE_CREAM,
        backgroundImage:
          "radial-gradient(rgba(26, 38, 48, 0.065) 0.65px, transparent 0.65px)",
        backgroundSize: "9px 9px",
        border: `2px solid ${BONE_TAN}`,
        boxShadow: "14px 20px 34px rgba(26, 38, 48, 0.36)",
        color: SLATE_DARK,
      }}
    >
      <div
        style={{
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 30,
          letterSpacing: "0.055em",
          color: STEEL_DEEP,
          marginBottom: 20,
        }}
      >
        {item.badge}
      </div>
      <Img
        src={staticFile(item.image)}
        style={{
          display: "block",
          width: "100%",
          height: "auto",
          border: `1px solid ${BONE_TAN}`,
        }}
      />
      {kind === "hook" ? null : (
        <div style={{ marginTop: 24 }}>
          <Highlight at={highlightAt} fontSize={kind === "dmca" ? 64 : 58}>
            {item.highlight}
          </Highlight>
        </div>
      )}
      {kind === "quote" ? (
        <div
          style={{
            marginTop: 24,
            fontFamily: BODY_FONT,
            fontWeight: 700,
            fontSize: 39,
            lineHeight: 1.25,
            color: SLATE_DARK,
          }}
        >
          “I will no longer be developing, maintaining or distributing the
          project.”
        </div>
      ) : null}
      {kind === "security" ? (
        <div
          style={{
            marginTop: 22,
            fontFamily: BODY_FONT,
            fontWeight: 800,
            fontSize: 34,
            lineHeight: 1.25,
            color: SLATE_DARK,
          }}
        >
          Its makers warn that an unverified fork is stealing credentials.
        </div>
      ) : null}
    </div>
  );
};

const VersionDocument = ({ highlightAt }: { highlightAt: number }) => {
  const frame = useCurrentFrame();
  const active = interpolate(frame, [EVENTS.skuza, EVENTS.skuza + 8], [0, 1], {
    ...clamp,
    easing: ease,
  });
  return (
    <div
      style={{
        width: 760,
        minHeight: 500,
        padding: 44,
        boxSizing: "border-box",
        backgroundColor: BONE_CREAM,
        border: `2px solid ${BONE_TAN}`,
        boxShadow: "14px 20px 34px rgba(26, 38, 48, 0.36)",
        opacity: 0.42 + active * 0.58,
        transform: `scale(${0.92 + active * 0.08})`,
      }}
    >
      <div
        style={{
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 30,
          letterSpacing: "0.06em",
          color: STEEL_DEEP,
        }}
      >
        SKUZA • PROJECT STATE
      </div>
      <div
        style={{
          marginTop: 60,
          fontFamily: HEADLINE_FONT,
          fontSize: 94,
          lineHeight: 1,
          color: SLATE_DARK,
        }}
      >
        VERSION 0.9.2
      </div>
      <div style={{ marginTop: 46 }}>
        <Highlight at={highlightAt} fontSize={70}>
          FINAL BUILD
        </Highlight>
      </div>
      <div
        style={{
          marginTop: 40,
          height: 8,
          backgroundColor: BONE_TAN,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: CRIMSON_DEEP,
            transform: `scaleX(${active})`,
            transformOrigin: "0% 50%",
          }}
        />
      </div>
    </div>
  );
};

export const EvidenceWorld = ({ from, to }: { from: number; to: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < from || frame >= to) return null;
  const entry = spring({
    frame: frame - from,
    fps,
    config: { damping: 17, stiffness: 180 },
  });
  const travel = interpolate(
    frame,
    [EVENTS.skuza, EVENTS.skuza + 18],
    [0, 1],
    { ...clamp, easing: Easing.bezier(0.22, 1, 0.36, 1) },
  );
  const exit = interpolate(frame, [to - 8, to], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const cameraX = interpolate(travel, [0, 1], [90, -1050]);
  const zoom = interpolate(travel, [0, 1], [0.98, 1.03]);
  const connector = interpolate(
    frame,
    [EVENTS.skuza, EVENTS.killed],
    [0, 1],
    { ...clamp, easing: ease },
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 390,
        left: 0,
        width: 1080,
        height: 980,
        perspective: 1200,
        opacity: (0.2 + entry * 0.8) * (1 - exit),
        transform: `translateX(${-exit * 150}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 2100,
          height: 900,
          transform: `translateX(${cameraX}px) scale(${zoom})`,
          transformOrigin: "450px 400px",
        }}
      >
        <svg
          width="2100"
          height="900"
          viewBox="0 0 2100 900"
          style={{ position: "absolute", inset: 0 }}
        >
          <path
            d="M 920 450 C 1010 450 1050 450 1160 450"
            pathLength={1}
            fill="none"
            stroke={ICE_BLUE}
            strokeWidth="10"
            strokeDasharray={1}
            strokeDashoffset={1 - connector}
          />
          <path
            d="M 1138 426 L 1170 450 L 1138 474"
            fill="none"
            stroke={ICE_BLUE}
            strokeWidth="10"
            opacity={connector}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 70,
            transform: `perspective(1200px) rotateY(${-4 + entry * 4}deg) rotateX(${4 - entry * 2.5}deg) translateY(${(1 - entry) * 60}px)`,
          }}
        >
          <EvidenceDocument kind="dmca" highlightAt={EVENTS.dmca} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 1180,
            top: 180,
            transform: `perspective(1200px) rotateY(${4 - travel * 4}deg) translateY(${(1 - travel) * 30}px)`,
          }}
        >
          <VersionDocument highlightAt={EVENTS.killed} />
        </div>
      </div>
    </div>
  );
};
