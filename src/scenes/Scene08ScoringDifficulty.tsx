import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS, COLORS, SCENES } from '../config.ts';
import { FONT_MONO, FONT_SANS } from '../fonts.ts';
import { SceneTitle } from '../components/SceneTitle.tsx';
import { SceneTransition } from '../components/SceneTransition.tsx';

const SCORING_ROWS = [
  { label: 'Correct NO', value: '+1 pt', color: COLORS.green },
  { label: 'Correct YES', value: '+2 pts', color: COLORS.green },
  { label: '3-card round', value: '+3 pts', color: COLORS.gold },
  { label: 'Wrong answer', value: '−1 life', color: COLORS.red },
  { label: 'Hint', value: '−1 pt', color: COLORS.gold },
];

const LEVELS = [
  { name: 'Easy', desc: '2 cards, never parallel', color: COLORS.green },
  { name: 'Medium', desc: 'parallel cases', color: COLORS.blue },
  { name: 'Hard', desc: '3 cards', color: COLORS.gold },
];

/**
 * Scene 8 (25s / 750f): Animated scoring table, 3 difficulty badges, 3 hearts, and streak counter.
 */
export const Scene08ScoringDifficulty: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.scoringDifficulty;

  const hudScale = spring({ frame: frame - 420, fps, config: { damping: 14 } });

  return (
    <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.scoringDifficulty}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 1520, marginInline: 'auto', width: '100%' }}>
        <SceneTitle eyebrow="Scoring & Progression" title="Points, Levels, Lives & Streaks" />

        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 34, alignItems: 'start' }}>
          {/* Scoring Table */}
          <div
            style={{
              backgroundColor: COLORS.surface,
              border: `2px solid ${COLORS.border}`,
              borderRadius: 20,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {SCORING_ROWS.map((row, idx) => {
              const delay = 20 + idx * 45;
              const op = interpolate(frame, [delay, delay + 18], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const x = interpolate(frame, [delay, delay + 18], [-24, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              return (
                <div
                  key={row.label}
                  style={{
                    opacity: op,
                    transform: `translateX(${x}px)`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '14px 20px',
                    borderRadius: 12,
                    backgroundColor: COLORS.surfaceLight,
                    border: `1.5px solid ${COLORS.border}`,
                  }}
                >
                  <span style={{ fontFamily: FONT_SANS, fontSize: 25, fontWeight: 700 }}>{row.label}</span>
                  <span style={{ fontFamily: FONT_MONO, fontSize: 25, fontWeight: 700, color: row.color }}>
                    {row.value}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Levels + Lives + Streak */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {LEVELS.map((lvl, idx) => {
                const delay = 240 + idx * 55;
                const pop = spring({ frame: frame - delay, fps, config: { damping: 14 } });
                return (
                  <div
                    key={lvl.name}
                    style={{
                      transform: `scale(${pop})`,
                      opacity: pop,
                      padding: '16px 22px',
                      borderRadius: 14,
                      backgroundColor: COLORS.surface,
                      border: `2px solid ${lvl.color}`,
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontFamily: FONT_SANS, fontSize: 26, fontWeight: 800, color: lvl.color }}>
                      {lvl.name}
                    </span>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 22, color: COLORS.textMuted }}>
                      {lvl.desc}
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                transform: `scale(${hudScale})`,
                opacity: hudScale,
                display: 'flex',
                gap: 18,
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: '18px 22px',
                  borderRadius: 14,
                  backgroundColor: COLORS.surface,
                  border: `2px solid ${COLORS.red}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 16, textTransform: 'uppercase', color: COLORS.textMuted }}>
                  Lives
                </span>
                <span style={{ fontSize: 32, color: COLORS.red, letterSpacing: '0.18em' }}>♥ ♥ ♥</span>
              </div>
              <div
                style={{
                  flex: 1,
                  padding: '18px 22px',
                  borderRadius: 14,
                  backgroundColor: COLORS.surface,
                  border: `2px solid ${COLORS.gold}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <span style={{ fontFamily: FONT_SANS, fontSize: 16, textTransform: 'uppercase', color: COLORS.textMuted }}>
                  Streak
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 30, fontWeight: 700, color: COLORS.gold }}>
                  🔥 4 in a row
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SceneTransition>
  );
};
