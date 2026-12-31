import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FPS, WORDS, frameAt } from "../data/timeline";
import { HEADLINE_FONT } from "./fonts";
import { BONE_CREAM, ICE_BLUE, RUST_RED } from "./palette";

const pages = Array.from({ length: Math.ceil(WORDS.length / 3) }, (_, index) =>
  WORDS.slice(index * 3, index * 3 + 3),
);
const dangerWords = new Set([
  "WIPED",
  "2400",
  "DMCA",
  "KILLED",
  "SKUZA",
  "26",
  "FPS",
  "PASSWORDS",
  "MALWARE",
  "BURN",
]);
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const normalize = (text: string) =>
  text.toUpperCase().replace(/[.,!?]+$/g, "");

const displayWord = (text: string) => {
  const value = normalize(text);
  if (value === "2400") return "2,400";
  if (value === "8GB") return "8-GIG";
  if (value === "FRAMEGEN") return "FRAME GEN";
  return text.toUpperCase();
};

export const Captions = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timeMs = (frame * 1000) / FPS;
  const pageIndex = pages.findIndex((page, index) => {
    const nextStart = pages[index + 1]?.[0].startMs ?? Infinity;
    return timeMs >= page[0].startMs && timeMs < nextStart;
  });

  return (
    <>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 320,
          background:
            "linear-gradient(to top, rgba(26, 38, 48, 0.80), rgba(26, 38, 48, 0))",
        }}
      />
      {pageIndex >= 0 ? (
        <div
          style={{
            position: "absolute",
            bottom: 220,
            left: 0,
            right: 0,
            padding: "0 72px",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            flexWrap: "wrap",
            columnGap: "0.24em",
            fontFamily: HEADLINE_FONT,
            fontSize: 64,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            textAlign: "center",
            textShadow: "0 4px 16px rgba(26, 38, 48, 0.95)",
            color: BONE_CREAM,
            opacity: spring({
              frame: frame - frameAt(pages[pageIndex][0].startMs),
              fps,
              config: { damping: 18, stiffness: 180 },
            }),
          }}
        >
          {pages[pageIndex].map((word, index) => {
            const start = frameAt(word.startMs);
            const active = timeMs >= word.startMs && timeMs <= word.endMs;
            const danger = dangerWords.has(normalize(word.text));
            const popping = frame >= start && frame <= start + 4;
            const pop = popping
              ? interpolate(frame, [start, start + 2, start + 4], [0.92, 1.08, 1], {
                  ...clamp,
                  easing: ease,
                })
              : 1;
            const swipe = danger
              ? interpolate(frame, [start, start + 4], [0, 1], {
                  ...clamp,
                  easing: ease,
                })
              : 0;

            return (
              <span
                key={`${pageIndex}-${index}`}
                style={{
                  position: "relative",
                  display: "inline-block",
                  padding: "0 0.06em",
                  transform: `scale(${pop})`,
                  transformOrigin: "50% 100%",
                  color: danger ? BONE_CREAM : active ? ICE_BLUE : BONE_CREAM,
                }}
              >
                {danger ? (
                  <span
                    style={{
                      position: "absolute",
                      inset: "0.08em 0 0.02em",
                      zIndex: 0,
                      backgroundColor: RUST_RED,
                      transform: `scaleX(${swipe}) skewX(-3deg)`,
                      transformOrigin: "0% 50%",
                    }}
                  />
                ) : null}
                <span style={{ position: "relative", zIndex: 1 }}>
                  {displayWord(word.text)}
                </span>
              </span>
            );
          })}
        </div>
      ) : null}
    </>
  );
};
