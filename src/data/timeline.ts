import captions from "./captions.json";

export const FPS = 30;
export const VOICEOVER_DURATION_SECONDS = 32.992653;
export const VODKA_DURATION_IN_FRAMES = Math.ceil(
  VOICEOVER_DURATION_SECONDS * FPS,
);

export type CaptionWord = {
  text: string;
  startMs: number;
  endMs: number;
};

export const WORDS = captions as CaptionWord[];

const normalize = (text: string) =>
  text.toUpperCase().replace(/[.,!?]+$/g, "");

export const word = (text: string, occurrence = 0): CaptionWord => {
  const match = WORDS.filter(
    (item) => normalize(item.text) === normalize(text),
  )[occurrence];
  if (!match) {
    throw new Error(`WhisperX word not found: ${text} [${occurrence}]`);
  }
  return match;
};

export const frameAt = (timeMs: number) => Math.floor((timeMs * FPS) / 1000);
export const endFrameAt = (timeMs: number) => Math.ceil((timeMs * FPS) / 1000);

export const EVENTS = {
  yet: frameAt(word("yet").startMs),
  back: frameAt(word("back").startMs),
  killed: frameAt(word("killed").startMs),
  heres: frameAt(word("Here's").startMs),
  didnt: frameAt(word("didn't").startMs),
  twentySix: frameAt(word("26").startMs),
  frameGen: frameAt(word("Framegen").startMs),
  worse: frameAt(word("Worse").startMs),
  passwords: frameAt(word("passwords").startMs),
  dont: frameAt(word("Don't").startMs),
  dmca: frameAt(word("DMCA").startMs),
  skuza: frameAt(word("Skuza").startMs),
  vodka: frameAt(word("Vodka").startMs),
  raw: frameAt(word("raw").startMs),
  version: frameAt(word("version").startMs),
};

export const BEATS = {
  hook: { start: 0, end: endFrameAt(word("back").endMs) },
  middle1: {
    start: frameAt(word("Two").startMs),
    end: endFrameAt(word("0.9.2").endMs),
  },
  middle2: {
    start: frameAt(word("Now").startMs),
    end: endFrameAt(word("it", 1).endMs),
  },
  middle3: {
    start: frameAt(word("On").startMs),
    end: endFrameAt(word("rest").endMs),
  },
  payoff: {
    start: frameAt(word("Worse").startMs),
    end: VODKA_DURATION_IN_FRAMES,
  },
};

export const PROOF_SIZES = {
  proof1: { width: 1033, height: 150 },
  proof2: { width: 1036, height: 302 },
  proof3: { width: 1117, height: 213 },
  proof4: { width: 1040, height: 231 },
};
