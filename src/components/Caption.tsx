import React from 'react';
import { COLORS } from '../config.ts';
import { FONT_SANS } from '../fonts.ts';

interface CaptionProps {
  text: string;
}

/**
 * Persistent high-contrast bottom caption bar sized for 1920x1080 readability.
 */
export const Caption: React.FC<CaptionProps> = ({ text }) => {
  return (
    <div
      style={{
        alignSelf: 'center',
        marginTop: 18,
        padding: '13px 28px',
        borderRadius: 14,
        backgroundColor: COLORS.captionBg,
        border: `1.5px solid ${COLORS.border}`,
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.45)',
        fontFamily: FONT_SANS,
        fontSize: 26,
        fontWeight: 600,
        color: COLORS.textPrimary,
        textAlign: 'center',
        letterSpacing: '0.01em',
        maxWidth: 1440,
      }}
    >
      {text}
    </div>
  );
};
