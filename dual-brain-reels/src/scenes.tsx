import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, Head, Marker, Pop, Scene, Sub, headFont } from "./ui";

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame / 2) * interpolate(frame, [30, 45, 60], [0, 6, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Scene hue={C.pink}>
      <Pop>
        <Sub size={56}>다들 한 번쯤 이런 생각 해 봤죠?</Sub>
      </Pop>
      <Pop delay={8} style={{ marginTop: 40, transform: `rotate(${shake}deg)` }}>
        <Head size={150}>
          AI 쓰면
          <br />
          <Marker delay={20} color={C.pink}>생각을 안 하게</Marker>
          <br />
          될까요?
        </Head>
      </Pop>
    </Scene>
  );
};

export const Book: React.FC = () => {
  const frame = useCurrentFrame();
  const tilt = interpolate(frame, [0, 120], [-8, 4]);
  return (
    <Scene hue={C.yellow}>
      <Pop>
        <Sub size={56}>그래서 이 책을 읽어 봤어요</Sub>
      </Pop>
      <Pop delay={10} style={{ marginTop: 60 }}>
        <Img
          src={staticFile("dual-brain-cover.jpg")}
          style={{
            width: 560,
            margin: "0 auto",
            display: "block",
            borderRadius: 12,
            boxShadow: "0 40px 90px rgba(0,0,0,0.6)",
            transform: `rotate(${tilt}deg)`,
          }}
        />
      </Pop>
      <Pop delay={30} style={{ marginTop: 60 }}>
        <Sub size={46}>이선 몰릭 지음 · AI 시대의 실용적 생존 가이드</Sub>
      </Pop>
    </Scene>
  );
};

export const Alien: React.FC = () => (
  <Scene hue={C.mint}>
    <Pop>
      <Sub size={56}>책에서는 AI를 이렇게 불러요</Sub>
    </Pop>
    <Pop delay={8} style={{ marginTop: 40 }}>
      <Head size={170} color={C.mint}>
        외계 지능
      </Head>
    </Pop>
    <Pop delay={30} style={{ marginTop: 70 }}>
      <Sub size={58} color={C.white}>
        엄청 똑똑하지만
        <br />
        우리와 생각하는 방식이 <Marker delay={45} color={C.pink}>완전히 달라요</Marker>
      </Sub>
    </Pop>
  </Scene>
);

const RULES = [
  ["일단 AI를 불러서", "같이 해 보기"],
  ["마지막 판단은", "내가 하기"],
  ["사람처럼 대하되", "역할은 정해 주기"],
  ["지금 쓰는 AI가", "앞으로 쓸 AI 중 제일 못한 AI"],
];

export const Rules: React.FC = () => (
  <Scene hue={C.pink}>
    <Pop>
      <Head size={100}>
        AI랑 같이 쓰는
        <br />
        <Marker delay={10}>규칙 4개</Marker>
      </Head>
    </Pop>
    <div style={{ marginTop: 70, display: "flex", flexDirection: "column", gap: 30, width: "100%" }}>
      {RULES.map(([a, b], i) => (
        <Pop key={a} delay={25 + i * 28}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 30,
              background: "rgba(255,255,255,0.1)",
              border: "2px solid rgba(255,255,255,0.18)",
              borderRadius: 32,
              padding: "28px 36px",
              textAlign: "left",
            }}
          >
            <div style={{ fontFamily: headFont, fontSize: 90, color: C.yellow, width: 80 }}>{i + 1}</div>
            <div style={{ fontSize: 50, lineHeight: 1.3 }}>
              <span style={{ color: C.dim, fontWeight: 500 }}>{a}</span>
              <br />
              <span style={{ fontWeight: 800 }}>{b}</span>
            </div>
          </div>
        </Pop>
      ))}
    </div>
  </Scene>
);

const Card: React.FC<{ title: string; desc: string; color: string; delay: number }> = ({ title, desc, color, delay }) => (
  <Pop delay={delay} style={{ width: "100%" }}>
    <div
      style={{
        borderRadius: 36,
        padding: "50px 40px",
        background: "rgba(255,255,255,0.08)",
        border: `4px solid ${color}`,
      }}
    >
      <div style={{ fontFamily: headFont, fontSize: 100, color }}>{title}</div>
      <div style={{ marginTop: 16, fontSize: 52, fontWeight: 800 }}>{desc}</div>
    </div>
  </Pop>
);

export const TwoWays: React.FC = () => (
  <Scene hue={C.yellow}>
    <Pop>
      <Sub size={56}>AI와 일하는 방식은 두 가지예요</Sub>
    </Pop>
    <div style={{ marginTop: 60, display: "flex", flexDirection: "column", gap: 40, width: "100%" }}>
      <Card title="켄타우로스" desc="사람 일, AI 일을 나눠서" color={C.yellow} delay={12} />
      <Pop delay={30}>
        <Head size={80} color={C.dim}>
          vs
        </Head>
      </Pop>
      <Card title="사이보그" desc="처음부터 끝까지 섞어서" color={C.mint} delay={40} />
    </div>
    <Pop delay={75} style={{ marginTop: 60 }}>
      <Sub size={50} color={C.white}>
        정답은 없어요.
        <br />
        <Marker delay={90} color={C.pink}>나에게 맞는 방법</Marker>을 찾으면 돼요
      </Sub>
    </Pop>
  </Scene>
);

// 발표자 본인이 쓴 생각 (뜻은 그대로, 문장만 다듬음)
export const MyThought: React.FC = () => (
  <Scene hue={C.mint}>
    <Pop>
      <Sub size={56}>다 읽고 든 생각</Sub>
    </Pop>
    <Pop delay={12} style={{ marginTop: 48 }}>
      <Head size={64}>
        AI는 똑똑하지만
        <br />
        생각하는 방식이 달라
        <br />
        <Marker delay={30} color={C.pink}>엉뚱하게 틀리기도</Marker> 한다
      </Head>
    </Pop>
    <Pop delay={70} style={{ marginTop: 44 }}>
      <Head size={64}>
        어떻게 쓰느냐에 따라
        <br />
        생각을 하는지 안 하는지가 나뉜다
      </Head>
    </Pop>
    <Pop delay={130} style={{ marginTop: 44 }}>
      <Head size={64}>
        그래서 앞으로 <Marker delay={145}>판단은 내가</Marker> 할 거다
      </Head>
    </Pop>
  </Scene>
);

export const Outro: React.FC = () => (
  <Scene hue={C.pink}>
    <Pop>
      <Head size={88}>
        AI에게 <span style={{ color: C.dim }}>맡기지 말고</span>
        <br />
        AI와 <Marker delay={18}>같이 생각해요</Marker>
      </Head>
    </Pop>
    <Pop delay={35} style={{ marginTop: 80 }}>
      <Sub size={46} color={C.mint}>
        #듀얼브레인 #이선몰릭 #AI랑공존 #독서릴스
      </Sub>
    </Pop>
  </Scene>
);
