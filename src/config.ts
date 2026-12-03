/**
 * Single source of truth for the 4m 30s (270s / 8100 frames) Span Showdown explainer.
 * All timings, vectors, scalars, colors, captions, and the gameplay video swap flag live here.
 */

export type Vec2 = readonly [number, number];

export const VIDEO_CONFIG = {
  id: 'SpanShowdownExplainer',
  width: 1920,
  height: 1080,
  fps: 30,
  totalSeconds: 270,
  totalFrames: 270 * 30, // 8100 frames
  safeMargin: 100,
  transitionFrames: 15,
  // Flip this flag to `true` after placing your recording at public/gameplay.mp4
  useRecordedGameplay: false,
  gameplayVideoFile: 'gameplay.mp4',
} as const;

export const COLORS = {
  background: '#0a1020',
  surface: '#111a33',
  surfaceLight: '#172342',
  border: '#25355e',
  gridLine: 'rgba(92, 184, 255, 0.08)',
  plotGrid: 'rgba(148, 163, 184, 0.2)',
  axis: '#7c90b5',
  blue: '#5cb8ff',
  gold: '#ffc94d',
  green: '#6ee7a8',
  red: '#f87171',
  textPrimary: '#ffffff',
  textMuted: '#9db0d1',
  captionBg: 'rgba(10, 16, 32, 0.9)',
} as const;

/**
 * Exact scene durations in seconds (total = 270s = 8100 frames at 30 fps).
 */
export const SCENE_DURATIONS_SEC = {
  title: 10,
  whatIsProject: 20,
  vectorsScalars: 30,
  linearCombination: 40,
  span: 30,
  parallelCards: 35,
  howToPlay: 30,
  scoringDifficulty: 25,
  helpSystem: 20,
  gameplay: 15,
  summaryEnd: 15,
} as const;

export type SceneKey = keyof typeof SCENE_DURATIONS_SEC;

export interface SceneTiming {
  startSecond: number;
  endSecond: number;
  startFrame: number;
  endFrame: number;
  durationInFrames: number;
}

const buildScenes = (): Record<SceneKey, SceneTiming> => {
  let secCursor = 0;
  const entries = (Object.keys(SCENE_DURATIONS_SEC) as SceneKey[]).map((key) => {
    const durSec = SCENE_DURATIONS_SEC[key];
    const startSecond = secCursor;
    const endSecond = secCursor + durSec;
    secCursor = endSecond;
    const startFrame = startSecond * VIDEO_CONFIG.fps;
    const endFrame = endSecond * VIDEO_CONFIG.fps;
    return [
      key,
      {
        startSecond,
        endSecond,
        startFrame,
        endFrame,
        durationInFrames: endFrame - startFrame,
      },
    ];
  });
  return Object.fromEntries(entries) as Record<SceneKey, SceneTiming>;
};

export const SCENES = buildScenes();

/**
 * Mathematical vector and scalar constants used across all scenes.
 * Arrow positions are always computed from these numbers — never hand-positioned.
 */
export const VECTORS = {
  planeBound: 6,

  // Scene 3: Vectors and scalars
  unitExample: [2, 1] as Vec2,
  scalarDemos: [
    { scalar: 2, tag: 'stretch', label: '2v', color: COLORS.blue },
    { scalar: 0.5, tag: 'shrink', label: '0.5v', color: COLORS.green },
    { scalar: -1, tag: 'flip', label: '-v', color: COLORS.gold },
  ] as const,

  // Scene 4 & 5: Linear combination & Span
  a: [1, 2] as Vec2,
  b: [2, 0] as Vec2,
  c1: 2,
  c2: 1.5,
  goalReachable: [5, 4] as Vec2, // 2*[1,2] + 1.5*[2,0] = [5,4]

  // Scene 6: Parallel cards (b = -2 * a)
  parallelA: [1, 2] as Vec2,
  parallelB: [-2, -4] as Vec2,
  parallelGoalNo: [3, -1] as Vec2, // Off y = 2x -> NO
  parallelGoalYes: [-1, -2] as Vec2, // On y = 2x -> YES (-1*a + 0*b)
  parallelYesC1: -1,
  parallelYesC2: 0,

  // Scene 7: How to play mock UI round (2*[-1,2] + 0*[0,1] = [-2,4])
  mockA: [-1, 2] as Vec2,
  mockB: [0, 1] as Vec2,
  mockGoal: [-2, 4] as Vec2,
  mockC1: 2,
  mockC2: 0,
} as const;

export const CAPTIONS: Record<SceneKey, string> = {
  title: 'Math Project',
  whatIsProject: 'A card game that teaches vectors, span, and linear independence.',
  vectorsScalars: 'A vector has x and y steps; scalars stretch, shrink, or flip it.',
  linearCombination: 'A linear combination: scale each card, then add them tip-to-tail.',
  span: 'The span is every point you can reach — two non-parallel vectors span the whole plane.',
  parallelCards: 'Parallel cards are linearly dependent and span only a line — off-line is NO, on-line is YES.',
  howToPlay: 'Look at the goal and cards, choose YES or NO, enter scalars, and press Check.',
  scoringDifficulty: 'Earn +1 to +3 points per round across 3 levels while protecting your 3 lives.',
  helpSystem: 'Learn as you play with How to Play, Tutorial, Glossary, and staged Hints.',
  gameplay: 'Drop a screen recording into public/gameplay.mp4 and toggle useRecordedGameplay in config.ts.',
  summaryEnd: 'Linear combinations, span, and independence — play now at span-showdown.vercel.app.',
};

export const GAME_URL = 'span-showdown.vercel.app';
