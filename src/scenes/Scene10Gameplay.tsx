import React from 'react';
import { spring, staticFile, useCurrentFrame, useVideoConfig, Video } from 'remotion';
import { CAPTIONS, COLORS, SCENES, VIDEO_CONFIG } from '../config.ts';
import { FONT_MONO, FONT_SANS } from '../fonts.ts';
import { SceneTransition } from '../components/SceneTransition.tsx';

/**
 * Scene 10 (15s / 450f): 16:9 gameplay recording slot.
 * Toggle `VIDEO_CONFIG.useRecordedGameplay = true` in src/config.ts after saving
 * your screen recording at `public/gameplay.mp4` to swap cleanly to <Video>.
 */
export const Scene10Gameplay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { durationInFrames } = SCENES.gameplay;

  const scale = spring({ frame: frame - 8, fps, config: { damping: 15 } });

  return (
    <SceneTransition durationInFrames={durationInFrames} caption={CAPTIONS.gameplay}>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <div
          style={{
            width: '100%',
            maxWidth: 1240,
            aspectRatio: '16 / 9',
            borderRadius: 24,
            border: VIDEO_CONFIG.useRecordedGameplay ? `2.5px solid ${COLORS.blue}` : `3px dashed ${COLORS.blue}`,
            backgroundColor: COLORS.surface,
            boxShadow: '0 0 36px rgba(92, 184, 255, 0.2)',
            transform: `scale(${scale})`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            overflow: 'hidden',
          }}
        >
          {VIDEO_CONFIG.useRecordedGameplay ? (
            <Video
              src={staticFile(VIDEO_CONFIG.gameplayVideoFile)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <>
              <span style={{ fontFamily: FONT_SANS, fontSize: 38, fontWeight: 700, color: COLORS.textPrimary }}>
                Insert gameplay screen recording here
              </span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 22, color: COLORS.textMuted }}>
                public/{VIDEO_CONFIG.gameplayVideoFile} • set useRecordedGameplay: true in config.ts
              </span>
            </>
          )}
        </div>
      </div>
    </SceneTransition>
  );
};
