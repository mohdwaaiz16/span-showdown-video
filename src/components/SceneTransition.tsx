import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { VIDEO_CONFIG } from '../config.ts';
import { Caption } from './Caption.tsx';

interface SceneTransitionProps {
  durationInFrames: number;
  caption: string;
  children: React.ReactNode;
}

/**
 * Enforces 100px safe margins, 15-frame fade/slide entry & exit transitions,
 * and renders the persistent bottom <Caption> in every scene.
 */
export const SceneTransition: React.FC<SceneTransitionProps> = ({
  durationInFrames,
  caption,
  children,
}) => {
  const frame = useCurrentFrame();
  const tFrames = VIDEO_CONFIG.transitionFrames;

  const enterOpacity = interpolate(frame, [0, tFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - tFrames, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );
  const opacity = Math.min(enterOpacity, exitOpacity);

  const enterTranslateY = interpolate(frame, [0, tFrames], [18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslateY = interpolate(
    frame,
    [durationInFrames - tFrames, durationInFrames],
    [0, -14],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );
  const translateY = frame < tFrames ? enterTranslateY : exitTranslateY;

  return (
    <AbsoluteFill
      style={{
        padding: VIDEO_CONFIG.safeMargin,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minHeight: 0,
        }}
      >
        {children}
      </div>
      <Caption text={caption} />
    </AbsoluteFill>
  );
};
