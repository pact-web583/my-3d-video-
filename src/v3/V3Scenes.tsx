import type React from 'react';
import {Easing, interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CadenceStage} from '../editorial/ThreeAccents';
import {ANTON, MONO, MONTSERRAT} from './fonts';
import {
  T_ARCHIVED,
  T_BACK,
  T_CLOSER,
  T_CONTINUED,
  T_DMCA,
  T_FAKE_MIRRORS,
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
  overflow: 'hidden',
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

const ledgerRows = [
  {name: 'skuza/gta6-vodka-pc', strikeFrame: 36},
  {name: 'mirror-dev/vodka-v092', strikeFrame: 50},
  {name: 'vice-port/gta6-exe-build', strikeFrame: 64},
  {name: 'pc-leaks/vodka-fork-2441', strikeFrame: 78},
  {name: 'anon/vodka-continued', strikeFrame: null},
] as const;

export const HookScene: React.FC<{variant: 'counter' | 'back'}> = ({variant}) => {
  const localFrame = useCurrentFrame();
  const frame = variant === 'back' ? T_BACK + localFrame : localFrame;

  if (variant === 'back') {
    const push = interpolate(frame, [150, 167], [1, 1.05], CLAMP);
    const title = interpolate(frame, [142, 150], [0, 1], {easing: EASE, ...CLAMP});
    const wipe = interpolate(frame, [148, 156], [0, 1], {easing: EASE, ...CLAMP});
    const repo = interpolate(frame, [152, 160], [0, 1], {easing: EASE, ...CLAMP});
    return (
      <div style={stageStyle}>
        <div style={{...safeStyle, top: 410}}>
          <div style={{width: 824 / 1.05, transform: `scale(${push})`, transformOrigin: 'left top'}}>
            <div
              style={{
                fontFamily: ANTON,
                fontSize: 148,
                lineHeight: 0.92,
                color: TEXT,
                opacity: title,
                transform: `scale(${interpolate(frame, [142, 150], [1.14, 1], {easing: EASE, ...CLAMP})})`,
                transformOrigin: 'left top',
              }}
            >
              PC PORT
            </div>
            <div
              style={{
                marginTop: 24,
                fontFamily: MONTSERRAT,
                fontWeight: 800,
                fontSize: 46,
                lineHeight: 1.15,
                letterSpacing: '3px',
                color: VIOLET,
                clipPath: `inset(0 ${100 - wipe * 100}% 0 0)`,
              }}
            >
              ALREADY BACK
            </div>
            <div style={{...monoStyle, marginTop: 28, fontSize: 24, color: CYAN, opacity: repo}}>
              anon/vodka-continued
            </div>
          </div>
        </div>
      </div>
    );
  }

  const counter =
    frame >= 24
      ? 2441
      : Math.round(
          interpolate(frame, [0, 24], [0, 2441], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          }),
        );
  const heroScale = interpolate(frame, [0, 10], [1.14, 1], {easing: EASE, ...CLAMP});
  const exit = interpolate(frame, [138, 141], [0, 1], CLAMP);

  return (
    <div style={stageStyle}>
      <div
        style={{
          ...safeStyle,
          top: 310,
          opacity: 1 - exit,
          transform: `translateY(${-16 * exit}px)`,
        }}
      >
        <div
          style={{
            fontFamily: ANTON,
            fontSize: 148,
            lineHeight: 0.92,
            color: TEXT,
            transform: `scale(${heroScale})`,
            transformOrigin: 'left top',
          }}
        >
          {counter.toLocaleString('en-US')}
        </div>
        <div
          style={{
            ...monoStyle,
            marginTop: 8,
            fontSize: 24,
            lineHeight: 1.2,
            letterSpacing: '3px',
            color: AMBER,
          }}
        >
          GITHUB REPOS NUKED
        </div>
        <div style={{marginTop: 28, width: 824}}>
          {ledgerRows.map((row, index) => {
            const entrance = interpolate(frame, [index * 4, index * 4 + 10], [0, 1], {
              easing: EASE,
              ...CLAMP,
            });
            const survivor = index === 4;
            const strikeFrame = row.strikeFrame ?? 0;
            const strike = survivor
              ? 0
              : interpolate(frame, [strikeFrame, strikeFrame + 8], [0, 1], CLAMP);
            const struckOpacity = survivor ? 1 : interpolate(frame, [strikeFrame, strikeFrame + 8], [1, 0.28], CLAMP);
            const dimmedOpacity = survivor
              ? 1
              : interpolate(frame, [96, 104], [struckOpacity, 0.14], CLAMP);
            const survivorScale = survivor ? interpolate(frame, [96, 137], [1, 1.04], CLAMP) : 1;
            const struck = !survivor && frame >= strikeFrame;
            const online = survivor && frame >= 96;
            return (
              <div
                key={row.name}
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxSizing: 'border-box',
                  width: 'calc(100% - 32px)',
                  height: 68,
                  margin: `0 16px ${index === 4 ? 0 : 12}px`,
                  padding: '0 20px',
                  borderBottom: '1px solid rgba(148,163,184,0.18)',
                  borderLeft: `4px solid ${survivor ? (online ? VIOLET : STEEL) : 'transparent'}`,
                  backgroundColor: 'rgba(17,24,39,0.72)',
                  opacity: entrance * dimmedOpacity,
                  transform: `translateY(${20 * (1 - entrance)}px) scale(${survivorScale})`,
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    fontFamily: MONO,
                    fontWeight: 700,
                    fontSize: 22,
                    color: TEXT,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row.name}
                  {!survivor ? (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '52%',
                        width: `${strike * 100}%`,
                        height: 2,
                        backgroundColor: AMBER,
                      }}
                    />
                  ) : null}
                </div>
                <div
                  style={{
                    marginLeft: 16,
                    fontFamily: MONO,
                    fontWeight: 800,
                    fontSize: online ? 22 : 20,
                    color: online ? CYAN : struck ? AMBER : STEEL,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {online ? 'ONLINE' : struck ? '404 DMCA' : 'LIVE'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const DmcaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const globalFrame = T_DMCA + frame;
  const {fps} = useVideoConfig();
  const stampFrame = T_ARCHIVED - T_DMCA;
  const exitOpacity = interpolate(globalFrame, [342, 345], [1, 0], CLAMP);
  const quote = 'GitHub disabled the entire fork network of 2,441 repositories.'.split(' ');
  const quoteStep = 90 / quote.length;
  const stampScale =
    frame < stampFrame
      ? 1.4
      : 1.4 -
        0.4 *
          spring({frame: frame - stampFrame, fps, config: {damping: 13, stiffness: 190}});

  return (
    <div style={stageStyle}>
      <div style={{...safeStyle, top: 380, opacity: exitOpacity}}>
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
          “
          {quote.map((word, index) => {
            const start = 176 + index * quoteStep;
            const wordProgress = interpolate(globalFrame, [start, start + quoteStep], [0, 1], CLAMP);
            return (
              <span
                key={`${word}-${index}`}
                style={{
                  color: interpolateColors(wordProgress, [0, 1], ['#64748B', TEXT]),
                  opacity: 0.45 + wordProgress * 0.55,
                }}
              >
                {word}{index === quote.length - 1 ? '”' : ' '}
              </span>
            );
          })}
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

const tier1X = [162, 412, 662];
const tier2X = [82, 162, 242, 332, 412, 492, 582, 662, 742];
const tier3Nodes = Array.from({length: 15}, (_, index) => ({x: 56 + index * 50.8, index}));

export const ForkScene: React.FC = () => {
  const localFrame = useCurrentFrame();
  const frame = T_CONTINUED + localFrame;
  const exitOpacity = interpolate(frame, [495, 498], [1, 0], CLAMP);
  const strike = reveal(frame, 354, 14);
  const originX = reveal(frame, 354, 14);
  const title = reveal(frame, 368, 14);
  const tier1Lines = reveal(frame, 378, 14);
  const tier1Nodes = reveal(frame, 388, 8);
  const tier2Lines = reveal(frame, 402, 20);
  const tier2Nodes = reveal(frame, 418, 12);
  const tier3Lines = reveal(frame, 436, 20);
  const forkCount =
    frame < 378
      ? 1
      : frame < 402
        ? Math.round(interpolate(frame, [378, 396], [1, 4], CLAMP))
        : frame < 436
          ? Math.round(interpolate(frame, [402, 432], [4, 16], CLAMP))
          : Math.round(interpolate(frame, [436, 472], [16, 64], CLAMP));

  return (
    <div style={stageStyle}>
      <div style={{...stageStyle, opacity: exitOpacity}}>
        <div style={{...safeStyle, top: 315}}>
          <div style={{...monoStyle, position: 'relative', display: 'inline-block', fontSize: 24, color: STEEL}}>
            v0.9.2 ORIGINAL
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: '52%',
                width: `${strike * 100}%`,
                height: 3,
                backgroundColor: VIOLET,
              }}
            />
          </div>
          <div style={{marginTop: 20, height: 96, overflow: 'hidden'}}>
            <div
              style={{
                fontFamily: ANTON,
                fontSize: 96,
                lineHeight: 0.95,
                whiteSpace: 'nowrap',
                opacity: title,
                transform: `translateY(${(1 - title) * 110}%)`,
              }}
            >
              <span style={{color: TEXT}}>VODKA </span>
              <span style={{color: CYAN}}>CONTINUED</span>
            </div>
          </div>
        </div>

        <svg style={{position: 'absolute', left: 64, top: 515}} width={824} height={380} viewBox="0 0 824 380">
          <circle cx={412} cy={36} r={14} fill={SURFACE} stroke={STEEL} strokeWidth={3} />
          {[0, 1].map((index) => (
            <line
              key={index}
              x1={index === 0 ? 402 : 422}
              y1={26}
              x2={index === 0 ? 422 : 402}
              y2={46}
              pathLength={1}
              stroke={AMBER}
              strokeWidth={3}
              strokeDasharray={1}
              strokeDashoffset={1 - originX}
            />
          ))}
          {tier1X.map((x) => (
            <g key={`tier-1-${x}`}>
              <line
                x1={412}
                y1={50}
                x2={x}
                y2={140}
                pathLength={1}
                stroke={VIOLET}
                strokeWidth={2.5}
                strokeDasharray={1}
                strokeDashoffset={1 - tier1Lines}
              />
              <circle cx={x} cy={140} r={11 * tier1Nodes} fill={VIOLET} />
            </g>
          ))}
          {tier2X.map((x, index) => {
            const parentX = tier1X[Math.floor(index / 3)];
            return (
              <g key={`tier-2-${x}`}>
                <line
                  x1={parentX}
                  y1={140}
                  x2={x}
                  y2={245}
                  pathLength={1}
                  stroke={CYAN}
                  strokeWidth={1.8}
                  strokeDasharray={1}
                  strokeDashoffset={1 - tier2Lines}
                />
                <circle cx={x} cy={245} r={8 * tier2Nodes} fill={CYAN} />
              </g>
            );
          })}
          {tier3Nodes.map(({x, index}) => {
            const parentX = tier2X.reduce((nearest, candidate) =>
              Math.abs(candidate - x) < Math.abs(nearest - x) ? candidate : nearest,
            );
            const nodeStart = 448 + (16 * index) / 14;
            const nodeProgress = reveal(frame, nodeStart, 8);
            return (
              <g key={`tier-3-${index}`}>
                <line
                  x1={parentX}
                  y1={245}
                  x2={x}
                  y2={340}
                  pathLength={1}
                  stroke="rgba(148,163,184,0.45)"
                  strokeWidth={1.2}
                  strokeDasharray={1}
                  strokeDashoffset={1 - tier3Lines}
                />
                <circle cx={x} cy={340} r={5.5 * nodeProgress} fill={index % 2 === 0 ? VIOLET : CYAN} />
              </g>
            );
          })}
        </svg>

        <div style={{...safeStyle, top: 915, ...monoStyle, fontSize: 26, color: STEEL}}>
          ACTIVE FORKS:{' '}
          <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 32, color: CYAN}}>
            {frame >= 473 ? '64+' : forkCount}
          </span>
        </div>
      </div>
    </div>
  );
};

export const SkuzaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const globalFrame = T_SKUZA + frame;
  const {fps} = useVideoConfig();
  const exitOpacity = interpolate(globalFrame, [609, 612], [1, 0], CLAMP);
  const sceneScale = interpolate(globalFrame, [499, 612], [1, 1.035], CLAMP);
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
      <div style={{...safeStyle, top: 390, opacity: exitOpacity}}>
        <div style={{width: 824 / 1.035, transform: `scale(${sceneScale})`, transformOrigin: 'left top'}}>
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
  const localFrame = useCurrentFrame();
  const frame = T_FAKE_MIRRORS + localFrame;
  const exitOpacity = interpolate(frame, [906, 909], [1, 0], CLAMP);
  const headlineScale = interpolate(frame, [811, 819], [1.14, 1], {easing: EASE, ...CLAMP});
  const percentage = Math.round(interpolate(frame, [814, 842], [0, 64], CLAMP));
  const stolen = Math.round(interpolate(frame, [848, 886], [0, 42], CLAMP));
  const hijacked = frame >= 844;
  const jolt = frame === 844 ? -10 : frame === 846 ? 10 : 0;
  return (
    <div style={stageStyle}>
      <div style={{...safeStyle, top: 340, opacity: exitOpacity}}>
        <div
          style={{
            fontFamily: ANTON,
            fontSize: 112,
            lineHeight: 0.94,
            color: TEXT,
            transform: `scale(${headlineScale})`,
            transformOrigin: 'left top',
          }}
        >
          FAKE MIRRORS
        </div>
        <div
          style={{
            marginTop: 26,
            width: 824,
            boxSizing: 'border-box',
            padding: '28px 32px',
            border: '1px solid rgba(148,163,184,0.28)',
            borderRadius: 6,
            backgroundColor: SURFACE,
            transform: `translateX(${jolt}px)`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: TEXT}}>
              Vodka_PC_Mirror.exe
            </div>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 24, color: hijacked ? AMBER : CYAN}}>
              {percentage}%
            </div>
          </div>
          <div style={{marginTop: 18, width: '100%', height: 12, backgroundColor: '#0D1117'}}>
            <div style={{width: `${percentage}%`, height: '100%', backgroundColor: hijacked ? AMBER : CYAN}} />
          </div>
          <div style={{marginTop: 22, fontFamily: MONO, fontWeight: 700, fontSize: 22, lineHeight: 1.25}}>
            <div style={{color: hijacked ? AMBER : STEEL}}>
              {hijacked ? 'EXFILTRATING: Chrome\\Login Data' : 'Extracting game_assets.pak...'}
            </div>
            {hijacked ? (
              <div style={{marginTop: 10, fontFamily: MONO, fontWeight: 800, fontSize: 28, color: VIOLET}}>
                PASSWORDS STOLEN: {stolen}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ClosingScene: React.FC = () => {
  const localFrame = useCurrentFrame();
  const frame = T_CLOSER + localFrame;
  const first = interpolate(frame, [910, 918], [0, 1], {easing: EASE, ...CLAMP});
  const second = interpolate(frame, [922, 930], [0, 1], {easing: EASE, ...CLAMP});
  const warning = interpolate(frame, [934, 944], [0, 1], {easing: EASE, ...CLAMP});
  const push = interpolate(frame, [944, 997], [1, 1.05], CLAMP);
  return (
    <div style={stageStyle}>
      <div style={{...safeStyle, top: 400, opacity: 1}}>
        <div style={{width: 824 / 1.05, opacity: 1, transform: `scale(${push})`, transformOrigin: 'left top'}}>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 124,
              lineHeight: 0.94,
              letterSpacing: '-0.04em',
              whiteSpace: 'nowrap',
              color: TEXT,
              opacity: first,
              transform: `scale(${interpolate(frame, [910, 918], [1.18, 1], {easing: EASE, ...CLAMP})})`,
              transformOrigin: 'left top',
            }}
          >
            FAKE FORKS.
          </div>
          <div
            style={{
              marginTop: 20,
              fontFamily: ANTON,
              fontSize: 124,
              lineHeight: 0.94,
              letterSpacing: '-0.04em',
              whiteSpace: 'nowrap',
              color: VIOLET,
              opacity: second,
              transform: `scale(${interpolate(frame, [922, 930], [1.22, 1], {easing: EASE, ...CLAMP})})`,
              transformOrigin: 'left top',
            }}
          >
            REAL MALWARE.
          </div>
          <div
            style={{
              marginTop: 46,
              fontFamily: MONTSERRAT,
              fontWeight: 800,
              fontSize: 38,
              lineHeight: 1.2,
              letterSpacing: '3px',
              color: AMBER,
              opacity: warning,
              transform: `translateY(${18 * (1 - warning)}px)`,
            }}
          >
            DON'T BURN YOUR PC.
          </div>
        </div>
      </div>
    </div>
  );
};
