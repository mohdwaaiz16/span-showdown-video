import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CAPTIONS, COLORS, SCENES, VECTORS, type Vec2 } from '../config.ts';
import { addVec, DEFAULT_PLANE_METRICS, determinant2D, mathToSvg, scaleVec } from '../math.ts';
import { Arrow } from '../components/Arrow.tsx';
import { Callout } from '../components/Callout.tsx';
import { Plane } from '../components/Plane.tsx';
import { SceneTitle } from '../components/SceneTitle.tsx';
import { SceneTransition } from '../components/SceneTransition.tsx';

// Generate reachable lattice points c1*a + c2*b mathematically inside [-6, 6]^2
const REACHABLE_DOTS: Vec2[] = [];
for (let c1 = -2.5; c1 <= 2.5; c1 += 0.5) {
  for (let c2 = -2.5; c2 <= 2.5; c2 += 0.5) {
    if (c1 === 0 && c2 === 0) continue;
    const pt = addVec(scaleVec(VECTORS.a, c1), scaleVec(VECTORS.b, c2));
    if (Math.abs(pt[0]) <= 5.5 && Math.abs(pt[1]) <= 5.5) {
      REACHABLE_DOTS.push(pt);
    }
  }
}

/**
 * Scene 5 (30s / 900f): Span visualization.
 * Linear algebra: Because det([a, b]) !== 0, linear combinations cover R^2 densely;
 * here animated dots populate the plane before shading the full 2D subspace.
 */
export const Scene05Span: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.span;

  const det = determinant2D(VECTORS.a, VECTORS.b);
  const shadeOpacity = interpolate(frame, [420, 600], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const calloutOpacity = interpolate(frame, [260, 320], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.span}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 60 }}>
        <Plane size={640} shadePlaneOpacity={shadeOpacity}>
          {/* Animated dots from many tip-to-tail combinations filling the plane */}
          {REACHABLE_DOTS.map((pt, idx) => {
            const delay = 40 + (idx % 30) * 12;
            const s = spring({ frame: frame - delay, fps, config: { damping: 14 } });
            const svgPt = mathToSvg(pt, DEFAULT_PLANE_METRICS);
            return (
              <circle
                key={idx}
                cx={svgPt.x}
                cy={svgPt.y}
                r={5 * s}
                fill={COLORS.gold}
                fillOpacity={0.78}
              />
            );
          })}

          <Arrow to={VECTORS.a} color={COLORS.blue} label="a" strokeWidth={4.5} />
          <Arrow to={VECTORS.b} color={COLORS.blue} label="b" labelOffset={{ dx: 10, dy: 24 }} strokeWidth={4.5} />
        </Plane>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 26 }}>
          <SceneTitle eyebrow="Reachable Space" title="The span is every point you can reach" />

          <Callout
            title="Two non-parallel vectors span the whole plane"
            body={`Since a and b point in different directions (det = ${det} ≠ 0), any target [x, y] in 2D space can be built from c₁·a + c₂·b.`}
            accentColor={COLORS.gold}
            opacity={calloutOpacity}
          />
        </div>
      </div>
    </SceneTransition>
  );
};
