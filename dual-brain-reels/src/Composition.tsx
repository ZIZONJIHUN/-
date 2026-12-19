import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Alien, Book, Hook, MyThought, Outro, Rules, TwoWays } from "./scenes";
import { C } from "./ui";

const T = 12; // 전환 길이(프레임)
const SCENES = [90, 120, 120, 210, 165, 240, 105];
const TOTAL = SCENES.reduce((a, b) => a + b, 0) - T * (SCENES.length - 1);

// 릴스처럼 위쪽에 진행 바
const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <div style={{ position: "absolute", top: 60, left: 60, right: 60, height: 10, borderRadius: 5, background: "rgba(255,255,255,0.2)" }}>
      <div style={{ width: `${(frame / durationInFrames) * 100}%`, height: "100%", borderRadius: 5, background: C.yellow }} />
    </div>
  );
};

export const DualBrainReel: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg1 }}>
    <TransitionSeries>
      <TransitionSeries.Sequence name="Hook" durationInFrames={SCENES[0]}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence name="Book" durationInFrames={SCENES[1]}>
        <Book />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence name="Alien" durationInFrames={SCENES[2]}>
        <Alien />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence name="Rules" durationInFrames={SCENES[3]}>
        <Rules />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence name="TwoWays" durationInFrames={SCENES[4]}>
        <TwoWays />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence name="MyThought" durationInFrames={SCENES[5]}>
        <MyThought />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: T })} />
      <TransitionSeries.Sequence name="Outro" durationInFrames={SCENES[6]}>
        <Outro />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    <ProgressBar />
  </AbsoluteFill>
);

export const MyComposition = () => (
  <Composition
    id="DualBrainReel"
    component={DualBrainReel}
    durationInFrames={TOTAL}
    fps={30}
    width={1080}
    height={1920}
  />
);
