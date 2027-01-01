import type React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import captionsJson from '../data/captions.json';
import {JAKARTA} from './fonts';

type CaptionWord = {
  text: string;
  startMs: number;
  endMs: number;
};

export const CAPTIONS_DATA = captionsJson as CaptionWord[];
const FPS = 30;
const COMPOSITION_FRAMES = 960;
const POWER_WORDS = new Set([
  'TAKE-TWO',
  'NUKED',
  '2400',
  'GTA',
  '6',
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
const AMBER_WORDS = new Set([
  'NUKED',
  '2400',
  'DMCA',
  'KILLED',
  '26',
  'FPS',
  'WORSE',
  'PASSWORDS',
  'BURN',
]);

const cleanWord = (word: CaptionWord) =>
  word.text.toUpperCase().replace(/[.,!?]$/g, '');

const pages: {words: CaptionWord[]; startFrame: number; endFrame: number}[] = [];
for (let index = 0; index < CAPTIONS_DATA.length; index += 3) {
  const words = CAPTIONS_DATA.slice(index, index + 3);
  const next = CAPTIONS_DATA[index + 3];
  pages.push({
    words,
    startFrame: Math.floor((words[0].startMs * FPS) / 1000),
    endFrame: next
      ? Math.floor((next.startMs * FPS) / 1000)
      : COMPOSITION_FRAMES,
  });
}

const Word: React.FC<{
  word: CaptionWord;
  frame: number;
}> = ({word, frame}) => {
  const normalized = cleanWord(word);
  const isPower = POWER_WORDS.has(normalized);
  const start = Math.floor((word.startMs * FPS) / 1000);
  const end = Math.floor((word.endMs * FPS) / 1000);
  const isActive = frame >= start && frame <= end;
  const pop = isPower
    ? interpolate(frame, [start, start + 3, start + 8], [1, 1.1, 1], {
        easing: [Easing.out(Easing.exp), Easing.bezier(0.16, 1, 0.3, 1)],
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;
  const displayText = normalized === '2400' ? '2,400' : word.text.toUpperCase();
  const color = isPower
    ? AMBER_WORDS.has(normalized)
      ? '#F59E0B'
      : '#8B5CF6'
    : '#F8FAFC';

  return (
    <span
      style={{
        display: 'inline-block',
        marginRight: 18,
        color,
        opacity: isPower && !isActive ? 0.9 : 1,
        transform: `scale(${pop}) translateY(${-(pop - 1) * 26}px)`,
        transformOrigin: '50% 85%',
      }}
    >
      {displayText}
    </span>
  );
};

export const V3Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const pageIndex = pages.findIndex(
    (page) => frame >= page.startFrame && frame < page.endFrame,
  );
  if (pageIndex === -1) {
    return null;
  }
  const page = pages[pageIndex];
  const opacity = interpolate(
    frame,
    [page.startFrame, page.startFrame + 3],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        bottom: 380,
        width: 824,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'baseline',
        rowGap: 10,
        opacity,
        fontFamily: JAKARTA,
        fontWeight: 900,
        fontSize: 54,
        lineHeight: 1.14,
        letterSpacing: '-0.035em',
        textAlign: 'center',
        WebkitTextStroke: '3px #07070B',
        textShadow: '0 4px 0 #07070B, 0 10px 24px rgba(7,7,11,0.95)',
      }}
    >
      {page.words.map((word) => (
        <Word key={`${word.startMs}-${word.text}`} word={word} frame={frame} />
      ))}
    </div>
  );
};
