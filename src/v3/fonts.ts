import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadPlusJakartaSans} from '@remotion/google-fonts/PlusJakartaSans';
import {loadFont as loadJetBrainsMono} from '@remotion/google-fonts/JetBrainsMono';

export const {fontFamily: ANTON} = loadAnton('normal', {
  weights: ['400'],
  subsets: ['latin'],
});

export const {fontFamily: JAKARTA} = loadPlusJakartaSans('normal', {
  weights: ['700', '800'],
  subsets: ['latin'],
});

export const {fontFamily: MONO} = loadJetBrainsMono('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});
