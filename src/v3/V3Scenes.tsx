import type React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {ANTON, JAKARTA, MONO} from './fonts';

const BASE = '#07070B';
const PURPLE = '#8B5CF6';
const AMBER = '#F59E0B';
const CRIMSON = '#EF4444';
const CYAN = '#06B6D4';
const TEXT = '#F8FAFC';
const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

const stageStyle: React.CSSProperties = {
  perspective: 1200,
  transformStyle: 'preserve-3d',
  pointerEvents: 'none',
};

const glassStyle: React.CSSProperties = {
  backgroundColor: 'rgba(7,7,11,0.78)',
  backdropFilter: 'blur(14px)',
  border: '1px solid rgba(139,92,246,0.58)',
  boxShadow:
    'inset 0 1px 0 rgba(248,250,252,0.20), inset 0 0 0 1px rgba(6,182,212,0.08), 0 30px 80px rgba(7,7,11,0.72), 0 8px 24px rgba(7,7,11,0.58), 0 0 44px rgba(139,92,246,0.16)',
  transformStyle: 'preserve-3d',
};

const labelStyle: React.CSSProperties = {
  fontFamily: MONO,
  fontWeight: 700,
  fontSize: 22,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
};

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: {damping: 16, stiffness: 180},
  });
  const counterProgress = interpolate(frame, [0, 55], [0, 1], {
    easing: Easing.out(Easing.exp),
    ...CLAMP,
  });
  const counter = Math.round(2407 + 34 * counterProgress);
  const borderPulse = interpolate(frame, [45, 55, 65, 75], [0.35, 1, 0.72, 0.35], {
    ...CLAMP,
  });
  const thud =
    frame < 55
      ? 1
      : 1 +
        0.08 *
          (1 -
            spring({
              frame: frame - 55,
              fps,
              config: {damping: 12, stiffness: 200},
            }));
  const flip = interpolate(frame, [105, 123], [0, 180], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    ...CLAMP,
  });
  const dotPulse = 0.45 + 0.55 * Math.sin(frame / 4) ** 2;

  return (
    <AbsoluteFill style={stageStyle}>
      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 260,
          width: 824,
          height: 470,
          transform: `translateZ(${-220 + 220 * enter}px) rotateX(-4deg) rotateY(${10 + flip}deg) scale(${thud})`,
          transformStyle: 'preserve-3d',
          opacity: interpolate(frame, [0, 8], [0, 1], CLAMP),
        }}
      >
        <div
          style={{
            ...glassStyle,
            position: 'absolute',
            inset: 0,
            padding: '48px 52px',
            boxSizing: 'border-box',
            border: `3px solid rgba(239,68,68,${borderPulse})`,
            backfaceVisibility: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <div style={{...labelStyle, color: CRIMSON}}>GITHUB REPOSITORIES</div>
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 220,
              lineHeight: 0.95,
              letterSpacing: '-0.035em',
              color: TEXT,
              textShadow: '0 16px 40px rgba(7,7,11,0.9)',
              transform: 'translateZ(54px)',
            }}
          >
            {counter.toLocaleString('en-US')}
          </div>
          <div style={{...labelStyle, color: CYAN, marginTop: 28}}>
            TAKEDOWN DETECTED
          </div>
        </div>
        <div
          style={{
            ...glassStyle,
            position: 'absolute',
            inset: 0,
            padding: '46px 42px',
            boxSizing: 'border-box',
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 42,
          }}
        >
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: '50%',
              backgroundColor: CYAN,
              opacity: dotPulse,
              boxShadow: `0 0 ${24 + dotPulse * 26}px rgba(6,182,212,${dotPulse})`,
              transform: 'translateZ(60px)',
            }}
          />
          <div
            style={{
              fontFamily: ANTON,
              fontSize: 70,
              lineHeight: 1.08,
              textAlign: 'center',
              color: TEXT,
              letterSpacing: '0.01em',
              transform: 'translateZ(48px)',
            }}
          >
            PC PORT <span style={{color: CYAN}}>•</span>
            <br />
            BACK ONLINE
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const DmcaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: {damping: 17, stiffness: 150},
  });
  const float = Math.sin(frame / 18) * 2.5;
  const stampFrame = frame - 90;
  const stampScale =
    stampFrame < 0
      ? 1.7
      : 1.7 -
        0.7 *
          spring({
            frame: stampFrame,
            fps,
            config: {damping: 12, stiffness: 200},
          });
  const shakeX = stampFrame >= 0 && stampFrame < 3 ? [12, -8, 4][stampFrame] : 0;
  const shakeY = stampFrame >= 0 && stampFrame < 3 ? [-7, 4, -2][stampFrame] : 0;

  return (
    <AbsoluteFill style={stageStyle}>
      <div
        style={{
          ...glassStyle,
          position: 'absolute',
          left: 64,
          top: 320,
          width: 824,
          height: 520,
          boxSizing: 'border-box',
          padding: '50px 48px',
          transform: `translate3d(${shakeX}px,${shakeY}px,${-350 + 350 * enter}px) rotateX(4deg) rotateY(${-8 + float}deg)`,
          opacity: interpolate(frame, [0, 8], [0, 1], CLAMP),
        }}
      >
        <div style={{...labelStyle, color: PURPLE, transform: 'translateZ(40px)'}}>
          TAKEDOWN RECORD / 001
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontWeight: 500,
            fontSize: 25,
            lineHeight: 1.6,
            color: CYAN,
            marginTop: 48,
            overflowWrap: 'anywhere',
            transform: 'translateZ(58px)',
          }}
        >
          github / dmca /<br />
          2026-12-22-take-two.md
        </div>
        <div
          style={{
            fontFamily: ANTON,
            fontSize: 72,
            lineHeight: 1,
            color: TEXT,
            marginTop: 42,
            transform: 'translateZ(46px)',
          }}
        >
          DMCA TAKEDOWN
        </div>
        {stampFrame >= 0 ? (
          <div
            style={{
              position: 'absolute',
              right: 34,
              bottom: 42,
              padding: '16px 24px',
              border: `5px solid ${CRIMSON}`,
              color: CRIMSON,
              backgroundColor: 'rgba(7,7,11,0.88)',
              fontFamily: ANTON,
              fontSize: 50,
              letterSpacing: '0.02em',
              transform: `translateZ(96px) rotate(-8deg) scale(${stampScale})`,
              boxShadow: '0 18px 36px rgba(7,7,11,0.72)',
              backfaceVisibility: 'hidden',
              whiteSpace: 'nowrap',
            }}
          >
            ARCHIVED • v0.9.2
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

export const ForkScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const postFrame = frame - 120;
  const enter = spring({
    frame: Math.max(0, postFrame),
    fps,
    config: {damping: 16, stiffness: 170},
  });
  const stampFrame = frame - 180;
  const stampScale =
    stampFrame < 0
      ? 1.6
      : 1.6 -
        0.6 *
          spring({
            frame: stampFrame,
            fps,
            config: {damping: 12, stiffness: 200},
          });

  return (
    <AbsoluteFill style={stageStyle}>
      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 260,
          width: 824,
          boxSizing: 'border-box',
          padding: '18px 26px',
          border: `1px solid ${PURPLE}`,
          backgroundColor: 'rgba(7,7,11,0.90)',
          backdropFilter: 'blur(14px)',
          color: TEXT,
          ...labelStyle,
          fontSize: 21,
          letterSpacing: '0.07em',
          boxShadow: '0 12px 34px rgba(7,7,11,0.66)',
        }}
      >
        <span style={{color: AMBER}}>UNOFFICIAL FORK</span>
        <span style={{color: PURPLE}}> • </span>
        VODKA CONTINUED
      </div>
      {postFrame >= 0 ? (
        <div
          style={{
            ...glassStyle,
            position: 'absolute',
            left: 64,
            top: 390,
            width: 824,
            height: 510,
            boxSizing: 'border-box',
            padding: '44px 46px',
            transform: `translateZ(${-300 + 300 * enter}px) rotateX(6deg) rotateY(${-12 + 6 * enter}deg)`,
            opacity: interpolate(postFrame, [0, 7], [0, 1], CLAMP),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              transform: 'translateZ(52px)',
            }}
          >
            <div
              style={{
                width: 74,
                height: 74,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: PURPLE,
                color: BASE,
                fontFamily: ANTON,
                fontSize: 44,
                border: `2px solid ${CYAN}`,
              }}
            >
              S
            </div>
            <div>
              <div
                style={{
                  fontFamily: JAKARTA,
                  fontWeight: 800,
                  fontSize: 38,
                  color: TEXT,
                }}
              >
                Skuza
              </div>
              <div style={{...labelStyle, color: CYAN, marginTop: 8}}>
                ORIGINAL CREATOR
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: JAKARTA,
              fontWeight: 800,
              fontSize: 53,
              lineHeight: 1.2,
              letterSpacing: '-0.035em',
              color: TEXT,
              marginTop: 54,
              transform: 'translateZ(62px)',
            }}
          >
            “VODKA has been <span style={{color: AMBER}}>discontinued.</span>”
          </div>
          {stampFrame >= 0 ? (
            <div
              style={{
                position: 'absolute',
                right: 30,
                bottom: 34,
                padding: '14px 22px',
                border: `4px solid ${AMBER}`,
                color: AMBER,
                backgroundColor: 'rgba(7,7,11,0.90)',
                fontFamily: ANTON,
                fontSize: 48,
                transform: `translateZ(100px) rotate(-7deg) scale(${stampScale})`,
                boxShadow: '0 16px 34px rgba(7,7,11,0.72)',
                backfaceVisibility: 'hidden',
                whiteSpace: 'nowrap',
              }}
            >
              NOT BY SKUZA
            </div>
          ) : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const pipelineBlocks = ['REAL 01', 'GEN', 'REAL 02', 'GEN', 'REAL 03', 'GEN'];

export const HardwareScene: React.FC = () => {
  const frame = useCurrentFrame();
  const counterProgress = interpolate(frame, [60, 119], [0, 1], {
    easing: Easing.out(Easing.exp),
    ...CLAMP,
  });
  const counter = Math.round(26 * counterProgress);
  const trackX = interpolate(frame, [0, 209], [100, -560], {
    easing: Easing.bezier(0.45, 0, 0.55, 1),
    ...CLAMP,
  });
  const {fps} = useVideoConfig();
  const badgeFrame = frame - 150;
  const badgeScale =
    badgeFrame < 0
      ? 1.25
      : 1 +
        0.25 *
          (1 -
            spring({
              frame: badgeFrame,
              fps,
              config: {damping: 12, stiffness: 190},
            }));

  return (
    <AbsoluteFill style={stageStyle}>
      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 260,
          width: 824,
          fontFamily: ANTON,
          fontSize: 66,
          lineHeight: 1,
          color: CYAN,
          letterSpacing: '0.01em',
          textShadow: '0 10px 28px rgba(7,7,11,0.85)',
        }}
      >
        RTX 5060 <span style={{color: PURPLE}}>•</span> 8GB VRAM
      </div>
      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 378,
          width: 824,
          fontFamily: ANTON,
          fontSize: 142,
          lineHeight: 0.96,
          color: AMBER,
          letterSpacing: '-0.025em',
          textShadow: '0 18px 42px rgba(7,7,11,0.90)',
          transform: 'translateZ(42px)',
        }}
      >
        {counter} <span style={{color: TEXT}}>FPS RAW</span>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 680,
          width: 824,
          height: 270,
          transform: 'rotateX(16deg) rotateY(-6deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 36,
            width: 1380,
            height: 200,
            transform: `translateX(${trackX}px)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {pipelineBlocks.map((block, index) => {
            const generated = block === 'GEN';
            return (
              <div
                key={`${block}-${index}`}
                style={{
                  position: 'absolute',
                  left: index * 234,
                  top: 0,
                  width: 210,
                  height: 190,
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: ANTON,
                  fontSize: generated ? 58 : 39,
                  color: generated ? TEXT : BASE,
                  backgroundColor: generated
                    ? 'rgba(139,92,246,0.32)'
                    : CYAN,
                  backdropFilter: generated ? 'blur(14px)' : undefined,
                  border: generated
                    ? `3px solid ${PURPLE}`
                    : '1px solid rgba(248,250,252,0.28)',
                  boxShadow: generated
                    ? 'inset 0 1px 0 rgba(248,250,252,0.24), 0 0 42px rgba(139,92,246,0.48), 0 20px 38px rgba(7,7,11,0.66)'
                    : '0 20px 38px rgba(7,7,11,0.58)',
                  transform: `translateZ(${generated ? 58 : 26}px)`,
                  backfaceVisibility: 'hidden',
                }}
              >
                {block}
                {index === 3 && badgeFrame >= 0 ? (
                  <div
                    style={{
                      position: 'absolute',
                      left: -8,
                      top: -92,
                      width: 226,
                      padding: '14px 0',
                      textAlign: 'center',
                      fontFamily: JAKARTA,
                      fontWeight: 800,
                      fontSize: 24,
                      color: AMBER,
                      backgroundColor: BASE,
                      border: `2px solid ${AMBER}`,
                      boxShadow: '0 14px 30px rgba(7,7,11,0.72)',
                      transform: `translateZ(90px) scale(${badgeScale})`,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    FAKE FRAME
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SecurityScene: React.FC = () => {
  const frame = useCurrentFrame();
  const globalFrame = frame + 810;
  const {fps} = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: {damping: 16, stiffness: 175},
  });
  const badgeFrame = globalFrame - 909;
  const badgeScale =
    badgeFrame < 0
      ? 1.5
      : 1.5 -
        0.5 *
          spring({
            frame: badgeFrame,
            fps,
            config: {damping: 12, stiffness: 200},
          });
  const passwordSplit = globalFrame === 878 || globalFrame === 879;
  const malwareSplit = globalFrame === 909 || globalFrame === 910;
  const splitShadow = `-7px 0 ${CYAN}, 7px 0 ${CRIMSON}, 0 12px 30px rgba(7,7,11,0.9)`;

  return (
    <AbsoluteFill style={stageStyle}>
      <div
        style={{
          ...glassStyle,
          position: 'absolute',
          left: 64,
          top: 300,
          width: 824,
          height: 610,
          boxSizing: 'border-box',
          padding: '50px 42px',
          textAlign: 'center',
          border: `2px solid ${CRIMSON}`,
          transform: `translateZ(${-300 + 300 * enter}px) rotateX(${12 - 8 * enter}deg) rotateY(${-8 + 6 * enter}deg)`,
          opacity: interpolate(frame, [0, 8], [0, 1], CLAMP),
        }}
      >
        <div
          style={{
            ...labelStyle,
            color: AMBER,
            fontSize: 22,
            lineHeight: 1.5,
            transform: 'translateZ(50px)',
          }}
        >
          SECURITY ALERT
          <br />
          <span style={{color: CRIMSON}}>CREDENTIAL HARVESTER</span>
        </div>
        <div
          style={{
            fontFamily: ANTON,
            fontSize: 90,
            lineHeight: 1.04,
            color: TEXT,
            marginTop: 58,
            transform: 'translateZ(68px)',
          }}
        >
          FAKE MIRRORS
          <br />
          <span
            style={{
              color: CRIMSON,
              textShadow: passwordSplit
                ? splitShadow
                : '0 12px 30px rgba(7,7,11,0.9)',
            }}
          >
            STEAL PASSWORDS
          </span>
        </div>
        <div
          style={{
            width: 90,
            height: 90,
            margin: '54px auto 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: `4px solid ${CRIMSON}`,
            color: CRIMSON,
            fontFamily: ANTON,
            fontSize: 66,
            transform: 'translateZ(80px) rotate(45deg)',
            boxShadow: '0 0 34px rgba(239,68,68,0.28)',
          }}
        >
          <span style={{transform: 'rotate(-45deg)'}}>!</span>
        </div>
      </div>
      {badgeFrame >= 0 ? (
        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 1080,
            width: 824,
            boxSizing: 'border-box',
            padding: '28px 24px',
            textAlign: 'center',
            fontFamily: ANTON,
            fontSize: 56,
            lineHeight: 1,
            color: TEXT,
            backgroundColor: 'rgba(7,7,11,0.92)',
            border: `3px solid ${PURPLE}`,
            boxShadow: '0 24px 54px rgba(7,7,11,0.78)',
            transform: `translateZ(90px) rotate(-3deg) scale(${badgeScale})`,
            backfaceVisibility: 'hidden',
          }}
        >
          FAKE FORKS <span style={{color: PURPLE}}>•</span>{' '}
          <span
            style={{
              color: CRIMSON,
              textShadow: malwareSplit ? splitShadow : undefined,
            }}
          >
            REAL MALWARE
          </span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
