import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

const anton = loadAnton("normal", { weights: ["400"] });
const montserrat = loadMontserrat("normal", { weights: ["700", "800"] });
const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["500", "700"],
});

export const HEADLINE_FONT = anton.fontFamily;
export const BODY_FONT = montserrat.fontFamily;
export const MONO_FONT = jetBrainsMono.fontFamily;
