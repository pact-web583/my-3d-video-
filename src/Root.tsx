import { Composition } from "remotion";
import { VodkaShort } from "./VodkaShort";
import {
  VODKA_V3_DURATION_IN_FRAMES,
  VodkaShortV3,
} from "./VodkaShortV3";
import { FPS, VODKA_DURATION_IN_FRAMES } from "./data/timeline";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="VodkaShort"
        component={VodkaShort}
        durationInFrames={VODKA_DURATION_IN_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="VodkaShortV3"
        component={VodkaShortV3}
        durationInFrames={VODKA_V3_DURATION_IN_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
