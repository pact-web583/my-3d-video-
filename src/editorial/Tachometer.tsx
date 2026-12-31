import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BEATS, EVENTS } from "../data/timeline";
import { BODY_FONT, HEADLINE_FONT } from "./fonts";
import {
  BONE_CREAM,
  BONE_TAN,
  ICE_BLUE,
  RUST_RED,
  SLATE_DARK,
  STEEL_MID,
} from "./palette";

const ticks = Array.from({ length: 25 }, (_, index) => index);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};
const ease = Easing.bezier(0.22, 1, 0.36, 1);

const point = (angle: number, radius: number) => {
  const radians = ((angle - 90) * Math.PI) / 180;
  return {
    x: 380 + Math.cos(radians) * radius,
    y: 380 + Math.sin(radians) * radius,
  };
};

export const Tachometer = () => {
  const frame = useCurrentFrame();
  if (frame < BEATS.middle3.start || frame >= BEATS.payoff.start) {
    return null;
  }

  const climbingNeedle = interpolate(
    frame,
    [BEATS.middle3.start, EVENTS.twentySix],
    [-110, 35],
    { ...clamp, easing: ease },
  );
  const spikeNeedle = interpolate(
    frame,
    [EVENTS.frameGen, EVENTS.frameGen + 8],
    [35, 110],
    { ...clamp, easing: ease },
  );
  const isFake = frame >= EVENTS.frameGen;
  const isRaw = frame >= EVENTS.twentySix;
  const needleAngle = isFake
    ? spikeNeedle + Math.sin(frame * 1.9) * 1.2
    : isRaw
      ? 35 + Math.sin(frame * 2.7) * 1.8
      : climbingNeedle;
  const arcProgress = Math.max(
    0,
    Math.min(100, ((needleAngle + 120) / 240) * 100),
  );
  const glitchStrength = isFake
    ? Math.max(0, 1 - (frame - EVENTS.frameGen) / 12)
    : 0;
  const entrance = interpolate(
    frame,
    [BEATS.middle3.start, BEATS.middle3.start + 10],
    [0, 1],
    { ...clamp, easing: ease },
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 200,
        left: 160,
        width: 760,
        height: 760,
        opacity: entrance,
        transform: `translateX(${Math.sin(frame * 8.3) * glitchStrength * 5}px) scale(${0.88 + entrance * 0.12})`,
      }}
    >
      <svg viewBox="0 0 760 760" width="760" height="760">
        <circle
          cx="380"
          cy="380"
          r="264"
          fill={SLATE_DARK}
          fillOpacity={0.94}
          stroke={STEEL_MID}
          strokeWidth="3"
        />
        <path
          d="M 145 525 A 280 280 0 1 1 615 525"
          pathLength={100}
          fill="none"
          stroke={BONE_TAN}
          strokeOpacity={0.28}
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M 145 525 A 280 280 0 1 1 615 525"
          pathLength={100}
          fill="none"
          stroke={isFake ? RUST_RED : ICE_BLUE}
          strokeWidth="20"
          strokeLinecap="round"
          strokeDasharray={`${arcProgress} 100`}
        />
        <path
          d="M 145 525 A 280 280 0 1 1 615 525"
          pathLength={100}
          fill="none"
          stroke={RUST_RED}
          strokeWidth="20"
          strokeDasharray="18 82"
          strokeDashoffset={-82}
        />
        {ticks.map((tick) => {
          const angle = -120 + tick * 10;
          const outer = point(angle, 230);
          const inner = point(angle, tick % 4 === 0 ? 202 : 214);
          return (
            <line
              key={tick}
              x1={inner.x}
              y1={inner.y}
              x2={outer.x}
              y2={outer.y}
              stroke={tick >= 20 ? RUST_RED : BONE_CREAM}
              strokeWidth={tick % 4 === 0 ? 6 : 3}
            />
          );
        })}
        <g transform={`rotate(${needleAngle} 380 380)`}>
          <line
            x1="380"
            y1="402"
            x2="380"
            y2="154"
            stroke={isFake ? RUST_RED : ICE_BLUE}
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>
        <circle cx="380" cy="380" r="25" fill={BONE_CREAM} />
        <circle cx="380" cy="380" r="11" fill={SLATE_DARK} />
        <text
          x="380"
          y="92"
          textAnchor="middle"
          fill={BONE_CREAM}
          fontFamily={BODY_FONT}
          fontWeight={800}
          fontSize="30"
          letterSpacing="2"
        >
          8-GIG RTX 5060
        </text>
        <text
          x="380"
          y="560"
          textAnchor="middle"
          fill={isFake ? RUST_RED : ICE_BLUE}
          fontFamily={HEADLINE_FONT}
          fontSize="58"
          letterSpacing="1"
        >
          {isFake ? "FAKE FRAMES" : isRaw ? "26 FPS RAW" : "RAW GAMEPLAY"}
        </text>
        <text
          x="380"
          y="612"
          textAnchor="middle"
          fill={BONE_TAN}
          fontFamily={BODY_FONT}
          fontWeight={700}
          fontSize="24"
          letterSpacing="3"
        >
          {isFake ? "FRAME GEN ENGAGED" : "NATIVE PERFORMANCE"}
        </text>
      </svg>
    </div>
  );
};
