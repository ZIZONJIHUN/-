import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadBlack } from "@remotion/google-fonts/BlackHanSans";
import { loadFont as loadNoto } from "@remotion/google-fonts/NotoSansKR";

export const { fontFamily: headFont } = loadBlack();
export const { fontFamily: bodyFont } = loadNoto("normal", {
  weights: ["500", "800"],
});

export const C = {
  bg1: "#0f1028",
  bg2: "#2a1b5e",
  yellow: "#ffe14d",
  pink: "#ff5fa2",
  mint: "#4df0c2",
  white: "#ffffff",
  dim: "rgba(255,255,255,0.7)",
};

// 화면 아래쪽에서 튀어 오르는 등장 효과
export const usePop = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 12, mass: 0.6 } });
  return {
    opacity: interpolate(frame - delay, [0, 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    transform: `translateY(${(1 - s) * 80}px) scale(${0.85 + s * 0.15})`,
  } as React.CSSProperties;
};

export const Pop: React.FC<{ delay?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({
  delay = 0,
  style,
  children,
}) => {
  const anim = usePop(delay);
  return <div style={{ ...style, ...anim }}>{children}</div>;
};

// 형광펜 밑줄 효과
export const Marker: React.FC<{ delay?: number; color?: string; children: React.ReactNode }> = ({
  delay = 0,
  color = C.yellow,
  children,
}) => {
  const frame = useCurrentFrame();
  const w = interpolate(frame - delay, [0, 12], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <span style={{ position: "relative", display: "inline-block", padding: "0 8px" }}>
      <span
        style={{
          position: "absolute",
          left: 0,
          bottom: "6%",
          height: "38%",
          width: `${w}%`,
          background: color,
          opacity: 0.85,
          borderRadius: 8,
          zIndex: 0,
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </span>
  );
};

// 장면 공통 배경: 움직이는 색 덩어리
export const Scene: React.FC<{ hue?: string; children: React.ReactNode }> = ({ hue = C.pink, children }) => {
  const frame = useCurrentFrame();
  const x = Math.sin(frame / 40) * 120;
  const y = Math.cos(frame / 50) * 160;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${C.bg1} 0%, ${C.bg2} 100%)`,
        fontFamily: bodyFont,
        color: C.white,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: hue,
          filter: "blur(160px)",
          opacity: 0.35,
          left: 300 + x,
          top: 200 + y,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: C.mint,
          filter: "blur(180px)",
          opacity: 0.2,
          left: -200 - x,
          top: 1200 - y,
        }}
      />
      <AbsoluteFill
        style={{
          padding: "200px 90px",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Head: React.FC<{ size?: number; color?: string; children: React.ReactNode }> = ({
  size = 120,
  color = C.white,
  children,
}) => (
  <div style={{ fontFamily: headFont, fontSize: size, lineHeight: 1.2, color, wordBreak: "keep-all" }}>
    {children}
  </div>
);

export const Sub: React.FC<{ size?: number; color?: string; children: React.ReactNode }> = ({
  size = 52,
  color = C.dim,
  children,
}) => (
  <div style={{ fontSize: size, fontWeight: 500, lineHeight: 1.45, color, wordBreak: "keep-all" }}>
    {children}
  </div>
);
