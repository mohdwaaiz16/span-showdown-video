import React, { useId } from 'react';
import { COLORS, VECTORS, type Vec2 } from '../config.ts';
import { FONT_MONO, FONT_SANS } from '../fonts.ts';
import {
  clipLineToBounds,
  DEFAULT_PLANE_METRICS,
  lerpVec,
  mathToSvg,
  type PlaneMetrics,
} from '../math.ts';

interface PlaneProps {
  size?: number;
  bound?: number;
  gridProgress?: number;
  shadePlaneOpacity?: number;
  spanLineDir?: Vec2;
  spanLineProgress?: number;
  spanLineLabel?: string;
  outcomeBadge?: {
    at: Vec2;
    kind: 'check' | 'x';
    opacity: number;
    scale: number;
  };
  flashRing?: {
    at: Vec2;
    color: string;
    progress: number;
  };
  children?: React.ReactNode;
}

/**
 * Reusable animated 2D Cartesian SVG plane (-bound..bound).
 * Accepts <Arrow> and SVG overlays as children using exact math-to-pixel projection.
 */
export const Plane: React.FC<PlaneProps> = ({
  size = DEFAULT_PLANE_METRICS.size,
  bound = VECTORS.planeBound,
  gridProgress = 1,
  shadePlaneOpacity = 0,
  spanLineDir,
  spanLineProgress = 0,
  spanLineLabel,
  outcomeBadge,
  flashRing,
  children,
}) => {
  const uid = useId().replace(/:/g, '');
  const pad = DEFAULT_PLANE_METRICS.pad;
  const metrics: PlaneMetrics = { size, pad, bound };

  const ticks: number[] = [];
  for (let t = -bound; t <= bound; t += 1) {
    if (t !== 0) ticks.push(t);
  }

  const origin = mathToSvg([0, 0], metrics);
  const xStart = mathToSvg([-bound, 0], metrics);
  const xEnd = mathToSvg([bound, 0], metrics);
  const yStart = mathToSvg([0, -bound], metrics);
  const yEnd = mathToSvg([0, bound], metrics);
  const clippedSpanLine = spanLineDir ? clipLineToBounds(spanLineDir, bound) : null;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        backgroundColor: COLORS.surface,
        borderRadius: 22,
        border: `2px solid ${COLORS.border}`,
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
        overflow: 'visible',
        flexShrink: 0,
      }}
    >
      <defs>
        {[COLORS.blue, COLORS.gold, COLORS.green, COLORS.red, COLORS.textMuted].map((hex) => {
          const clean = hex.replace('#', '');
          return (
            <marker
              key={clean}
              id={`${uid}-arrow-${clean}`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill={hex} />
            </marker>
          );
        })}
      </defs>

      {shadePlaneOpacity > 0 && (
        <rect
          x={pad}
          y={pad}
          width={size - 2 * pad}
          height={size - 2 * pad}
          rx={10}
          fill={COLORS.blue}
          fillOpacity={shadePlaneOpacity * 0.22}
          stroke={COLORS.blue}
          strokeOpacity={shadePlaneOpacity * 0.65}
          strokeWidth={2}
          strokeDasharray="8 6"
        />
      )}

      <g opacity={gridProgress}>
        {ticks.map((t) => {
          const vx1 = mathToSvg([t, -bound], metrics);
          const vx2 = mathToSvg([t, bound], metrics);
          const hy1 = mathToSvg([-bound, t], metrics);
          const hy2 = mathToSvg([bound, t], metrics);
          return (
            <g key={t}>
              <line x1={vx1.x} y1={vx1.y} x2={vx2.x} y2={vx2.y} stroke={COLORS.plotGrid} strokeWidth={1} />
              <line x1={hy1.x} y1={hy1.y} x2={hy2.x} y2={hy2.y} stroke={COLORS.plotGrid} strokeWidth={1} />
              {t % 2 === 0 && (
                <>
                  <text
                    x={vx1.x}
                    y={origin.y + 18}
                    textAnchor="middle"
                    fill={COLORS.textMuted}
                    fontFamily={FONT_MONO}
                    fontSize={12}
                  >
                    {t}
                  </text>
                  <text
                    x={origin.x - 10}
                    y={hy1.y + 4}
                    textAnchor="end"
                    fill={COLORS.textMuted}
                    fontFamily={FONT_MONO}
                    fontSize={12}
                  >
                    {t}
                  </text>
                </>
              )}
            </g>
          );
        })}

        <line
          x1={xStart.x}
          y1={xStart.y}
          x2={lerpVec([xStart.x, xStart.y], [xEnd.x, xEnd.y], gridProgress)[0]}
          y2={lerpVec([xStart.x, xStart.y], [xEnd.x, xEnd.y], gridProgress)[1]}
          stroke={COLORS.axis}
          strokeWidth={2}
        />
        <line
          x1={yStart.x}
          y1={yStart.y}
          x2={lerpVec([yStart.x, yStart.y], [yEnd.x, yEnd.y], gridProgress)[0]}
          y2={lerpVec([yStart.x, yStart.y], [yEnd.x, yEnd.y], gridProgress)[1]}
          stroke={COLORS.axis}
          strokeWidth={2}
        />
        <text x={xEnd.x + 12} y={origin.y + 5} fill={COLORS.textMuted} fontFamily={FONT_MONO} fontSize={15} fontWeight={700}>
          x
        </text>
        <text x={origin.x - 5} y={yEnd.y - 12} fill={COLORS.textMuted} fontFamily={FONT_MONO} fontSize={15} fontWeight={700}>
          y
        </text>
        <circle cx={origin.x} cy={origin.y} r={4} fill={COLORS.axis} />
      </g>

      {clippedSpanLine && spanLineProgress > 0 && (() => {
        const p1 = mathToSvg(clippedSpanLine[0], metrics);
        const p2 = mathToSvg(clippedSpanLine[1], metrics);
        const curEnd = lerpVec([p1.x, p1.y], [p2.x, p2.y], spanLineProgress);
        return (
          <g>
            <line
              x1={p1.x}
              y1={p1.y}
              x2={curEnd[0]}
              y2={curEnd[1]}
              stroke={COLORS.gold}
              strokeOpacity={0.22}
              strokeWidth={16}
              strokeLinecap="round"
            />
            <line
              x1={p1.x}
              y1={p1.y}
              x2={curEnd[0]}
              y2={curEnd[1]}
              stroke={COLORS.gold}
              strokeWidth={3}
              strokeDasharray="10 7"
            />
            {spanLineLabel && spanLineProgress > 0.7 && (
              <g opacity={(spanLineProgress - 0.7) / 0.3}>
                <rect
                  x={p2.x - 165}
                  y={p2.y + 16}
                  width={155}
                  height={32}
                  rx={8}
                  fill={COLORS.background}
                  stroke={COLORS.gold}
                  strokeWidth={1.5}
                />
                <text
                  x={p2.x - 88}
                  y={p2.y + 37}
                  textAnchor="middle"
                  fill={COLORS.gold}
                  fontFamily={FONT_MONO}
                  fontSize={15}
                  fontWeight={700}
                >
                  {spanLineLabel}
                </text>
              </g>
            )}
          </g>
        );
      })()}

      {children}

      {flashRing && flashRing.progress > 0 && flashRing.progress < 1 && (() => {
        const pt = mathToSvg(flashRing.at, metrics);
        return (
          <circle
            cx={pt.x}
            cy={pt.y}
            r={12 + flashRing.progress * 38}
            fill="none"
            stroke={flashRing.color}
            strokeWidth={4}
            strokeOpacity={1 - flashRing.progress}
          />
        );
      })()}

      {outcomeBadge && outcomeBadge.opacity > 0 && (() => {
        const pt = mathToSvg(outcomeBadge.at, metrics);
        const isCheck = outcomeBadge.kind === 'check';
        const color = isCheck ? COLORS.green : COLORS.red;
        return (
          <g
            transform={`translate(${pt.x + 26}, ${pt.y - 26}) scale(${outcomeBadge.scale})`}
            opacity={outcomeBadge.opacity}
          >
            <circle cx={0} cy={0} r={20} fill={COLORS.background} stroke={color} strokeWidth={3} />
            <text x={0} y={7} textAnchor="middle" fill={color} fontFamily={FONT_SANS} fontSize={22} fontWeight={800}>
              {isCheck ? '✓' : '✕'}
            </text>
          </g>
        );
      })()}
    </svg>
  );
};
