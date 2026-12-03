import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS, COLORS, SCENES, VECTORS } from '../config.ts';
import { addVec, lerpVec, scaleVec } from '../math.ts';
import { Arrow } from '../components/Arrow.tsx';
import { Equation } from '../components/Equation.tsx';
import { Plane } from '../components/Plane.tsx';
import { SceneTitle } from '../components/SceneTitle.tsx';
import { SceneTransition } from '../components/SceneTransition.tsx';

/**
 * Scene 4 (40s / 1200f): Linear combination c1*a + c2*b = goal.
 * Linear algebra: 2*[1, 2] + 1.5*[2, 0] = [2, 4] + [3, 0] = [5, 4] === goal.
 */
export const Scene04LinearCombination: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.linearCombination;

  const scaledA = scaleVec(VECTORS.a, VECTORS.c1); // [2, 4]
  const scaledB = scaleVec(VECTORS.b, VECTORS.c2); // [3, 0]
  const combined = addVec(scaledA, scaledB); // [5, 4]

  const stretchA = interpolate(frame, [60, 240], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const currentTipA = lerpVec(VECTORS.a, scaledA, stretchA);

  const stretchB = interpolate(frame, [300, 470], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shiftB = interpolate(frame, [500, 700], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const curLenB = lerpVec(VECTORS.b, scaledB, stretchB);
  const curFromB = lerpVec([0, 0], scaledA, shiftB);
  const curToB = addVec(curFromB, curLenB);

  const flashProg = interpolate(frame, [740, 860], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const checkScale = spring({ frame: frame - 750, fps, config: { damping: 12 } });
  const checkOpacity = interpolate(frame, [745, 775], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.linearCombination}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 60 }}>
        <Plane
          size={640}
          flashRing={{ at: combined, color: COLORS.green, progress: flashProg }}
          outcomeBadge={{ at: combined, kind: 'check', opacity: checkOpacity, scale: checkScale }}
        >
          <Arrow to={VECTORS.a} color={COLORS.blue} dashed opacity={0.3} strokeWidth={2.5} />
          <Arrow to={VECTORS.b} color={COLORS.blue} dashed opacity={0.3} strokeWidth={2.5} />
          <Arrow
            to={VECTORS.goalReachable}
            color={COLORS.gold}
            label="goal [5, 4]"
            labelOffset={{ dx: 12, dy: 24 }}
            opacity={0.85}
            pulseTip
            pulsePhase={frame}
          />
          <Arrow
            to={currentTipA}
            color={COLORS.blue}
            label={stretchA > 0.2 ? `c₁ = ${VECTORS.c1} (2a)` : 'a'}
            labelOffset={{ dx: -140, dy: -16 }}
            strokeWidth={5}
          />
          <Arrow
            from={curFromB}
            to={curToB}
            color={COLORS.green}
            label={stretchB > 0.2 ? `c₂ = ${VECTORS.c2} (1.5b)` : 'b'}
            labelOffset={{ dx: -85, dy: -18 }}
            strokeWidth={5}
          />
        </Plane>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 26 }}>
          <SceneTitle eyebrow="Linear Combination" title="Scale the Cards, Then Add Tip-to-Tail" accentColor={COLORS.green} />

          <Equation
            lines={[
              { text: 'c₁·a + c₂·b = goal', atFrame: 20, accentColor: COLORS.border },
              {
                text: `${VECTORS.c1}·[${VECTORS.a[0]}, ${VECTORS.a[1]}] + ${VECTORS.c2}·[${VECTORS.b[0]}, ${VECTORS.b[1]}]`,
                atFrame: 300,
                accentColor: COLORS.blue,
              },
              {
                text: `[${scaledA[0]}, ${scaledA[1]}] + [${scaledB[0]}, ${scaledB[1]}] = [${combined[0]}, ${combined[1]}] ✓`,
                atFrame: 730,
                accentColor: COLORS.green,
                highlight: true,
              },
            ]}
          />
        </div>
      </div>
    </SceneTransition>
  );
};
