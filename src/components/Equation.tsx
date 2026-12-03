import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { COLORS } from '../config.ts';
import { FONT_MONO } from '../fonts.ts';

export interface EquationLine {
  text: string;
  atFrame: number;
  accentColor?: string;
  highlight?: boolean;
}

interface EquationProps {
  lines: readonly EquationLine[];
}

/**
 * Line-by-line animated monospace mathematical equation builder.
 */
export const Equation: React.FC<EquationProps> = ({ lines }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {lines.map((line, idx) => {
        const opacity = interpolate(frame, [line.atFrame, line.atFrame + 20], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const translateY = interpolate(frame, [line.atFrame, line.atFrame + 20], [12, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const borderColor = line.accentColor ?? COLORS.border;
        return (
          <div
            key={idx}
            style={{
              opacity,
              transform: `translateY(${translateY}px)`,
              padding: '18px 24px',
              borderRadius: 14,
              backgroundColor: line.highlight ? 'rgba(110, 231, 168, 0.12)' : COLORS.surface,
              border: `2px solid ${borderColor}`,
              fontFamily: FONT_MONO,
              fontSize: 29,
              fontWeight: 700,
              color: line.accentColor ?? COLORS.textPrimary,
              boxShadow: line.highlight ? `0 0 26px ${borderColor}33` : undefined,
            }}
          >
            {line.text}
          </div>
        );
      })}
    </div>
  );
};
