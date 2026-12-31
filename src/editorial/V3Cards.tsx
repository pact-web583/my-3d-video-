import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, HEADLINE_FONT, MONO_FONT } from "./fonts";
import {
  AMBER,
  HAIRLINE,
  ICE_WHITE,
  OBSIDIAN,
  STEEL,
  VIOLET,
} from "./palette";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const entrance = (frame: number) =>
  interpolate(frame, [0, 10], [0, 1], { ...clamp, easing: ease });

const drift = (frame: number, duration: number) =>
  interpolate(frame, [0, duration - 1], [1, 1.03], {
    ...clamp,
    easing: ease,
  });

const SweepText = ({
  children,
  progress,
}: {
  children: string;
  progress: number;
}) => (
  <span
    style={{
      position: "relative",
      display: "inline-block",
      whiteSpace: "nowrap",
    }}
  >
    <span
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: VIOLET,
        transform: `scaleX(${progress})`,
        transformOrigin: "0% 50%",
      }}
    />
    <span style={{ position: "relative" }}>{children}</span>
  </span>
);

export const DmcaTerminalCard = () => {
  const frame = useCurrentFrame();
  const entry = entrance(frame);
  const sweep = interpolate(frame, [185 - 167, 205 - 167], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const status = interpolate(frame, [240 - 167, 250 - 167], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const archived = frame >= 240 - 167;

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        top: 400,
        width: 824,
        height: "auto",
        boxSizing: "border-box",
        borderRadius: 18,
        backgroundColor: OBSIDIAN,
        border: `1.5px solid ${HAIRLINE}`,
        padding: "32px 36px",
        boxShadow:
          "0 0 40px rgba(139, 92, 246, 0.22), 0 24px 60px rgba(0, 0, 0, 0.65)",
        opacity: entry,
        transform: `translateY(${(1 - entry) * 34}px) scale(${drift(frame, 178)})`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
          color: STEEL,
          fontFamily: MONO_FONT,
          fontWeight: 700,
          fontSize: 22,
        }}
      >
        <span>github / dmca / 2026-12-22-take-two.md</span>
        <span
          style={{
            flex: "0 0 auto",
            padding: "6px 14px",
            backgroundColor: AMBER,
            color: OBSIDIAN,
            fontFamily: BODY_FONT,
            fontWeight: 800,
            fontSize: 20,
          }}
        >
          DMCA TAKEDOWN
        </span>
      </div>
      <div
        style={{
          marginTop: 28,
          color: ICE_WHITE,
          fontFamily: BODY_FONT,
          fontWeight: 700,
          fontSize: 40,
          lineHeight: 1.35,
        }}
      >
        GitHub disabled the entire fork network of{" "}
        <SweepText progress={sweep}>2,441 repositories</SweepText>
      </div>
      <div
        style={{
          marginTop: 24,
          padding: "14px 20px",
          backgroundColor: "rgba(17, 24, 39, 0.95)",
          border: archived
            ? "1px solid rgba(245, 158, 11, 0.45)"
            : `1px solid ${HAIRLINE}`,
          borderRadius: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: archived ? "space-between" : "flex-start",
          color: archived ? ICE_WHITE : STEEL,
          fontFamily: MONO_FONT,
          fontWeight: 700,
          fontSize: 24,
          opacity: archived ? 0.65 + status * 0.35 : 0.72,
          transform: `translateY(${archived ? (1 - status) * 12 : 0}px)`,
        }}
      >
        {archived ? (
          <>
            <span>SKUZA • v0.9.2</span>
            <span style={{ color: AMBER }}>ARCHIVED</span>
          </>
        ) : (
          <span>STATUS: PENDING ARCHIVE</span>
        )}
      </div>
    </div>
  );
};

