import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS, COLORS, SCENES } from '../config.ts';
import { FONT_SANS } from '../fonts.ts';
import { SceneTitle } from '../components/SceneTitle.tsx';
import { SceneTransition } from '../components/SceneTransition.tsx';

const HELP_CARDS = [
  {
    icon: '?',
    title: 'How to Play',
    desc: 'First-visit walkthrough, round flow, and scoring table.',
    color: COLORS.blue,
  },
  {
    icon: '🎓',
    title: 'Tutorial',
    desc: '3 guided rounds (YES, NO, and parallel vectors) with live tooltips.',
    color: COLORS.green,
  },
  {
    icon: '📖',
    title: 'Glossary',
    desc: 'Vector, scalar, linear combination, span, and independence.',
    color: COLORS.gold,
  },
  {
    icon: '💡',
    title: 'Hints & Worked Solutions',
    desc: 'Staged hints (−1 pt) plus full step-by-step working after mistakes.',
    color: COLORS.red,
  },
];

/**
 * Scene 9 (20s / 600f): Highlights the 4-part built-in Help System.
 */
export const Scene09HelpSystem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.helpSystem;

  return (
    <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.helpSystem}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 34, maxWidth: 1480, marginInline: 'auto', width: '100%' }}>
        <SceneTitle eyebrow="Built-In Learning Tools" title="Designed to Teach While You Play" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
          {HELP_CARDS.map((card, idx) => {
            const delay = 25 + idx * 75;
            const pop = spring({ frame: frame - delay, fps, config: { damping: 13 } });
            return (
              <div
                key={card.title}
                style={{
                  transform: `scale(${pop})`,
                  opacity: pop,
                  backgroundColor: COLORS.surface,
                  border: `2px solid ${card.color}`,
                  borderRadius: 20,
                  padding: '26px 28px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 20,
                  boxShadow: `0 0 24px ${card.color}24`,
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 14,
                    backgroundColor: COLORS.surfaceLight,
                    border: `2px solid ${card.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_SANS,
                    fontSize: 28,
                    fontWeight: 800,
                    color: card.color,
                    flexShrink: 0,
                  }}
                >
                  {card.icon}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <h3 style={{ margin: 0, fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: card.color }}>
                    {card.title}
                  </h3>
                  <p style={{ margin: 0, fontFamily: FONT_SANS, fontSize: 21, color: COLORS.textMuted, lineHeight: 1.4 }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneTransition>
  );
};
