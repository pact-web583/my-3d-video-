import { useCurrentFrame } from "remotion";
import { FPS, WORDS } from "../data/timeline";
import { HEADLINE_FONT } from "./fonts";
import { AMBER, ICE_WHITE, VIOLET } from "./palette";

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

const powerWords = new Set([
  "WIPED",
  "2400",
  "2,441",
  "DMCA",
  "KILLED",
  "SKUZA",
  "26",
  "FPS",
  "PASSWORDS",
  "MALWARE",
  "BURN",
]);
const normalize = (text: string) =>
  text.toUpperCase().replace(/[.,!?]+$/g, "");

const displayWord = (text: string) => {
  const value = normalize(text);
  if (value === "2400") return "2,441";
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
          height: 380,
          background:
            "linear-gradient(to top, rgba(13,17,23,0.88), rgba(13,17,23,0))",
        }}
      />
      {pageIndex >= 0 ? (
        <div
          style={{
            position: "absolute",
            bottom: 220,
            left: 64,
            width: 824,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            flexWrap: "wrap",
            columnGap: "0.24em",
            fontFamily: HEADLINE_FONT,
            fontSize: 64,
            lineHeight: 1.08,
            textAlign: "center",
            textShadow: "0 4px 18px rgba(13, 17, 23, 0.95)",
            color: ICE_WHITE,
          }}
        >
          {pages[pageIndex].map((word, index) => {
            const active = timeMs >= word.startMs && timeMs <= word.endMs;
            const power = powerWords.has(normalize(word.text));
            return (
              <span
                key={`${pageIndex}-${index}`}
                style={{
                  display: "inline-block",
                  padding: "0 0.06em",
                  transform: `scale(${active || power ? 1.08 : 1})`,
                  transformOrigin: "50% 100%",
                  color: power ? AMBER : active ? VIOLET : ICE_WHITE,
                  backgroundColor: "transparent",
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
