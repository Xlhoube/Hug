import React from 'react';
import { Composition, Sequence } from 'remotion';
import { Bros99StudioIntro } from './Bros99StudioIntro';
import { UghGameIntro } from './UghGameIntro';

export const FullIntroSequence: React.FC = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={90}>
        <Bros99StudioIntro />
      </Sequence>
      <Sequence from={90} durationInFrames={105}>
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
        durationInFrames={90}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="UghGameIntro"
        component={UghGameIntro}
        durationInFrames={105}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id="FullIntro"
        component={FullIntroSequence}
        durationInFrames={195}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
