import type { Vec2 } from './config.ts';

/**
 * Pure linear algebra and coordinate-plane projection helpers.
 * Every SVG coordinate is computed directly from mathematical vectors.
 */

export interface PlaneMetrics {
  size: number;
  pad: number;
  bound: number;
}

export const DEFAULT_PLANE_METRICS: PlaneMetrics = {
  size: 640,
  pad: 44,
  bound: 6,
};

export function scaleVec(v: Vec2, scalar: number): Vec2 {
  return [v[0] * scalar, v[1] * scalar];
}

export function addVec(u: Vec2, v: Vec2): Vec2 {
  return [u[0] + v[0], u[1] + v[1]];
}

/**
 * 2D determinant det([u, v]) = u_x*v_y - u_y*v_x.
 * Non-zero means linearly independent (spans R^2); zero means parallel/collinear.
 */
export function determinant2D(u: Vec2, v: Vec2): number {
  return u[0] * v[1] - u[1] * v[0];
}

export function lerpVec(from: Vec2, to: Vec2, t: number): Vec2 {
  return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
}

export function mathToSvg(vec: Vec2, metrics: PlaneMetrics = DEFAULT_PLANE_METRICS): { x: number; y: number } {
  const { size, pad, bound } = metrics;
  const pxPerUnit = (size - 2 * pad) / (2 * bound);
  return {
    x: size / 2 + vec[0] * pxPerUnit,
    y: size / 2 - vec[1] * pxPerUnit,
  };
}

export function clipLineToBounds(dir: Vec2, bound: number): [Vec2, Vec2] | null {
  const [dx, dy] = dir;
  if (dx === 0 && dy === 0) return null;

  const hits: Vec2[] = [];
  if (dx !== 0) {
    for (const xEdge of [-bound, bound]) {
      const y = (xEdge / dx) * dy;
      if (Math.abs(y) <= bound + 1e-6) {
        hits.push([xEdge, Math.max(-bound, Math.min(bound, y))]);
      }
    }
  }
  if (dy !== 0) {
    for (const yEdge of [-bound, bound]) {
      const x = (yEdge / dy) * dx;
      if (Math.abs(x) <= bound + 1e-6) {
        hits.push([Math.max(-bound, Math.min(bound, x)), yEdge]);
      }
    }
  }

  let best: [Vec2, Vec2] | null = null;
  let maxDistSq = -1;
  for (let i = 0; i < hits.length; i += 1) {
    for (let j = i + 1; j < hits.length; j += 1) {
      const d = (hits[i][0] - hits[j][0]) ** 2 + (hits[i][1] - hits[j][1]) ** 2;
      if (d > maxDistSq) {
        maxDistSq = d;
        best = [hits[i], hits[j]];
      }
    }
  }
  return best;
}
