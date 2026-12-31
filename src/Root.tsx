import { Composition } from "remotion";
import { VodkaShort } from "./VodkaShort";
import { FPS, VODKA_DURATION_IN_FRAMES } from "./data/timeline";

export const RemotionRoot = () => {
  return (
    <Composition
      id="VodkaShort"
      component={VodkaShort}
      durationInFrames={VODKA_DURATION_IN_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
