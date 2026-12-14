import React from 'react';
import { Composition, Sequence } from 'remotion';
import { Bros99StudioIntro } from './Bros99StudioIntro';
import { UghGameIntro } from './UghGameIntro';

export const FullIntroSequence: React.FC = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={180}>
        <Bros99StudioIntro />
      </Sequence>
      <Sequence from={180} durationInFrames={210}>
        <UghGameIntro />
      </Sequence>
    </>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Bros99StudioIntro"
        component={Bros99StudioIntro}
        durationInFrames={180}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="UghGameIntro"
        component={UghGameIntro}
        durationInFrames={210}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="FullIntro"
        component={FullIntroSequence}
        durationInFrames={390}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
