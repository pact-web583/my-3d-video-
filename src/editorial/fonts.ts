import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

const anton = loadAnton();
const montserrat = loadMontserrat("normal", { weights: ["700", "800"] });

export const HEADLINE_FONT = anton.fontFamily;
export const BODY_FONT = montserrat.fontFamily;
