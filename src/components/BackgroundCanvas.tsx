import React from 'react';
import { AbsoluteFill } from 'remotion';
import { COLORS } from '../config.ts';
import { FONT_SANS } from '../fonts.ts';

/**
 * Persistent deep-navy (#0a1020) canvas with subtle cyan grid lines and soft radial center glow.
 */
export const BackgroundCanvas: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        fontFamily: FONT_SANS,
        color: COLORS.textPrimary,
        backgroundImage: [
          'radial-gradient(circle at 50% 48%, rgba(92, 184, 255, 0.14), rgba(255, 201, 77, 0.04) 38%, transparent 72%)',
          `linear-gradient(to right, ${COLORS.gridLine} 1px, transparent 1px)`,
          `linear-gradient(to bottom, ${COLORS.gridLine} 1px, transparent 1px)`,
        ].join(', '),
        backgroundSize: '100% 100%, 48px 48px, 48px 48px',
      }}
    />
  );
};
