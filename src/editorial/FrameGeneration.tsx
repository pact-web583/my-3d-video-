import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BEATS, EVENTS } from "../data/timeline";
import { BODY_FONT, HEADLINE_FONT, MONO_FONT } from "./fonts";
import {
  AMBER,
  CYAN,
  ICE_WHITE,
  STEEL,
  VIOLET,
} from "./palette";

const realFrames = Array.from({ length: 9 }, (_, index) => index);
const ease = Easing.bezier(0.16, 1, 0.3, 1);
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
  const rawTravel = Math.floor(local / 3) * -14;
  const smoothTravel = interpolate(
    frame,
    [EVENTS.frameGen, BEATS.payoff.start],
    [rawTravel, rawTravel - 150],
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
          left: 64,
          top: 320,
          padding: "12px 26px",
          backgroundColor: "rgba(13, 17, 23, 0.90)",
          border: `1.5px solid ${CYAN}`,
          color: CYAN,
          fontFamily: MONO_FONT,
          fontWeight: 700,
          fontSize: 28,
        }}
      >
        RTX 5060 • 8GB VRAM
      </div>

      <div
        style={{
          position: "absolute",
          left: 64,
          top: 410,
          width: 824,
          color: ICE_WHITE,
        }}
      >
        <div
          style={{
            color: CYAN,
            fontFamily: HEADLINE_FONT,
            fontSize: 156,
            lineHeight: 1,
          }}
        >
          {rawNumber}
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: BODY_FONT,
            fontWeight: 800,
            fontSize: 44,
          }}
        >
          FPS RAW
        </div>
        <div
          style={{
            marginTop: 18,
            color: STEEL,
            fontFamily: MONO_FONT,
            fontWeight: 500,
            fontSize: 24,
          }}
        >
          NATIVE FRAMES ONLY
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 64,
          top: 820,
          width: 824,
          height: 180,
          overflow: "hidden",
          backgroundColor: "rgba(13, 17, 23, 0.76)",
          borderTop: `1.5px solid ${CYAN}`,
          borderBottom: `1.5px solid ${VIOLET}`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 18,
            zIndex: 2,
            color: AMBER,
            fontFamily: MONO_FONT,
            fontWeight: 700,
            fontSize: 22,
            opacity: generated,
          }}
        >
          FAKE FRAMES
        </div>
        <div
          style={{
            position: "absolute",
            top: 50,
            left: 24,
            display: "flex",
            gap: 12,
            transform: `rotateX(7deg) rotateY(-5deg) translateX(${stripX}px)`,
            transformOrigin: "50% 50%",
          }}
        >
          {realFrames.map((item) => (
            <div key={item} style={{ display: "flex", gap: 12 }}>
              <div
                style={{
                  width: 124,
                  height: 104,
                  flex: "0 0 auto",
                  boxSizing: "border-box",
                  border: `3px solid ${CYAN}`,
                  backgroundColor: "rgba(17, 24, 39, 0.90)",
                  color: ICE_WHITE,
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 21,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                REAL {String(item + 1).padStart(2, "0")}
              </div>
              <div
                style={{
                  width: 88,
                  height: 104,
                  flex: "0 0 auto",
                  boxSizing: "border-box",
                  border: `3px solid ${VIOLET}`,
                  backgroundColor: "rgba(139, 92, 246, 0.16)",
                  color: ICE_WHITE,
                  fontFamily: MONO_FONT,
                  fontWeight: 700,
                  fontSize: 20,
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
    </div>
  );
};
