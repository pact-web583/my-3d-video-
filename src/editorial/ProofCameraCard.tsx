import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BONE_CREAM, BONE_TAN, SLATE_DARK } from "./palette";

export type ProofTarget = {
  x: number;
  y: number;
  width?: number;
  height?: number;
};

type Highlight = {
  at: number;
  target: ProofTarget;
  color: string;
};

type ProofCameraCardProps = {
  source: string;
  sourceWidth: number;
  sourceHeight: number;
  from: number;
  to: number;
  top: number;
  targetFrom: ProofTarget;
  targetTo?: ProofTarget;
  panStart: number;
  panEnd: number;
  highlights: Highlight[];
  cropRatio?: number;
  imageWidth?: number;
  pushFrame?: number;
};

const cameraEase = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const ProofCameraCard = ({
  source,
  sourceWidth,
  sourceHeight,
  from,
  to,
  top,
  targetFrom,
  targetTo = targetFrom,
  panStart,
  panEnd,
  highlights,
  cropRatio = 1,
  imageWidth = 900,
  pushFrame,
}: ProofCameraCardProps) => {
  const frame = useCurrentFrame();
  const { fps, width: compositionWidth } = useVideoConfig();

  if (frame < from || frame >= to) {
    return null;
  }

  const localFrame = frame - from;
  const duration = to - from;
  const entrance = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 170 },
  });
  const opacity = interpolate(
    localFrame,
    [0, 3, duration - 9, duration],
    [0, 1, 1, 0],
    { ...clamp, easing: cameraEase },
  );
  const rotateX = interpolate(entrance, [0, 1], [15, 0], clamp);
  const rotateY = interpolate(entrance, [0, 1], [-11, 0], clamp);
  const entranceScale = 0.84 + entrance * 0.16;
  const zoomIn = interpolate(localFrame, [0, 10], [1, 1.65], {
    ...clamp,
    easing: cameraEase,
  });
  const exitScale = interpolate(
    localFrame,
    [duration - 12, duration],
    [1, 0.9],
    { ...clamp, easing: cameraEase },
  );
  const microPush = pushFrame
    ? interpolate(
        frame,
        [pushFrame, pushFrame + 3, pushFrame + 9],
        [1, 1.1, 1],
        { ...clamp, easing: cameraEase },
      )
    : 1;
  const cameraScale = zoomIn * exitScale * microPush;
  const zoomProgress = (zoomIn - 1) / 0.65;
  const targetX = interpolate(
    frame,
    [panStart, panEnd],
    [targetFrom.x, targetTo.x],
    { ...clamp, easing: cameraEase },
  );
  const targetY = interpolate(
    frame,
    [panStart, panEnd],
    [targetFrom.y, targetTo.y],
    { ...clamp, easing: cameraEase },
  );
  const imageHeight = (imageWidth * sourceHeight) / sourceWidth;
  const viewportHeight = imageHeight * cropRatio;
  const panX = ((50 - targetX) / 100) * imageWidth * zoomProgress;
  const panY =
    ((cropRatio * 50 - targetY) / 100) * imageHeight * zoomProgress;
  const cardWidth = imageWidth + 60;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: (compositionWidth - cardWidth) / 2,
        width: cardWidth,
        padding: 28,
        boxSizing: "border-box",
        backgroundColor: BONE_CREAM,
        border: `2px solid ${BONE_TAN}`,
        boxShadow: `18px 26px 0 rgba(26, 38, 48, 0.38), 0 14px 34px rgba(26, 38, 48, 0.46)`,
        opacity,
        transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${entranceScale})`,
        transformOrigin: "50% 50%",
      }}
    >
      <div
        style={{
          position: "relative",
          width: imageWidth,
          height: viewportHeight,
          overflow: "hidden",
          backgroundColor: SLATE_DARK,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: imageWidth,
            height: imageHeight,
            transformOrigin: `${targetX}% ${targetY}%`,
            transform: `translate(${panX}px, ${panY}px) scale(${cameraScale})`,
          }}
        >
          <Img
            src={staticFile(source)}
            style={{ width: imageWidth, height: imageHeight, display: "block" }}
          />
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              overflow: "visible",
            }}
          >
            {highlights.map((highlight, index) => {
              const draw = interpolate(
                frame,
                [highlight.at, highlight.at + 12],
                [0, 1],
                { ...clamp, easing: cameraEase },
              );
              const halfWidth = (highlight.target.width ?? 24) / 2;
              const y =
                highlight.target.y + (highlight.target.height ?? 20) / 2;
              return (
                <path
                  key={index}
                  d={`M ${highlight.target.x - halfWidth} ${y} L ${highlight.target.x + halfWidth} ${y}`}
                  pathLength={1}
                  fill="none"
                  stroke={highlight.color}
                  strokeWidth={5}
                  vectorEffect="non-scaling-stroke"
                  strokeLinecap="round"
                  strokeDasharray={1}
                  strokeDashoffset={1 - draw}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
