import React from 'react';
import { COLORS } from '../config.ts';
import { FONT_SANS } from '../fonts.ts';

interface SceneTitleProps {
  eyebrow: string;
  title: string;
  accentColor?: string;
}

/**
 * Reusable eyebrow + headline lockup matching the dark navy Span Showdown visual style.
 */
export const SceneTitle: React.FC<SceneTitleProps> = ({
  eyebrow,
  title,
  accentColor = COLORS.blue,
}) => {
  return (
    <div>
      <p
        style={{
          margin: '0 0 8px',
          fontFamily: FONT_SANS,
          fontSize: 19,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: accentColor,
        }}
      >
        {eyebrow}
      </p>
      <h2
        style={{
          margin: 0,
          fontFamily: FONT_SANS,
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.15,
          color: COLORS.textPrimary,
        }}
      >
        {title}
      </h2>
    </div>
  );
};
