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

const realFrames = Array.from({ length: 9 }, (_, index) => index);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const FrameGeneration = () => {
  const frame = useCurrentFrame();
  if (frame < BEATS.middle3.start || frame >= BEATS.payoff.start) return null;
  const local = frame - BEATS.middle3.start;
  const entry = interpolate(local, [0, 10], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const rawNumber = Math.round(
    interpolate(frame, [BEATS.middle3.start, EVENTS.twentySix], [0, 26], {
      ...clamp,
      easing: ease,
    }),
  );
  const generated = interpolate(
    frame,
    [EVENTS.frameGen, EVENTS.frameGen + 10],
    [0, 1],
    { ...clamp, easing: ease },
  );
  const rawTravel = Math.floor(local / 3) * -18;
  const smoothTravel = interpolate(
    frame,
    [EVENTS.frameGen, BEATS.payoff.start],
    [rawTravel, rawTravel - 160],
    { ...clamp, easing: ease },
  );
  const stripX = frame < EVENTS.frameGen ? rawTravel : smoothTravel;
  const glitch =
    frame >= EVENTS.frameGen
      ? Math.max(0, 1 - (frame - EVENTS.frameGen) / 10)
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: entry,
        transform: `translateX(${Math.sin(frame * 7.7) * glitch * 5}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 210,
          left: 250,
          width: 580,
          padding: "18px 24px",
          textAlign: "center",
          backgroundColor: STEEL_DEEP,
          color: BONE_CREAM,
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 32,
          letterSpacing: "0.05em",
        }}
      >
        RTX 5060 • 8GB VRAM
      </div>

      <div
        style={{
          position: "absolute",
          top: 350,
          left: 70,
          right: 70,
          textAlign: "center",
          fontFamily: HEADLINE_FONT,
          textShadow: "0 7px 22px rgba(26, 38, 48, 0.95)",
        }}
      >
        {frame < EVENTS.frameGen ? (
          <>
            <div style={{ color: ICE_BLUE, fontSize: 230, lineHeight: 0.95 }}>
              {rawNumber}
            </div>
            <div style={{ color: BONE_CREAM, fontSize: 72, marginTop: 18 }}>
              FPS RAW
            </div>
            <div
              style={{
                color: BONE_CREAM,
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 32,
                letterSpacing: "0.12em",
                marginTop: 24,
              }}
            >
              NATIVE FRAMES ONLY
            </div>
          </>
        ) : (
          <div
            style={{
              transform: `translateY(${(1 - generated) * 35}px) scale(${0.88 + generated * 0.12})`,
            }}
          >
            <div style={{ color: ICE_BLUE, fontSize: 138, lineHeight: 1 }}>
              26 REAL
            </div>
            <div
              style={{
                display: "inline-block",
                marginTop: 22,
                padding: "8px 24px 14px",
                color: BONE_CREAM,
                backgroundColor: RUST_RED,
                fontSize: 92,
                lineHeight: 1,
              }}
            >
              + FAKE FRAMES
            </div>
            <div
              style={{
                color: BONE_CREAM,
                fontFamily: BODY_FONT,
                fontWeight: 800,
                fontSize: 32,
                letterSpacing: "0.12em",
                marginTop: 28,
              }}
            >
              FRAME GEN FILLS THE GAPS
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          position: "absolute",
          top: 1000,
          left: 80,
          width: 920,
          height: 250,
          perspective: 1000,
          overflow: "hidden",
          borderTop: `2px solid ${BONE_TAN}`,
          borderBottom: `2px solid ${BONE_TAN}`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 42,
            left: 30,
            display: "flex",
            gap: 18,
            transform: `rotateX(9deg) rotateY(-7deg) translateX(${stripX}px)`,
            transformOrigin: "50% 50%",
          }}
        >
          {realFrames.map((item) => (
            <div key={item} style={{ display: "flex", gap: 18 }}>
              <div
                style={{
                  width: 154,
                  height: 142,
                  flex: "0 0 auto",
                  boxSizing: "border-box",
                  border: `4px solid ${ICE_BLUE}`,
                  backgroundColor: "rgba(26, 38, 48, 0.70)",
                  color: BONE_CREAM,
                  fontFamily: BODY_FONT,
                  fontWeight: 800,
                  fontSize: 25,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                REAL {String(item + 1).padStart(2, "0")}
              </div>
              <div
                style={{
                  width: 112,
                  height: 142,
                  flex: "0 0 auto",
                  boxSizing: "border-box",
                  border: `4px solid ${RUST_RED}`,
                  backgroundColor: "rgba(128, 0, 0, 0.48)",
                  color: BONE_CREAM,
                  fontFamily: BODY_FONT,
                  fontWeight: 800,
                  fontSize: 23,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: generated,
                  transform: `scaleX(${generated})`,
                  transformOrigin: "0% 50%",
                }}
              >
                GEN
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1280,
          left: 100,
          right: 100,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 29,
          color: BONE_CREAM,
        }}
      >
        <span>STEPPED RAW MOTION</span>
        <span style={{ color: ICE_BLUE }}>SMOOTH INSERTION</span>
      </div>
    </div>
  );
};
