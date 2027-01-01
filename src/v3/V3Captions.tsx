import type React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {ANTON} from './fonts';
import {
  CAPTION_WORDS,
  FPS,
  T_CLOSER,
  T_CONTINUED,
  T_DMCA,
  T_FAKE_MIRRORS,
  T_FPS,
  T_SKUZA,
  VODKA_V3_DURATION_IN_FRAMES,
  type CaptionWord,
} from './timing';

const BEAT_BOUNDARIES = [
  0,
  T_DMCA,
  T_CONTINUED,
  T_SKUZA,
  T_FPS,
  T_FAKE_MIRRORS,
  T_CLOSER,
  VODKA_V3_DURATION_IN_FRAMES,
] as const;

const POWER_WORDS = new Set([
  'TAKE-TWO',
  'NUKED',
  '2400',
  'GTA',
  'DMCA',
  "VODKA'S",
  'SKUZA',
  'KILLED',
  '0.9.2',
  'CONTINUED',
  'RTX',
  '5060',
  '26',
  'FPS',
  'FRAMEGEN',
  'WORSE',
  'PASSWORDS',
  "DON'T",
  'BURN',
  'UNVERIFIED',
]);

const cleanWord = (word: CaptionWord) => word.text.toUpperCase().replace(/[.,!?]$/g, '');
const startFrame = (word: CaptionWord) => Math.round((word.startMs * FPS) / 1000);
const endFrame = (word: CaptionWord) => Math.round((word.endMs * FPS) / 1000);
const sentenceEnd = (word: CaptionWord) => /[.!?]$/.test(word.text);
const beatEndAt = (frame: number) => {
  const beatIndex = BEAT_BOUNDARIES.findIndex(
    (boundary, index) => index > 0 && frame < boundary,
  );
  return BEAT_BOUNDARIES[beatIndex === -1 ? BEAT_BOUNDARIES.length - 1 : beatIndex];
};

type CaptionPage = {words: CaptionWord[]; startFrame: number; endFrame: number};
const pages: CaptionPage[] = [];
let pending: CaptionWord[] = [];

const flushPage = (nextWord?: CaptionWord) => {
  if (pending.length === 0) return;
  const pageStart = startFrame(pending[0]);
  const nextStart = nextWord ? startFrame(nextWord) : VODKA_V3_DURATION_IN_FRAMES;
  pages.push({
    words: pending,
    startFrame: pageStart,
    endFrame: Math.min(nextStart, beatEndAt(pageStart)),
  });
  pending = [];
};

CAPTION_WORDS.forEach((word, index) => {
  const previous = CAPTION_WORDS[index - 1];
  const startsNewBeat = previous && beatEndAt(startFrame(previous)) <= startFrame(word);
  if (pending.length === 3 || (previous && sentenceEnd(previous)) || startsNewBeat) {
    flushPage(word);
  }
  pending.push(word);
});
flushPage();

const Word: React.FC<{word: CaptionWord; frame: number}> = ({word, frame}) => {
  const normalized = cleanWord(word);
  const isPower = POWER_WORDS.has(normalized);
  const start = startFrame(word);
  const end = endFrame(word);
  const isActive = frame >= start && frame <= end;
  const activePop = isActive
    ? interpolate(frame, [start, start + 3], [1, 1.08], {
        easing: Easing.bezier(0.16, 1, 0.3, 1),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;
  const displayText = normalized === '2400' ? '2,400' : normalized === '8GB' ? '8-GIG' : word.text.toUpperCase();

  return (
    <span
      style={{
        display: 'inline-block',
        marginRight: 16,
        color: isActive ? '#38BDF8' : isPower ? '#8B5CF6' : '#F8FAFC',
        transform: `scale(${activePop})`,
        transformOrigin: '50% 85%',
      }}
    >
      {displayText}
    </span>
  );
};

export const V3Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const page = pages.find((candidate) => frame >= candidate.startFrame && frame < candidate.endFrame);
  if (!page) return null;
  const opacity = interpolate(frame, [page.startFrame, page.startFrame + 3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 1455,
        left: 64,
        width: 820,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'baseline',
        rowGap: 8,
        opacity,
        fontFamily: ANTON,
        fontWeight: 400,
        fontSize: 64,
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
        textTransform: 'uppercase',
        textAlign: 'center',
        color: '#F8FAFC',
        textShadow: '0 4px 18px rgba(13,17,23,0.95)',
      }}
    >
      {page.words.map((word) => (
        <Word key={`${word.startMs}-${word.text}`} word={word} frame={frame} />
      ))}
    </div>
  );
};
