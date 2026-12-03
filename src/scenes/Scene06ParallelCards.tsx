import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS, COLORS, SCENES, VECTORS } from '../config.ts';
import { FONT_MONO } from '../fonts.ts';
import { determinant2D } from '../math.ts';
import { Arrow } from '../components/Arrow.tsx';
import { Callout } from '../components/Callout.tsx';
import { Plane } from '../components/Plane.tsx';
import { SceneTitle } from '../components/SceneTitle.tsx';
import { SceneTransition } from '../components/SceneTransition.tsx';
import { VectorCard } from '../components/VectorCard.tsx';

/**
 * Scene 6 (35s / 1050f): Parallel cards edge case (b = -2a).
 * Linear algebra: det([[1, -2], [2, -4]]) = (1)(-4) - (-2)(2) = 0 -> linearly dependent.
 * Their span is only the 1D line y = 2x:
 *  - Example 1: goal [3, -1] lies OFF the line -> NO (red X)
 *  - Example 2: goal [-1, -2] lies ON the line -> YES (green check, -1*a + 0*b)
 */
export const Scene06ParallelCards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.parallelCards;

  const det = determinant2D(VECTORS.parallelA, VECTORS.parallelB);

  const lineProg = interpolate(frame, [60, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Part 1 (frames 180..540): off-line goal [3, -1] -> red X
  const noGoalOpacity = interpolate(frame, [180, 220, 520, 560], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const xScale = spring({ frame: frame - 260, fps, config: { damping: 12 } });
  const xOpacity = interpolate(frame, [255, 280, 520, 560], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Part 2 (frames 560..end): on-line goal [-1, -2] -> green check
  const yesGoalOpacity = interpolate(frame, [570, 610], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const checkScale = spring({ frame: frame - 660, fps, config: { damping: 12 } });
  const checkOpacity = interpolate(frame, [655, 680], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const showYesExample = frame >= 560;

  return (
    <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.parallelCards}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 56 }}>
        <Plane
          size={640}
          spanLineDir={VECTORS.parallelA}
          spanLineProgress={lineProg}
          spanLineLabel="span = a line"
          outcomeBadge={
            showYesExample
              ? { at: VECTORS.parallelGoalYes, kind: 'check', opacity: checkOpacity, scale: checkScale }
              : { at: VECTORS.parallelGoalNo, kind: 'x', opacity: xOpacity, scale: xScale }
          }
        >
          <Arrow to={VECTORS.parallelA} color={COLORS.blue} label="a [1, 2]" strokeWidth={4.5} />
          <Arrow to={VECTORS.parallelB} color={COLORS.blue} label="b = -2a" labelOffset={{ dx: 14, dy: 16 }} strokeWidth={4.5} />

          <Arrow
            to={VECTORS.parallelGoalNo}
            color={COLORS.gold}
            label="goal [3, -1]"
            labelOffset={{ dx: 12, dy: 24 }}
            opacity={noGoalOpacity}
            pulseTip
            pulsePhase={frame}
          />
          <Arrow
            to={VECTORS.parallelGoalYes}
            color={COLORS.green}
            label="goal [-1, -2]"
            labelOffset={{ dx: 14, dy: -16 }}
            opacity={yesGoalOpacity}
            pulseTip
            pulsePhase={frame}
          />
        </Plane>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <SceneTitle
            eyebrow="Linearly Dependent"
            title="Parallel Cards Span Only a Line"
            accentColor={showYesExample ? COLORS.green : COLORS.red}
          />

          <div style={{ display: 'flex', gap: 16 }}>
            <VectorCard label="card a" vector={VECTORS.parallelA} variant="blue" />
            <VectorCard label="card b" vector={VECTORS.parallelB} variant="blue" scalarLabel="-2a" />
            <VectorCard
              label="goal"
              vector={showYesExample ? VECTORS.parallelGoalYes : VECTORS.parallelGoalNo}
              variant="gold"
            />
          </div>

          <div
            style={{
              padding: '14px 20px',
              borderRadius: 12,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${COLORS.border}`,
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.gold,
            }}
          >
            det [[1, -2], [2, -4]] = (1)(-4) - (-2)(2) = {det}
          </div>

          {!showYesExample ? (
            <Callout
              title="Goal [3, -1] is off the line → NO ✕"
              body="Because det = 0, a and b are linearly dependent and cannot leave the line y = 2x."
              accentColor={COLORS.red}
              opacity={noGoalOpacity}
            />
          ) : (
            <Callout
              title="Goal [-1, -2] is ON the line → YES ✓"
              body={`Parallel cards can still work! Here ${VECTORS.parallelYesC1}·[1, 2] + ${VECTORS.parallelYesC2}·[-2, -4] = [-1, -2].`}
              accentColor={COLORS.green}
              opacity={yesGoalOpacity}
            />
          )}
        </div>
      </div>
    </SceneTransition>
  );
};
