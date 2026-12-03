import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS, COLORS, GAME_URL, SCENES } from '../config.ts';
import { FONT_MONO, FONT_SANS } from '../fonts.ts';
import { SceneTransition } from '../components/SceneTransition.tsx';

const TAKEAWAYS = [
  { label: 'Linear combinations', color: COLORS.blue },
  { label: 'Span', color: COLORS.gold },
  { label: 'Independence', color: COLORS.green },
];

/**
 * Scene 11 (15s / 450f): Three core linear algebra takeaways + Play it now CTA.
 */
export const Scene11SummaryEnd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.summaryEnd;

  const ctaScale = spring({ frame: frame - 165, fps, config: { damping: 14 } });
  const ctaOpacity = interpolate(frame, [160, 190], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.summaryEnd}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 36 }}>
        {/* 3 Key Takeaways */}
        <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', justifyContent: 'center' }}>
          {TAKEAWAYS.map((item, idx) => {
            const delay = 14 + idx * 36;
            const pop = spring({ frame: frame - delay, fps, config: { damping: 14 } });
            return (
              <div
                key={item.label}
                style={{
                  transform: `scale(${pop})`,
                  opacity: pop,
                  padding: '18px 34px',
                  borderRadius: 16,
                  backgroundColor: COLORS.surface,
                  border: `2px solid ${item.color}`,
                  fontFamily: FONT_SANS,
                  fontSize: 32,
                  fontWeight: 800,
                  color: item.color,
                  boxShadow: `0 0 24px ${item.color}28`,
                }}
              >
                {item.label}
              </div>
            );
          })}
        </div>

        {/* Final Play CTA */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `scale(${ctaScale})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <h2 style={{ margin: 0, fontFamily: FONT_SANS, fontSize: 68, fontWeight: 800, color: COLORS.textPrimary }}>
            Play it now
          </h2>

          <div
            style={{
              padding: '22px 50px',
              borderRadius: 20,
              background: `linear-gradient(120deg, ${COLORS.blue}, ${COLORS.gold})`,
              color: COLORS.background,
              fontFamily: FONT_MONO,
              fontSize: 46,
              fontWeight: 700,
              boxShadow: '0 0 42px rgba(92, 184, 255, 0.45), 0 0 60px rgba(255, 201, 77, 0.3)',
            }}
          >
            {GAME_URL}
          </div>

          <p style={{ margin: 0, fontFamily: FONT_SANS, fontSize: 28, fontWeight: 600, color: COLORS.textMuted }}>
            Built with React
          </p>
        </div>
      </div>
    </SceneTransition>
  );
};
