import React from 'react';
import { COLORS } from '../config.ts';
import { FONT_SANS } from '../fonts.ts';

interface CalloutProps {
  title: string;
  body?: string;
  accentColor?: string;
  opacity?: number;
}

/**
 * Highlighted callout box for key linear algebra takeaways and rule summaries.
 */
export const Callout: React.FC<CalloutProps> = ({
  title,
  body,
  accentColor = COLORS.blue,
  opacity = 1,
}) => {
  return (
    <div
      style={{
        opacity,
        padding: '20px 26px',
        borderRadius: 16,
        backgroundColor: COLORS.surface,
        border: `2px solid ${accentColor}`,
        boxShadow: `0 0 24px ${accentColor}28`,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <span
        style={{
          fontFamily: FONT_SANS,
          fontSize: 27,
          fontWeight: 700,
          color: COLORS.textPrimary,
        }}
      >
        {title}
      </span>
      {body && (
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 21,
            color: COLORS.textMuted,
            lineHeight: 1.4,
          }}
        >
          {body}
        </span>
      )}
    </div>
  );
};
