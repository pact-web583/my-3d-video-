import type React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CadenceStage} from '../editorial/ThreeAccents';
import {ANTON, MONO, MONTSERRAT} from './fonts';
import {
  T_ARCHIVED,
  T_DMCA,
  T_FPS,
  T_FPS_NUM,
  T_NOT_BY_SKUZA,
  T_SKUZA,
} from './timing';

const SURFACE = '#111827';
const TEXT = '#F8FAFC';
const STEEL = '#94A3B8';
const VIOLET = '#8B5CF6';
const CYAN = '#38BDF8';
const AMBER = '#F59E0B';
const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const stageStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  pointerEvents: 'none',
};

const safeStyle: React.CSSProperties = {
  position: 'absolute',
  left: 64,
  width: 824,
};

const monoStyle: React.CSSProperties = {
  fontFamily: MONO,
  fontWeight: 700,
  fontSize: 22,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
};

const reveal = (frame: number, start = 0, duration = 10) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    easing: EASE,
    ...CLAMP,
  });

const MaskedLine: React.FC<{
  frame: number;
  delay?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({frame, delay = 0, style, children}) => {
  const progress = reveal(frame, delay);
  return (
    <div style={{overflow: 'hidden', ...style}}>
      <div
        style={{
          opacity: progress,
          transform: `translateY(${(1 - progress) * 110}%)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const HookScene: React.FC<{variant: 'counter' | 'back'}> = ({variant}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  if (variant === 'back') {
    const drift = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [1, 1.04], {
      easing: EASE,
      ...CLAMP,
    });
    const wipe = reveal(frame, 4, 10);
    return (
      <div style={stageStyle}>
        <div style={{...safeStyle, top: 340, transform: `scale(${drift})`, transformOrigin: 'left top'}}>
          <MaskedLine
            frame={frame}
            style={{fontFamily: ANTON, fontSize: 144, lineHeight: 0.98, color: TEXT}}
          >
            PC PORT
          </MaskedLine>
          <div
            style={{
              marginTop: 34,
              overflow: 'hidden',
              fontFamily: MONTSERRAT,
              fontWeight: 800,
              fontSize: 42,
              lineHeight: 1.2,
              letterSpacing: '0.03em',
              color: VIOLET,
              clipPath: `inset(0 ${100 - wipe * 100}% 0 0)`,
            }}
          >
            ALREADY BACK
          </div>
        </div>
      </div>
    );
  }

  const countProgress = interpolate(frame, [0, 22], [0, 1], {
    easing: Easing.out(Easing.exp),
    ...CLAMP,
  });
  const counter = Math.round(2441 * countProgress);
  const entranceScale = interpolate(frame, [0, 22], [1.14, 1], {easing: EASE, ...CLAMP});
  const drift = interpolate(frame, [22, Math.max(23, durationInFrames - 1)], [1, 1.04], {
    easing: EASE,
    ...CLAMP,
  });

  return (
    <div style={stageStyle}>
      <div style={{...safeStyle, top: 340}}>
        <div style={{height: 2, width: 72 * reveal(frame), backgroundColor: CYAN}} />
        <div style={{...monoStyle, color: STEEL, marginTop: 24}}>GITHUB REPOSITORIES</div>
        <div
          style={{
            fontFamily: ANTON,
            fontSize: 184,
            lineHeight: 1,
            letterSpacing: '-0.025em',
            color: TEXT,
            transform: `scale(${entranceScale * drift})`,
            transformOrigin: 'left center',
          }}
        >
          {counter.toLocaleString('en-US')}
        </div>
        <MaskedLine
          frame={frame}
          delay={5}
          style={{
            marginTop: 20,
            borderLeft: `4px solid ${VIOLET}`,
            paddingLeft: 20,
            fontFamily: MONTSERRAT,
            fontWeight: 800,
            fontSize: 38,
            lineHeight: 1.2,
            letterSpacing: '0.03em',
            color: TEXT,
          }}
        >
          REPOS WIPED
        </MaskedLine>
      </div>
    </div>
  );
};

export const DmcaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const stampFrame = T_ARCHIVED - T_DMCA;
  const stampScale =
    frame < stampFrame
      ? 1.4
      : 1.4 -
        0.4 *
          spring({frame: frame - stampFrame, fps, config: {damping: 13, stiffness: 190}});

  return (
    <div style={stageStyle}>
      <div style={{...safeStyle, top: 380}}>
        <div style={{height: 1, width: '100%', backgroundColor: 'rgba(148,163,184,0.55)'}} />
        <div style={{...monoStyle, fontSize: 20, color: STEEL, marginTop: 22}}>
          GITHUB DMCA NOTICE // 2026-12-12
        </div>
        <MaskedLine
          frame={frame}
          delay={3}
          style={{
            marginTop: 46,
            borderLeft: `3px solid ${STEEL}`,
            backgroundColor: 'rgba(13,17,23,0.55)',
            padding: '24px 28px',
            fontFamily: MONTSERRAT,
            fontWeight: 700,
            fontSize: 36,
            lineHeight: 1.34,
            color: TEXT,
          }}
        >
          “GitHub disabled the entire fork network of 2,441 repositories.”
        </MaskedLine>
        {frame >= stampFrame ? (
          <div
            style={{
              display: 'inline-block',
              marginTop: 58,
              padding: '14px 20px',
              border: `2px solid ${AMBER}`,
              backgroundColor: 'transparent',
              color: AMBER,
              fontFamily: MONTSERRAT,
              fontWeight: 800,
              fontSize: 38,
              letterSpacing: '0.02em',
              transform: `rotate(-3deg) scale(${stampScale})`,
              transformOrigin: 'left center',
            }}
          >
            ARCHIVED • v0.9.2
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const ForkScene: React.FC = () => {
  const frame = useCurrentFrame();
  const strike = reveal(frame, 0, 12);
  return (
    <div style={stageStyle}>
      <div style={{...safeStyle, top: 370}}>
        <div style={{...monoStyle, position: 'relative', display: 'inline-block', color: STEEL}}>
          v0.9.2 ORIGINAL
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: '52%',
              width: '100%',
              height: 3,
              backgroundColor: VIOLET,
              transform: `scaleX(${strike})`,
              transformOrigin: 'left center',
            }}
          />
        </div>
        <MaskedLine
          frame={frame}
          delay={3}
          style={{marginTop: 26, fontFamily: ANTON, fontSize: 132, lineHeight: 0.98, color: TEXT}}
        >
          VODKA
        </MaskedLine>
        <MaskedLine
          frame={frame}
          delay={7}
          style={{fontFamily: ANTON, fontSize: 132, lineHeight: 0.98, color: CYAN}}
        >
          CONTINUED
        </MaskedLine>
        <div style={{...monoStyle, color: STEEL, marginTop: 34}}>UNOFFICIAL COMMUNITY FORK</div>
      </div>
    </div>
  );
};

export const SkuzaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const highlight = reveal(frame, 24, 14);
  const punchFrame = T_NOT_BY_SKUZA - T_SKUZA;
  const punch =
    frame < punchFrame
      ? 1.16
      : 1.16 -
        0.16 * spring({frame: frame - punchFrame, fps, config: {damping: 13, stiffness: 190}});
  const underline = interpolate(frame, [punchFrame, punchFrame + 12], [0, 320], {
    easing: EASE,
    ...CLAMP,
  });

  return (
    <div style={stageStyle}>
      <div style={{...safeStyle, top: 390}}>
        <div style={{...monoStyle, color: CYAN}}>@SKUZA // ORIGINAL CREATOR</div>
        <MaskedLine
          frame={frame}
          delay={3}
          style={{
            marginTop: 38,
            borderLeft: `4px solid ${VIOLET}`,
            paddingLeft: 28,
            fontFamily: MONTSERRAT,
            fontWeight: 700,
            fontSize: 38,
            lineHeight: 1.35,
            color: TEXT,
          }}
        >
          “VODKA has been{' '}
          <span style={{position: 'relative', display: 'inline-block'}}>
            <span
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: -1,
                backgroundColor: VIOLET,
                transform: `scaleX(${highlight})`,
                transformOrigin: 'left center',
              }}
            />
            discontinued
          </span>
          .”
        </MaskedLine>
        {frame >= punchFrame ? (
          <div style={{marginTop: 52, transform: `scale(${punch})`, transformOrigin: 'left top'}}>
            <div style={{fontFamily: ANTON, fontSize: 58, lineHeight: 1, color: TEXT}}>
              NOT BY SKUZA.
            </div>
            <div style={{width: underline, height: 5, marginTop: 16, backgroundColor: VIOLET}} />
          </div>
        ) : null}
      </div>
    </div>
  );
};

const filmstrip = ['REAL 01', 'GEN', 'REAL 02', 'GEN', 'REAL 03', 'GEN'];

export const HardwareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fpsNumberFrame = T_FPS_NUM - T_FPS;
  const counter = Math.round(
    interpolate(frame, [0, fpsNumberFrame], [14, 26], {
      easing: Easing.out(Easing.exp),
      ...CLAMP,
    }),
  );
  const stripEnter = reveal(frame, 8, 12);

  return (
    <div style={stageStyle}>
      <div style={{...safeStyle, top: 320, maxHeight: 270, overflow: 'hidden'}}>
        <div style={{fontFamily: ANTON, fontSize: 58, lineHeight: 1, color: CYAN}}>RTX 5060</div>
        <div style={{fontFamily: ANTON, fontSize: 112, lineHeight: 1.02, color: TEXT, marginTop: 10}}>
          {counter} FPS RAW
        </div>
        <div style={{...monoStyle, color: STEEL, marginTop: 16}}>NATIVE FRAMES ONLY</div>
      </div>
      <CadenceStage />
      <div
        style={{
          ...safeStyle,
          top: 820,
          height: 180,
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          overflow: 'hidden',
          borderTop: `1px solid ${STEEL}`,
          borderBottom: `1px solid ${STEEL}`,
          opacity: stripEnter,
          transform: `translateX(${(1 - stripEnter) * 40}px)`,
        }}
      >
        {filmstrip.map((label, index) => {
          const generated = label === 'GEN';
          return (
            <div
              key={`${label}-${index}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderLeft: index === 0 ? undefined : '1px solid rgba(148,163,184,0.35)',
                backgroundColor: generated ? 'rgba(139,92,246,0.16)' : SURFACE,
                color: generated ? VIOLET : CYAN,
                fontFamily: generated ? ANTON : MONTSERRAT,
                fontWeight: generated ? 400 : 800,
                fontSize: generated ? 48 : 21,
              }}
            >
              {label}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const SecurityIntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={stageStyle}>
      <div style={{...safeStyle, top: 410}}>
        <div style={{...monoStyle, color: STEEL}}>UNVERIFIED BUILDS</div>
        <MaskedLine
          frame={frame}
          delay={2}
          style={{marginTop: 28, fontFamily: ANTON, fontSize: 122, lineHeight: 1, color: TEXT}}
        >
          FAKE MIRRORS
        </MaskedLine>
        <MaskedLine
          frame={frame}
          delay={8}
          style={{
            marginTop: 20,
            fontFamily: ANTON,
            fontSize: 82,
            lineHeight: 1,
            color: VIOLET,
            whiteSpace: 'nowrap',
          }}
        >
          STEALING PASSWORDS
        </MaskedLine>
      </div>
    </div>
  );
};

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const drift = interpolate(frame, [24, Math.max(25, durationInFrames - 1)], [1, 1.04], {
    easing: EASE,
    ...CLAMP,
  });
  return (
    <div style={stageStyle}>
      <div style={{...safeStyle, top: 420}}>
        <MaskedLine frame={frame} style={{fontFamily: ANTON, fontSize: 124, lineHeight: 1, color: TEXT}}>
          FAKE FORKS.
        </MaskedLine>
        {frame >= 12 ? (
          <MaskedLine
            frame={frame - 12}
            style={{marginTop: 20, fontFamily: ANTON, fontSize: 124, lineHeight: 1, color: VIOLET}}
          >
            REAL MALWARE.
          </MaskedLine>
        ) : null}
        {frame >= 24 ? (
          <div
            style={{
              marginTop: 54,
              fontFamily: MONTSERRAT,
              fontWeight: 800,
              fontSize: 36,
              letterSpacing: '0.02em',
              color: AMBER,
              transform: `scale(${drift})`,
              transformOrigin: 'left center',
            }}
          >
            DON'T BURN YOUR PC.
          </div>
        ) : null}
      </div>
    </div>
  );
};