export const XPostCard = () => {
  const frame = useCurrentFrame();
  const entry = entrance(frame);
  const sweep = interpolate(frame, [498 - 480, 515 - 480], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const stamp = interpolate(frame, [545 - 480, 555 - 480], [0, 1], {
    ...clamp,
    easing: ease,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        top: 420,
        width: 824,
        height: "auto",
        boxSizing: "border-box",
        borderRadius: 20,
        backgroundColor: OBSIDIAN,
        border: "1.5px solid rgba(248, 250, 252, 0.18)",
        padding: "32px 36px",
        paddingBottom: 88,
        opacity: entry,
        transform: `translateY(${(1 - entry) * 34}px) scale(${drift(frame, 133)})`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            backgroundColor: VIOLET,
            color: ICE_WHITE,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: BODY_FONT,
            fontWeight: 800,
            fontSize: 32,
          }}
        >
          S
        </div>
        <div>
          <div
            style={{
              color: ICE_WHITE,
              fontFamily: BODY_FONT,
              fontWeight: 800,
              fontSize: 34,
            }}
          >
            Skuza
          </div>
          <div
            style={{
              color: STEEL,
              fontFamily: MONO_FONT,
              fontWeight: 500,
              fontSize: 24,
            }}
          >
            @skuza • Dec 24
          </div>
        </div>
      </div>
      <div
        style={{
          marginTop: 28,
          color: ICE_WHITE,
          fontFamily: BODY_FONT,
          fontWeight: 700,
          fontSize: 40,
          lineHeight: 1.38,
        }}
      >
        VODKA has been <SweepText progress={sweep}>discontinued</SweepText>. I
        will no longer be developing, maintaining or distributing the project.
      </div>
      <div
        style={{
          position: "absolute",
          right: 28,
          bottom: 28,
          padding: "12px 24px",
          backgroundColor: OBSIDIAN,
          border: `2.5px solid ${AMBER}`,
          borderRadius: 10,
          color: AMBER,
          fontFamily: HEADLINE_FONT,
          fontSize: 34,
          opacity: stamp,
          transform: `scale(${0.82 + stamp * 0.18})`,
        }}
      >
        NOT BY SKUZA
      </div>
    </div>
  );
};

export const SecurityAlertModal = () => {
  const frame = useCurrentFrame();
  const entry = entrance(frame);
  const sweep = interpolate(frame, [848 - 830, 865 - 830], [0, 1], {
    ...clamp,
    easing: ease,
  });
  const exit = interpolate(frame, [62, 72], [0, 1], {
    ...clamp,
    easing: ease,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        top: 440,
        width: 824,
        height: "auto",
        boxSizing: "border-box",
        borderRadius: 18,
        backgroundColor: "rgba(13, 17, 23, 0.94)",
        border: "1.5px solid rgba(245, 158, 11, 0.55)",
        borderTop: `6px solid ${AMBER}`,
        padding: "32px 36px",
        opacity: entry * (1 - exit),
        transform: `translateY(${(1 - entry) * 30 - exit * 24}px) scale(${drift(frame, 73)})`,
      }}
    >
      <div
        style={{
          color: AMBER,
          fontFamily: MONO_FONT,
          fontWeight: 700,
          fontSize: 24,
        }}
      >
        SECURITY ALERT • UNVERIFIED FORK
      </div>
      <div
        style={{
          marginTop: 28,
          color: ICE_WHITE,
          fontFamily: BODY_FONT,
          fontWeight: 800,
          fontSize: 46,
        }}
      >
        FAKE MIRRORS ARE
      </div>
      <div
        style={{
          marginTop: 14,
          color: ICE_WHITE,
          fontFamily: HEADLINE_FONT,
          fontSize: 64,
          lineHeight: 1.08,
        }}
      >
        <SweepText progress={sweep}>STEALING PASSWORDS</SweepText>
      </div>
      <div
        style={{
          marginTop: 28,
          paddingTop: 18,
          borderTop: `1px solid ${HAIRLINE}`,
          color: STEEL,
          fontFamily: MONO_FONT,
          fontWeight: 500,
          fontSize: 20,
          lineHeight: 1.4,
        }}
      >
        VECTOR: CREDENTIAL HARVESTER • UNVERIFIED BINARY
      </div>
    </div>
  );
};
