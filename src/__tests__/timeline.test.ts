import test from 'node:test';
import assert from 'node:assert/strict';
import { COLORS, SCENES, SCENE_DURATIONS_SEC, VECTORS, VIDEO_CONFIG } from '../config.ts';
import {
  addVec,
  clipLineToBounds,
  determinant2D,
  lerpVec,
  mathToSvg,
  scaleVec,
} from '../math.ts';

test('video config matches 1920x1080 @ 30fps, 270 seconds (8100 frames)', () => {
  assert.equal(VIDEO_CONFIG.width, 1920);
  assert.equal(VIDEO_CONFIG.height, 1080);
  assert.equal(VIDEO_CONFIG.fps, 30);
  assert.equal(VIDEO_CONFIG.totalSeconds, 270);
  assert.equal(VIDEO_CONFIG.totalFrames, 8100);
  assert.equal(VIDEO_CONFIG.safeMargin, 100);
  assert.equal(VIDEO_CONFIG.transitionFrames, 15);
});

test('all 11 scenes are contiguous with zero overlap and sum to 270s (8100 frames)', () => {
  const keys = Object.keys(SCENE_DURATIONS_SEC) as Array<keyof typeof SCENES>;
  assert.equal(keys.length, 11);

  let cursor = 0;
  for (const key of keys) {
    const scene = SCENES[key];
    assert.equal(scene.startFrame, cursor, `Scene "${key}" startFrame mismatch`);
    assert.ok(scene.durationInFrames > 0);
    assert.equal(scene.endFrame, scene.startFrame + scene.durationInFrames);
    cursor = scene.endFrame;
  }
  assert.equal(cursor, VIDEO_CONFIG.totalFrames);
});

test('all scene vector equations hold exactly', () => {
  // Scene 3: 2v, 0.5v, -v
  assert.deepEqual(scaleVec(VECTORS.unitExample, 2), [4, 2]);
  assert.deepEqual(scaleVec(VECTORS.unitExample, 0.5), [1, 0.5]);
  assert.deepEqual(scaleVec(VECTORS.unitExample, -1), [-2, -1]);

  // Scene 4: 2*[1,2] + 1.5*[2,0] = [5,4]
  assert.deepEqual(
    addVec(scaleVec(VECTORS.a, VECTORS.c1), scaleVec(VECTORS.b, VECTORS.c2)),
    VECTORS.goalReachable,
  );
  assert.notEqual(determinant2D(VECTORS.a, VECTORS.b), 0);

  // Scene 6: parallel vectors (det = 0), off-line [3, -1], on-line [-1, -2]
  assert.equal(determinant2D(VECTORS.parallelA, VECTORS.parallelB), 0);
  assert.notEqual(determinant2D(VECTORS.parallelA, VECTORS.parallelGoalNo), 0);
  assert.equal(determinant2D(VECTORS.parallelA, VECTORS.parallelGoalYes), 0);
  assert.deepEqual(
    addVec(
      scaleVec(VECTORS.parallelA, VECTORS.parallelYesC1),
      scaleVec(VECTORS.parallelB, VECTORS.parallelYesC2),
    ),
    VECTORS.parallelGoalYes,
  );

  // Scene 7: mock round 2*[-1, 2] + 0*[0, 1] = [-2, 4]
  assert.deepEqual(
    addVec(scaleVec(VECTORS.mockA, VECTORS.mockC1), scaleVec(VECTORS.mockB, VECTORS.mockC2)),
    VECTORS.mockGoal,
  );
});

test('mathToSvg and clipLineToBounds project coordinates accurately', () => {
  const origin = mathToSvg([0, 0]);
  assert.equal(origin.x, 320);
  assert.equal(origin.y, 320);
  assert.deepEqual(lerpVec([0, 0], [4, -2], 0.5), [2, -1]);

  const clipped = clipLineToBounds(VECTORS.parallelA, 6);
  assert.ok(clipped !== null && clipped.length === 2);
});

test('palette matches game visual spec', () => {
  assert.equal(COLORS.background, '#0a1020');
  assert.equal(COLORS.blue, '#5cb8ff');
  assert.equal(COLORS.gold, '#ffc94d');
  assert.equal(COLORS.green, '#6ee7a8');
  assert.equal(COLORS.red, '#f87171');
});
