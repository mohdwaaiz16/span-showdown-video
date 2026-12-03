import React from 'react';
import { Composition } from 'remotion';
import { VIDEO_CONFIG } from './config.ts';
import { SpanShowdownExplainer } from './Video.tsx';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={VIDEO_CONFIG.id}
      component={SpanShowdownExplainer}
      durationInFrames={VIDEO_CONFIG.totalFrames}
      fps={VIDEO_CONFIG.fps}
      width={VIDEO_CONFIG.width}
      height={VIDEO_CONFIG.height}
    />
  );
};
