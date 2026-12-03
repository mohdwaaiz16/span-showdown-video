import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadJetBrainsMono } from '@remotion/google-fonts/JetBrainsMono';

const inter = loadInter('normal', {
  weights: ['400', '600', '700', '800'],
  subsets: ['latin'],
});

const jetbrainsMono = loadJetBrainsMono('normal', {
  weights: ['500', '700'],
  subsets: ['latin'],
});

export const FONT_SANS = inter.fontFamily;
export const FONT_MONO = jetbrainsMono.fontFamily;
