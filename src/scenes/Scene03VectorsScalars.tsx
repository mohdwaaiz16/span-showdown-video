import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS, COLORS, SCENES, VECTORS, type Vec2 } from '../config.ts';
import { FONT_MONO, FONT_SANS } from '../fonts.ts';
import { scaleVec } from '../math.ts';
import { Arrow } from '../components/Arrow.tsx';
import { Plane } from '../components/Plane.tsx';
import { SceneTitle } from '../components/SceneTitle.tsx';
import { SceneTransition } from '../components/SceneTransition.tsx';
import { VectorCard } from '../components/VectorCard.tsx';

/**
 * Scene 3 (30s / 900f): Vectors and scalars.
 * Linear algebra: v = [2, 1] moves +2 right and +1 up. Multiplying by scalar c
 * produces c*v = [2c, c], stretching (|c|>1), shrinking (0<|c|<1), or flipping (c<0).
 */
export const Scene03VectorsScalars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.vectorsScalars;

  const v = VECTORS.unitExample; // [2, 1]
  const vXOnly: Vec2 = [v[0], 0];

  const vProg = spring({ frame: frame - 20, fps, config: { damping: 16 } });
  const compXProg = interpolate(frame, [90, 150], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const compYProg = interpolate(frame, [155, 210], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Scalar multiples appear one at a time: 2v (stretch), 0.5v (shrink), -v (flip)
  const demoStarts = [270, 440, 610];

  return (
    <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.vectorsScalars}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 60 }}>
        <Plane size={640}>
          {/* Component dashed path: right by 2, then up by 1 */}
          <Arrow from={[0, 0]} to={vXOnly} color={COLORS.textMuted} dashed strokeWidth={2.5} progress={compXProg} showHead={false} label={compXProg > 0.6 ? '+2 right' : undefined} labelOffset={{ dx: -50, dy: 24 }} />
          <Arrow from={vXOnly} to={v} color={COLORS.textMuted} dashed strokeWidth={2.5} progress={compYProg} showHead={false} label={compYProg > 0.6 ? '+1 up' : undefined} labelOffset={{ dx: 12, dy: 12 }} />

          {/* Base vector v = [2, 1] */}
          <Arrow to={v} color={COLORS.blue} label="v [2, 1]" progress={vProg} strokeWidth={4.5} />

          {/* Scalar multiples 2v, 0.5v, -v */}
          {VECTORS.scalarDemos.map((demo, idx) => {
            const start = demoStarts[idx];
            const prog = spring({ frame: frame - start, fps, config: { damping: 15 } });
            const scaled = scaleVec(v, demo.scalar);
            return (
              <Arrow
                key={demo.label}
                to={scaled}
                color={demo.color}
                label={`${demo.label} (${demo.tag})`}
                labelOffset={
                  demo.scalar < 0
                    ? { dx: -155, dy: 26 }
                    : demo.scalar < 1
                      ? { dx: 14, dy: 24 }
                      : { dx: 12, dy: -14 }
                }
                progress={prog}
                strokeWidth={4}
                opacity={0.95}
              />
            );
          })}
        </Plane>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <SceneTitle eyebrow="Building Blocks" title="Vectors & Scalar Multiples" />

          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <VectorCard label="vector v" vector={v} variant="blue" />
            <p style={{ margin: 0, fontFamily: FONT_SANS, fontSize: 23, color: COLORS.textMuted, lineHeight: 1.45 }}>
              A vector encodes a horizontal step (<strong>x = {v[0]}</strong>) and vertical step (<strong>y = {v[1]}</strong>).
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {VECTORS.scalarDemos.map((demo, idx) => {
              const start = demoStarts[idx];
              const opacity = interpolate(frame, [start, start + 24], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const scaled = scaleVec(v, demo.scalar);
              return (
                <div
                  key={demo.label}
                  style={{
                    opacity,
                    padding: '15px 22px',
                    borderRadius: 14,
                    backgroundColor: COLORS.surface,
                    border: `2px solid ${demo.color}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontFamily: FONT_MONO, fontSize: 25, fontWeight: 700, color: demo.color }}>
                    {demo.scalar} · [2, 1] = [{scaled[0]}, {scaled[1]}]
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 20,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: demo.color,
                    }}
                  >
                    {demo.tag}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneTransition>
  );
};
