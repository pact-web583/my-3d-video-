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

const normalized = (text: string) =>
  text.toUpperCase().replace(/[.,!?]+$/g, "");

const displayWord = (text: string) => {
  const word = normalized(text);
  if (word === "2400") return "2,400";
  if (word === "8GB") return "8-GIG";
  if (word === "FRAMEGEN") return "FRAME GEN";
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
            "linear-gradient(to top, rgba(26, 38, 48, 0.78), rgba(26, 38, 48, 0))",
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
            fontWeight: 400,
            fontSize: 64,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            textAlign: "center",
            textShadow: `0 4px 16px rgba(26, 38, 48, 0.95)`,
            color: BONE_CREAM,
            opacity: spring({
              frame: frame - frameAt(pages[pageIndex][0].startMs),
              fps,
              config: { damping: 18, stiffness: 180 },
            }),
          }}
        >
          {pages[pageIndex].map((word, index) => {
            const active = timeMs >= word.startMs && timeMs <= word.endMs;
            const danger = dangerWords.has(normalized(word.text));
            const pop = active
              ? interpolate(
                  frame,
                  [frameAt(word.startMs), frameAt(word.startMs) + 3],
                  [1, 1.08],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.bezier(0.22, 1, 0.36, 1),
                  },
                )
              : 1;
            return (
              <span
                key={`${pageIndex}-${index}`}
                style={{
                  display: "inline-block",
                  transform: `scale(${pop})`,
                  transformOrigin: "50% 100%",
                  color: active ? (danger ? RUST_RED : ICE_BLUE) : BONE_CREAM,
                }}
              >
                {displayWord(word.text)}
              </span>
            );
          })}
        </div>
      ) : null}
    </>
  );
};
