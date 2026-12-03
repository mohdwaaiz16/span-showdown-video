import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS } from '../config.ts';
import { FONT_MONO, FONT_SANS } from '../fonts.ts';

export interface StepItem {
  number: string;
  text: string;
  accent?: string;
}

interface StepListProps {
  steps: readonly StepItem[];
  startFrame?: number;
  staggerFrames?: number;
}

/**
 * Animated numbered step list that slides each item in sequentially.
 */
export const StepList: React.FC<StepListProps> = ({
  steps,
  startFrame = 15,
  staggerFrames = 32,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {steps.map((step, idx) => {
        const delay = startFrame + idx * staggerFrames;
        const slide = spring({ frame: frame - delay, fps, config: { damping: 15 } });
        const opacity = interpolate(frame, [delay, delay + 14], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const translateX = interpolate(slide, [0, 1], [-40, 0]);
        const accent = step.accent ?? COLORS.blue;

        return (
          <div
            key={step.number}
            style={{
              opacity,
              transform: `translateX(${translateX}px)`,
              backgroundColor: COLORS.surface,
              border: `2px solid ${accent}`,
              borderRadius: 16,
              padding: '18px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              boxShadow: `0 0 20px ${accent}22`,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 700,
                color: accent,
                minWidth: 42,
              }}
            >
              {step.number}
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 26,
                fontWeight: 700,
                color: COLORS.textPrimary,
              }}
            >
              {step.text}
            </span>
          </div>
        );
      })}
    </div>
  );
};
