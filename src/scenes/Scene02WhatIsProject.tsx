import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS, COLORS, SCENES } from '../config.ts';
import { FONT_SANS } from '../fonts.ts';
import { Callout } from '../components/Callout.tsx';
import { SceneTitle } from '../components/SceneTitle.tsx';
import { SceneTransition } from '../components/SceneTransition.tsx';

const CONCEPTS = [
  {
    key: 'vectors',
    label: 'Vectors',
    desc: 'Directions & lengths built from x and y steps',
    color: COLORS.blue,
    delay: 60,
    icon: (
      <svg width={56} height={56} viewBox="0 0 56 56">
        <line x1={10} y1={46} x2={44} y2={12} stroke={COLORS.blue} strokeWidth={4} strokeLinecap="round" />
        <polygon points="46,10 33,14 42,23" fill={COLORS.blue} />
      </svg>
    ),
  },
  {
    key: 'span',
    label: 'Span',
    desc: 'Every point reachable by combining your cards',
    color: COLORS.gold,
    delay: 190,
    icon: (
      <svg width={56} height={56} viewBox="0 0 56 56">
        <rect x={8} y={8} width={40} height={40} rx={8} fill="rgba(255, 201, 77, 0.2)" stroke={COLORS.gold} strokeWidth={2.5} strokeDasharray="5 4" />
        <circle cx={28} cy={28} r={5} fill={COLORS.gold} />
      </svg>
    ),
  },
  {
    key: 'independence',
    label: 'Linear Independence',
    desc: 'Cards pointing in genuinely new directions',
    color: COLORS.green,
    delay: 320,
    icon: (
      <svg width={56} height={56} viewBox="0 0 56 56">
        <line x1={12} y1={44} x2={44} y2={36} stroke={COLORS.green} strokeWidth={3.5} strokeLinecap="round" />
        <line x1={12} y1={44} x2={22} y2={12} stroke={COLORS.blue} strokeWidth={3.5} strokeLinecap="round" />
      </svg>
    ),
  },
];

/**
 * Scene 2 (20s / 600f): Introduces the project premise and animates the 3 core concepts
 * ("vectors", "span", "linear independence") with custom SVG icons.
 */
export const Scene02WhatIsProject: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.whatIsProject;

  const introOpacity = interpolate(frame, [10, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.whatIsProject}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 36, maxWidth: 1480, marginInline: 'auto', width: '100%' }}>
        <SceneTitle eyebrow="What is Span Showdown?" title="Turn Abstract Matrix Math Into a Card Duel" />

        <Callout
          title="A card game that teaches vectors, span and linear independence"
          body="Instead of memorizing formulas, players see and test how vector combinations reach targets."
          opacity={introOpacity}
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
          {CONCEPTS.map((item) => {
            const pop = spring({ frame: frame - item.delay, fps, config: { damping: 14 } });
            const opacity = interpolate(frame, [item.delay, item.delay + 18], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={item.key}
                style={{
                  opacity,
                  transform: `scale(${pop})`,
                  backgroundColor: COLORS.surface,
                  border: `2px solid ${item.color}`,
                  borderRadius: 20,
                  padding: '28px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                  boxShadow: `0 0 26px ${item.color}26`,
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 16,
                    backgroundColor: COLORS.surfaceLight,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: `1.5px solid ${item.color}`,
                  }}
                >
                  {item.icon}
                </div>
                <h3 style={{ margin: 0, fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: item.color }}>
                  {item.label}
                </h3>
                <p style={{ margin: 0, fontFamily: FONT_SANS, fontSize: 22, color: COLORS.textMuted, lineHeight: 1.4 }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </SceneTransition>
  );
};
