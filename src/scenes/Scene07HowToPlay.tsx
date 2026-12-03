import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS, COLORS, SCENES, VECTORS } from '../config.ts';
import { FONT_MONO, FONT_SANS } from '../fonts.ts';
import { addVec, scaleVec } from '../math.ts';
import { SceneTitle } from '../components/SceneTitle.tsx';
import { SceneTransition } from '../components/SceneTransition.tsx';
import { StepList } from '../components/StepList.tsx';
import { VectorCard } from '../components/VectorCard.tsx';

/**
 * Scene 7 (30s / 900f): How to play walkthrough + animated mock UI example.
 * Linear algebra: 2*[-1, 2] + 0*[0, 1] = [-2, 4] === mockGoal.
 */
export const Scene07HowToPlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.howToPlay;

  const yesSelected = frame >= 240;
  const c1Filled = frame >= 360;
  const c2Filled = frame >= 450;
  const checkedCorrect = frame >= 560;

  const proof = addVec(
    scaleVec(VECTORS.mockA, VECTORS.mockC1),
    scaleVec(VECTORS.mockB, VECTORS.mockC2),
  );
  const resultPop = spring({ frame: frame - 560, fps, config: { damping: 12 } });
  const resultOpacity = interpolate(frame, [560, 585], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.howToPlay}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 52, alignItems: 'center' }}>
        {/* Left: StepList */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <SceneTitle eyebrow="Gameplay Loop" title="How to Play a Round" />
          <StepList
            startFrame={20}
            staggerFrames={60}
            steps={[
              { number: '1', text: 'Look at the goal and cards', accent: COLORS.gold },
              { number: '2', text: 'Choose YES or NO', accent: COLORS.blue },
              { number: '3', text: 'If YES, enter c₁ and c₂', accent: COLORS.green },
              { number: '4', text: 'Press Check', accent: COLORS.blue },
            ]}
          />
        </div>

        {/* Right: Animated mock game UI panel */}
        <div
          style={{
            backgroundColor: COLORS.surface,
            border: `2px solid ${COLORS.border}`,
            borderRadius: 22,
            padding: 30,
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            boxShadow: '0 22px 50px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{ display: 'flex', gap: 18, justifyContent: 'center' }}>
            <VectorCard label="goal" vector={VECTORS.mockGoal} variant="gold" />
            <VectorCard
              label="card A"
              vector={VECTORS.mockA}
              variant="blue"
              scalarLabel={c1Filled ? `× ${VECTORS.mockC1}` : undefined}
            />
            <VectorCard
              label="card B"
              vector={VECTORS.mockB}
              variant="blue"
              scalarLabel={c2Filled ? `× ${VECTORS.mockC2}` : undefined}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div
              style={{
                padding: '14px 18px',
                borderRadius: 12,
                textAlign: 'center',
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 800,
                backgroundColor: yesSelected ? COLORS.green : 'rgba(110, 231, 168, 0.12)',
                color: yesSelected ? COLORS.background : COLORS.green,
                border: `2px solid ${COLORS.green}`,
              }}
            >
              YES — In Span
            </div>
            <div
              style={{
                padding: '14px 18px',
                borderRadius: 12,
                textAlign: 'center',
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 700,
                backgroundColor: 'rgba(248, 113, 113, 0.1)',
                color: COLORS.red,
                border: `2px solid rgba(248, 113, 113, 0.4)`,
                opacity: yesSelected ? 0.45 : 1,
              }}
            >
              NO — Outside
            </div>
          </div>

          {/* Scalar inputs + Check */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.1fr', gap: 12, alignItems: 'end' }}>
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                backgroundColor: COLORS.background,
                border: `1.5px solid ${c1Filled ? COLORS.blue : COLORS.border}`,
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 700,
                textAlign: 'center',
              }}
            >
              c₁ = {c1Filled ? VECTORS.mockC1 : '_'}
            </div>
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                backgroundColor: COLORS.background,
                border: `1.5px solid ${c2Filled ? COLORS.blue : COLORS.border}`,
                fontFamily: FONT_MONO,
                fontSize: 22,
                fontWeight: 700,
                textAlign: 'center',
              }}
            >
              c₂ = {c2Filled ? VECTORS.mockC2 : '_'}
            </div>
            <div
              style={{
                padding: '12px 18px',
                borderRadius: 10,
                backgroundColor: COLORS.blue,
                color: COLORS.background,
                fontFamily: FONT_SANS,
                fontSize: 22,
                fontWeight: 800,
                textAlign: 'center',
              }}
            >
              Check
            </div>
          </div>

          {checkedCorrect && (
            <div
              style={{
                opacity: resultOpacity,
                transform: `scale(${resultPop})`,
                padding: '14px 18px',
                borderRadius: 12,
                backgroundColor: 'rgba(110, 231, 168, 0.14)',
                border: `2px solid ${COLORS.green}`,
                fontFamily: FONT_MONO,
                fontSize: 21,
                fontWeight: 700,
                color: COLORS.green,
                textAlign: 'center',
              }}
            >
              ✓ Correct! 2·[-1, 2] + 0·[0, 1] = [{proof[0]}, {proof[1]}]
            </div>
          )}
        </div>
      </div>
    </SceneTransition>
  );
};
