import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FPS, WORDS, frameAt } from "../data/timeline";
import { HEADLINE_FONT } from "./fonts";
import { BONE_CREAM, ICE_BLUE, RUST_RED } from "./palette";

const pageEnds = [
  2, 5, 7, 10, 13, 16, 19, 22, 25, 28, 30, 33, 35, 37, 40, 42, 45, 48, 51,
  54, 57, 59, 62, 65, 67, 70, 73, 76, 77, 79, 81, 84, 85,
];
const pages: (typeof WORDS)[] = [];
let pageStart = 0;
for (const end of pageEnds) {
  pages.push(WORDS.slice(pageStart, end + 1));
  pageStart = end + 1;
}
if (pageStart !== WORDS.length) {
  throw new Error("Caption pagination must include every spoken word.");
}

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
          }}
        >
          {pages[pageIndex].map((word, index) => {
            const start = frameAt(word.startMs);
            const active = timeMs >= word.startMs && timeMs <= word.endMs;
            const danger = dangerWords.has(normalize(word.text));
            const pop =
              frame >= start && frame <= start + 4
                ? interpolate(frame, [start, start + 2, start + 4], [1, 1.05, 1], {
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
