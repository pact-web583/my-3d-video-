import captionsJson from '../data/captions.json';

export type CaptionWord = {
  text: string;
  startMs: number;
  endMs: number;
};

export const CAPTION_WORDS = captionsJson as CaptionWord[];
export const FPS = 30;
export const AUDIO_SEC = 32.992653;
export const VODKA_V3_DURATION_IN_FRAMES = Math.ceil(AUDIO_SEC * FPS) + 15;

const normalize = (text: string) => text.toUpperCase().replace(/[.,!?]$/g, '');

export const wordStartFrame = (text: string) => {
  const word = CAPTION_WORDS.find((candidate) => normalize(candidate.text) === normalize(text));
  if (!word) {
    throw new Error(`Missing WhisperX word: ${text}`);
  }
  return Math.round((word.startMs * FPS) / 1000);
};

export const T_BACK = wordStartFrame('back');
export const T_DMCA = wordStartFrame('Two');
export const T_ARCHIVED = wordStartFrame('killed');
export const T_CONTINUED = wordStartFrame('Now');
export const T_SKUZA = wordStartFrame("Here's");
export const T_FPS = wordStartFrame('On');
export const T_FPS_NUM = wordStartFrame('26');
export const T_FAKE_MIRRORS = wordStartFrame('Worse');
export const T_CLOSER = wordStartFrame("Don't");
export const T_NOT_BY_SKUZA = wordStartFrame("didn't");
