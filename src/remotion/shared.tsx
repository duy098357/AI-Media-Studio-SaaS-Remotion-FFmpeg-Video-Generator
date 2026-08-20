import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { StudioTheme } from "@/lib/themes";
import { getHindiFontFamily } from "./font";

export const INTRO_FRAMES = 75;
export const OUTRO_FRAMES = 72;

export function msToFrames(ms: number, fps: number) {
  return Math.max(1, Math.round((ms / 1000) * fps));
}

export const StudioWatermark: React.FC<{ theme: StudioTheme }> = ({ theme }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 48,
        right: 56,
        display: "flex",
        alignItems: "center",
        gap: 12,
        opacity: 0.92,
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 12,
          background: theme.accent,
          boxShadow: `0 0 24px ${theme.glow}`,
        }}
      />
      <div style={{ color: theme.text, fontSize: 22, fontWeight: 700, letterSpacing: 0.4 }}>
        AI Media Studio
      </div>
    </div>
  );
};

export const AnimatedWaveform: React.FC<{
  theme: StudioTheme;
  bars?: number;
  height?: number;
}> = ({ theme, bars = 64, height = 92 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 4,
        height,
        width: "100%",
      }}
    >
      {Array.from({ length: bars }).map((_, i) => {
        const wave =
          0.35 +
          0.35 * Math.sin(frame / 4.2 + i / 3.1) +
          0.3 * Math.sin(frame / 7.4 + i / 6.8);
        const pulse = 0.55 + 0.45 * Math.abs(Math.sin((frame + i * 3) / (fps / 8)));
        const barHeight = Math.max(8, height * wave * pulse);
        const active = i > bars * 0.18 && i < bars * 0.82;
        return (
          <div
            key={i}
            style={{
              width: 8,
              height: barHeight,
              borderRadius: 999,
              background: active ? theme.accent : theme.muted,
              opacity: active ? 1 : 0.35,
              boxShadow: active ? `0 0 12px ${theme.glow}` : "none",
            }}
          />
        );
      })}
    </div>
  );
};

export const IntroCard: React.FC<{
  theme: StudioTheme;
  kicker: string;
  title: string;
  subtitle: string;
}> = ({ theme, kicker, title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 90 } });
  const fade = interpolate(frame, [0, 12, INTRO_FRAMES - 10, INTRO_FRAMES], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${theme.background}, ${theme.backgroundAlt})`,
        opacity: fade,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: getHindiFontFamily(),
      }}
    >
      <div
        style={{
          transform: `translateY(${(1 - enter) * 40}px) scale(${0.92 + enter * 0.08})`,
          textAlign: "center",
          padding: 48,
        }}
      >
        <div
          style={{
            color: theme.highlight,
            letterSpacing: 6,
            textTransform: "uppercase",
            fontSize: 22,
            marginBottom: 18,
            fontWeight: 700,
          }}
        >
          {kicker}
        </div>
        <div style={{ color: theme.text, fontSize: 86, fontWeight: 800, lineHeight: 1.05 }}>
          {title}
        </div>
        <div style={{ color: theme.muted, fontSize: 32, marginTop: 22 }}>{subtitle}</div>
      </div>
    </AbsoluteFill>
  );
};

export const OutroCard: React.FC<{ theme: StudioTheme; title?: string }> = ({
  theme,
  title = "Created with AI Media Studio",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${theme.background}, ${theme.backgroundAlt})`,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: getHindiFontFamily(),
      }}
    >
      <div style={{ transform: `scale(${0.9 + enter * 0.1})`, textAlign: "center" }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            background: theme.accent,
            margin: "0 auto 28px",
            boxShadow: `0 0 40px ${theme.glow}`,
          }}
        />
        <div style={{ color: theme.text, fontSize: 64, fontWeight: 800 }}>{title}</div>
        <div style={{ color: theme.muted, fontSize: 28, marginTop: 16 }}>
          Lyrics · Podcasts · Training Videos
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SceneBackground: React.FC<{ theme: StudioTheme }> = ({ theme }) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 40) * 40;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${theme.background} 0%, ${theme.backgroundAlt} 55%, ${theme.background} 100%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: theme.accentSoft,
          filter: "blur(40px)",
          left: 180 + drift,
          top: 40,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: theme.glow,
          opacity: 0.25,
          filter: "blur(50px)",
          right: 120 - drift,
          bottom: 80,
        }}
      />
    </AbsoluteFill>
  );
};
