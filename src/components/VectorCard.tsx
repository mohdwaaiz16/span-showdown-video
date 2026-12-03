import React from 'react';
import { COLORS, type Vec2 } from '../config.ts';
import { FONT_MONO, FONT_SANS } from '../fonts.ts';

interface VectorCardProps {
  label: string;
  vector: Vec2;
  variant?: 'blue' | 'gold';
  scalarLabel?: string;
  opacity?: number;
  scale?: number;
}

/**
 * Game-styled vector card: rounded dark container with glowing neon border
 * (blue #5cb8ff for cards a/b, gold #ffc94d for goal) and tall matrix brackets.
 */
export const VectorCard: React.FC<VectorCardProps> = ({
  label,
  vector,
  variant = 'blue',
  scalarLabel,
  opacity = 1,
  scale = 1,
}) => {
  const accent = variant === 'gold' ? COLORS.gold : COLORS.blue;
  const glow =
    variant === 'gold'
      ? '0 0 28px rgba(255, 201, 77, 0.35), inset 0 0 14px rgba(255, 201, 77, 0.12)'
      : '0 0 26px rgba(92, 184, 255, 0.32), inset 0 0 14px rgba(92, 184, 255, 0.1)';

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        backgroundColor: COLORS.surface,
        border: `2.5px solid ${accent}`,
        borderRadius: 18,
        padding: '16px 24px',
        minWidth: 148,
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        boxShadow: glow,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontFamily: FONT_SANS,
          fontSize: 18,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: accent,
        }}
      >
        <span>{label}</span>
        {scalarLabel && (
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 15,
              padding: '2px 9px',
              borderRadius: 999,
              backgroundColor: COLORS.surfaceLight,
              border: `1px solid ${accent}`,
              color: COLORS.textPrimary,
            }}
          >
            {scalarLabel}
          </span>
        )}
      </div>

      <div style={{ display: 'inline-flex', alignItems: 'stretch', gap: 10 }}>
        {/* Left matrix bracket */}
        <span
          style={{
            width: 9,
            borderLeft: `3px solid ${COLORS.textPrimary}`,
            borderTop: `3px solid ${COLORS.textPrimary}`,
            borderBottom: `3px solid ${COLORS.textPrimary}`,
          }}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            fontFamily: FONT_MONO,
            fontSize: 34,
            fontWeight: 700,
            lineHeight: 1.2,
            color: COLORS.textPrimary,
          }}
        >
          <span>{vector[0]}</span>
          <span>{vector[1]}</span>
        </div>
        {/* Right matrix bracket */}
        <span
          style={{
            width: 9,
            borderRight: `3px solid ${COLORS.textPrimary}`,
            borderTop: `3px solid ${COLORS.textPrimary}`,
            borderBottom: `3px solid ${COLORS.textPrimary}`,
          }}
        />
      </div>
    </div>
  );
};
