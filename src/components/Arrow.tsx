import React from 'react';
import { type Vec2 } from '../config.ts';
import { FONT_MONO } from '../fonts.ts';
import { DEFAULT_PLANE_METRICS, lerpVec, mathToSvg, type PlaneMetrics } from '../math.ts';

interface ArrowProps {
  from?: Vec2;
  to: Vec2;
  color: string;
  label?: string;
  labelOffset?: { dx: number; dy: number };
  progress?: number;
  dashed?: boolean;
  opacity?: number;
  strokeWidth?: number;
  pulseTip?: boolean;
  pulsePhase?: number;
  showHead?: boolean;
  metrics?: PlaneMetrics;
}

/**
 * Animated vector arrow whose endpoints are computed mathematically from Vec2 coordinates.
 */
export const Arrow: React.FC<ArrowProps> = ({
  from = [0, 0],
  to,
  color,
  label,
  labelOffset,
  progress = 1,
  dashed = false,
  opacity = 1,
  strokeWidth = 4,
  pulseTip = false,
  pulsePhase = 0,
  showHead = true,
  metrics = DEFAULT_PLANE_METRICS,
}) => {
  if (progress <= 0.01) return null;

  const curTip = lerpVec(from, to, progress);
  const pFrom = mathToSvg(from, metrics);
  const pTo = mathToSvg(curTip, metrics);
  const dx = pTo.x - pFrom.x;
  const dy = pTo.y - pFrom.y;
  const len = Math.hypot(dx, dy);

  const offset = labelOffset ?? {
    dx: to[0] - from[0] >= 0 ? 12 : -36,
    dy: to[1] - from[1] >= 0 ? -12 : 24,
  };

  // Compute arrowhead polygon mathematically at pTo
  const angle = Math.atan2(dy, dx);
  const headSize = Math.min(13, Math.max(8, strokeWidth * 2.7));
  const tipPts =
    showHead && len > 6
      ? [
          `${pTo.x},${pTo.y}`,
          `${pTo.x - headSize * Math.cos(angle - Math.PI / 6)},${pTo.y - headSize * Math.sin(angle - Math.PI / 6)}`,
          `${pTo.x - headSize * Math.cos(angle + Math.PI / 6)},${pTo.y - headSize * Math.sin(angle + Math.PI / 6)}`,
        ].join(' ')
      : null;

  return (
    <g opacity={opacity}>
      <line
        x1={pFrom.x}
        y1={pFrom.y}
        x2={pTo.x}
        y2={pTo.y}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '8 6' : undefined}
        strokeLinecap="round"
      />
      {tipPts && <polygon points={tipPts} fill={color} />}
      {pulseTip && progress > 0.9 && (
        <circle
          cx={pTo.x}
          cy={pTo.y}
          r={10 + Math.sin(pulsePhase * 0.2) * 3.5}
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          strokeOpacity={0.85}
        />
      )}
      {label && progress > 0.45 && (
        <text
          x={pTo.x + offset.dx}
          y={pTo.y + offset.dy}
          fill={color}
          fontFamily={FONT_MONO}
          fontSize={19}
          fontWeight={700}
          opacity={Math.min(1, (progress - 0.45) / 0.3)}
        >
          {label}
        </text>
      )}
    </g>
  );
};
