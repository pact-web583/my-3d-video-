import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, HEADLINE_FONT } from "./fonts";
import {
  BONE_CREAM,
  BONE_TAN,
  RUST_RED,
  SLATE_DARK,
  STEEL_DEEP,
} from "./palette";

export type Receipt = {
  badge: string;
  title: string;
  body?: string;
  highlight: string;
  highlightAt: number;
};

type EditorialProofCardProps = {
  from: number;
  to: number;
  top: number;
  receipt: Receipt;
  alternate?: Receipt;
  alternateAt?: number;
};

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const ReceiptView = ({
  receipt,
  frame,
}: {
  receipt: Receipt;
  frame: number;
}) => {
  const highlight = interpolate(
    frame,
    [receipt.highlightAt, receipt.highlightAt + 10],
    [0, 1],
    { ...clamp, easing: ease },
  );

  return (
    <div>
      <div
        style={{
          color: STEEL_DEEP,
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 23,
          letterSpacing: "0.09em",
          marginBottom: 24,
        }}
      >
        {receipt.badge}
      </div>
      <div
        style={{
          color: SLATE_DARK,
          fontFamily: HEADLINE_FONT,
          fontSize: 51,
          lineHeight: 1.04,
          letterSpacing: "-0.015em",
        }}
      >
        {receipt.title}
      </div>
      {receipt.body ? (
        <div
          style={{
            color: SLATE_DARK,
            fontFamily: BODY_FONT,
            fontWeight: 700,
            fontSize: 27,
            lineHeight: 1.38,
            marginTop: 20,
          }}
        >
          {receipt.body}
        </div>
      ) : null}
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          marginTop: 26,
          padding: "5px 12px 8px",
          fontFamily: HEADLINE_FONT,
          fontSize: 52,
          lineHeight: 1.06,
          letterSpacing: "-0.01em",
          color: BONE_CREAM,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            backgroundColor: RUST_RED,
            transform: `scaleX(${highlight}) skewX(-4deg)`,
            transformOrigin: "0% 50%",
          }}
        />
        <span style={{ position: "relative", zIndex: 1 }}>
          {receipt.highlight}
        </span>
      </div>
    </div>
  );
};

export const EditorialProofCard = ({
  from,
  to,
  top,
  receipt,
  alternate,
  alternateAt,
}: EditorialProofCardProps) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to) return null;

  const local = frame - from;
  const duration = to - from;
  const entry = interpolate(local, [0, 10], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const readingScale = interpolate(
    local,
    [0, Math.max(1, duration - 8)],
    [0.96, 1.09],
    { ...clamp, easing: ease },
  );
  const exitScale = interpolate(local, [duration - 8, duration], [1, 0.94], {
    ...clamp,
    easing: ease,
  });
  const opacity = interpolate(
    local,
    [0, 5, duration - 8, duration],
    [0, 1, 1, 0],
    { ...clamp, easing: ease },
  );
  const rotateX = interpolate(entry, [0, 1], [5, 1.5], clamp);
  const rotateY = interpolate(entry, [0, 1], [-4, 0], clamp);
  const alternateProgress =
    alternate && alternateAt !== undefined
      ? interpolate(frame, [alternateAt, alternateAt + 8], [0, 1], {
          ...clamp,
          easing: ease,
        })
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 70,
        width: 940,
        minHeight: 330,
        padding: "38px 42px 42px",
        boxSizing: "border-box",
        backgroundColor: BONE_CREAM,
        backgroundImage:
          "radial-gradient(rgba(26, 38, 48, 0.075) 0.7px, transparent 0.7px)",
        backgroundSize: "9px 9px",
        border: `2px solid ${BONE_TAN}`,
        boxShadow:
          "20px 24px 0 rgba(26, 38, 48, 0.38), 0 16px 34px rgba(26, 38, 48, 0.32)",
        opacity,
        transform: `perspective(1200px) translateY(${(1 - entry) * 30}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${readingScale * exitScale})`,
        transformOrigin: "50% 50%",
      }}
    >
      <div style={{ display: "grid" }}>
        <div
          style={{
            gridArea: "1 / 1",
            opacity: 1 - alternateProgress,
            transform: `translateY(${-16 * alternateProgress}px)`,
          }}
        >
          <ReceiptView receipt={receipt} frame={frame} />
        </div>
        {alternate ? (
          <div
            style={{
              gridArea: "1 / 1",
              opacity: alternateProgress,
              transform: `translateY(${16 * (1 - alternateProgress)}px)`,
            }}
          >
            <ReceiptView receipt={alternate} frame={frame} />
          </div>
        ) : null}
      </div>
    </div>
  );
};
