import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import { SCENES } from './config.ts';
import { BackgroundCanvas } from './components/BackgroundCanvas.tsx';
import { Scene01Title } from './scenes/Scene01Title.tsx';
import { Scene02WhatIsProject } from './scenes/Scene02WhatIsProject.tsx';
import { Scene03VectorsScalars } from './scenes/Scene03VectorsScalars.tsx';
import { Scene04LinearCombination } from './scenes/Scene04LinearCombination.tsx';
import { Scene05Span } from './scenes/Scene05Span.tsx';
import { Scene06ParallelCards } from './scenes/Scene06ParallelCards.tsx';
import { Scene07HowToPlay } from './scenes/Scene07HowToPlay.tsx';
import { Scene08ScoringDifficulty } from './scenes/Scene08ScoringDifficulty.tsx';
import { Scene09HelpSystem } from './scenes/Scene09HelpSystem.tsx';
import { Scene10Gameplay } from './scenes/Scene10Gameplay.tsx';
import { Scene11SummaryEnd } from './scenes/Scene11SummaryEnd.tsx';

/**
 * 4 minute 30 second (270s / 8100 frames) Span Showdown explainer composition
 * sequenced back-to-back using Remotion <Series>.
 */
export const SpanShowdownExplainer: React.FC = () => {
  return (
    <AbsoluteFill>
      <BackgroundCanvas />

      <Series>
        <Series.Sequence durationInFrames={SCENES.title.durationInFrames}>
          <Scene01Title />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.whatIsProject.durationInFrames}>
          <Scene02WhatIsProject />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.vectorsScalars.durationInFrames}>
          <Scene03VectorsScalars />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.linearCombination.durationInFrames}>
          <Scene04LinearCombination />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.span.durationInFrames}>
          <Scene05Span />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.parallelCards.durationInFrames}>
          <Scene06ParallelCards />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.howToPlay.durationInFrames}>
          <Scene07HowToPlay />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.scoringDifficulty.durationInFrames}>
          <Scene08ScoringDifficulty />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.helpSystem.durationInFrames}>
          <Scene09HelpSystem />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.gameplay.durationInFrames}>
          <Scene10Gameplay />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.summaryEnd.durationInFrames}>
          <Scene11SummaryEnd />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
