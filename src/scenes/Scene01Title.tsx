import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS, COLORS, SCENES } from '../config.ts';
import { FONT_SANS } from '../fonts.ts';
import { SceneTransition } from '../components/SceneTransition.tsx';

const DRIFTING_ARROWS = [
  { x: 190, y: 210, angle: -28, length: 150, color: COLORS.blue, speed: 0.7 },
  { x: 1480, y: 190, angle: 22, length: 170, color: COLORS.gold, speed: -0.6 },
  { x: 290, y: 740, angle: 18, length: 155, color: COLORS.blue, speed: 0.5 },
  { x: 1540, y: 720, angle: -34, length: 140, color: COLORS.green, speed: -0.8 },
  { x: 960, y: 145, angle: 10, length: 115, color: COLORS.blue, speed: 0.45 },
];

/**
 * Scene 1 (10s / 300f): Title screen with gradient logo, subtitle, and drifting arrows.
 */
export const Scene01Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.title;

  const titleScale = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 120 } });
  const subOpacity = interpolate(frame, [28, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subY = interpolate(frame, [28, 52], [22, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {DRIFTING_ARROWS.map((item, idx) => {
          const dx = Math.sin((frame + idx * 25) * 0.025) * 20 * item.speed;
          const dy = Math.cos((frame + idx * 18) * 0.02) * 16 * item.speed;
          const rad = (item.angle * Math.PI) / 180;
          const x2 = item.length * Math.cos(rad);
          const y2 = item.length * Math.sin(rad);
          return (
            <g key={idx} transform={`translate(${item.x + dx}, ${item.y + dy})`} opacity={0.18}>
              <line x1={0} y1={0} x2={x2} y2={y2} stroke={item.color} strokeWidth={4} strokeLinecap="round" />
              <circle cx={x2} cy={y2} r={6} fill={item.color} />
            </g>
          );
        })}
      </svg>

      <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.title}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 24 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: FONT_SANS,
              fontSize: 126,
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              transform: `scale(${titleScale})`,
              backgroundImage: `linear-gradient(110deg, ${COLORS.blue} 15%, ${COLORS.gold} 88%)`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 0 36px rgba(92, 184, 255, 0.25))',
            }}
          >
            Span Showdown
          </h1>
          <p
            style={{
              margin: 0,
              fontFamily: FONT_SANS,
              fontSize: 42,
              fontWeight: 600,
              color: COLORS.textMuted,
              opacity: subOpacity,
              transform: `translateY(${subY}px)`,
            }}
          >
            A Linear Algebra Card Game
          </p>
        </div>
      </SceneTransition>
    </AbsoluteFill>
  );
};
