import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BEATS, EVENTS } from "../data/timeline";
import { BODY_FONT, HEADLINE_FONT } from "./fonts";
import {
  BONE_CREAM,
  BONE_TAN,
  ICE_BLUE,
  RUST_RED,
  STEEL_DEEP,
} from "./palette";

const ticks = Array.from({ length: 25 }, (_, index) => index);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const point = (angle: number, radius: number) => {
  const radians = ((angle - 90) * Math.PI) / 180;
  return {
    x: 380 + Math.cos(radians) * radius,
    y: 380 + Math.sin(radians) * radius,
  };
};

export const Tachometer = () => {
  const frame = useCurrentFrame();
  if (frame < BEATS.middle3.start || frame >= BEATS.payoff.start) return null;

  const climb = interpolate(
    frame,
    [BEATS.middle3.start, EVENTS.twentySix],
    [-110, 35],
    { ...clamp, easing: ease },
  );
  const spike = interpolate(
    frame,
    [EVENTS.frameGen, EVENTS.frameGen + 8],
    [35, 110],
    { ...clamp, easing: ease },
  );
  const fake = frame >= EVENTS.frameGen;
  const raw = frame >= EVENTS.twentySix;
  const needle = fake
    ? spike + Math.sin(frame * 1.9) * 1.2
    : raw
      ? 35 + Math.sin(frame * 2.7) * 1.8
      : climb;
  const arc = Math.max(0, Math.min(100, ((needle + 120) / 240) * 100));
  const glitch = fake
    ? Math.max(0, 1 - (frame - EVENTS.frameGen) / 12)
    : 0;
  const entry = interpolate(
    frame,
    [BEATS.middle3.start, BEATS.middle3.start + 10],
    [0, 1],
    { ...clamp, easing: ease },
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 250,
        left: 160,
        width: 760,
        height: 760,
        opacity: entry,
        transform: `translateX(${Math.sin(frame * 8.3) * glitch * 5}px) scale(${0.9 + entry * 0.1})`,
      }}
    >
      <svg viewBox="0 0 760 760" width="760" height="760">
        <rect
          x="170"
          y="28"
          width="420"
          height="68"
          rx="34"
          fill={STEEL_DEEP}
        />
        <text
          x="380"
          y="72"
          textAnchor="middle"
          fill={BONE_CREAM}
          fontFamily={BODY_FONT}
          fontWeight={800}
          fontSize="27"
          letterSpacing="1.5"
        >
          RTX 5060 • 8GB VRAM
        </text>
        <path
          d="M 140 520 A 285 285 0 1 1 620 520"
          pathLength={100}
          fill="none"
          stroke={BONE_TAN}
          strokeOpacity={0.42}
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 140 520 A 285 285 0 1 1 620 520"
          pathLength={100}
          fill="none"
          stroke={fake ? RUST_RED : ICE_BLUE}
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray={`${arc} 100`}
        />
        <path
          d="M 140 520 A 285 285 0 1 1 620 520"
          pathLength={100}
          fill="none"
          stroke={RUST_RED}
          strokeWidth="18"
          strokeDasharray="18 82"
          strokeDashoffset={-82}
        />
        {ticks.map((tick) => {
          const angle = -120 + tick * 10;
          const outer = point(angle, 234);
          const inner = point(angle, tick % 4 === 0 ? 204 : 216);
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
        <g transform={`rotate(${needle} 380 380)`}>
          <line
            x1="380"
            y1="402"
            x2="380"
            y2="150"
            stroke={fake ? RUST_RED : ICE_BLUE}
            strokeWidth="10"
            strokeLinecap="round"
          />
        </g>
        <rect
          x="368"
          y="368"
          width="24"
          height="24"
          fill={BONE_CREAM}
          transform="rotate(45 380 380)"
        />
        {fake ? (
          <rect x="194" y="500" width="372" height="82" fill={RUST_RED} />
        ) : null}
        <text
          x="380"
          y="562"
          textAnchor="middle"
          fill={fake ? BONE_CREAM : ICE_BLUE}
          fontFamily={HEADLINE_FONT}
          fontSize={fake ? 58 : 76}
        >
          {fake ? "FAKE FRAMES" : raw ? "26 FPS" : "NATIVE INPUT"}
        </text>
        <text
          x="380"
          y="626"
          textAnchor="middle"
          fill={fake ? ICE_BLUE : BONE_CREAM}
          fontFamily={BODY_FONT}
          fontWeight={800}
          fontSize="27"
          letterSpacing="3"
        >
          {fake ? "FRAME GEN" : raw ? "RAW NATIVE" : "MEASURING"}
        </text>
      </svg>
    </div>
  );
};
