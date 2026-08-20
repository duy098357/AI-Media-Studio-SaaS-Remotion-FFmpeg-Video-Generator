import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import type { LyricLine } from "@/lib/parseLrc";
import { getTheme, type ThemeId } from "@/lib/themes";
import { getHindiFontFamily } from "./font";
import {
  AnimatedWaveform,
  IntroCard,
  INTRO_FRAMES,
  OutroCard,
  OUTRO_FRAMES,
  SceneBackground,
  StudioWatermark,
} from "./shared";

export type PodcastVideoProps = {
  showName: string;
  episode: string;
  host: string;
  captions: LyricLine[];
  themeId: ThemeId;
};

export const PodcastVideo: React.FC<PodcastVideoProps> = ({
  showName,
  episode,
  host,
  captions,
  themeId,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const theme = getTheme(themeId);
  const fontFamily = getHindiFontFamily();
  const timeMs = (frame / fps) * 1000;
  const outroStart = durationInFrames - OUTRO_FRAMES;

  const caption =
    captions.find((line) => timeMs >= line.startMs && timeMs < line.endMs) ??
    captions[0];

  if (frame < INTRO_FRAMES) {
    return (
      <IntroCard
        theme={theme}
        kicker="Podcast Audiogram"
        title={showName}
        subtitle={episode}
      />
    );
  }

  if (frame >= outroStart) {
    return <OutroCard theme={theme} title="Listen. Watch. Share." />;
  }

  return (
    <AbsoluteFill style={{ fontFamily, background: theme.background }}>
      <SceneBackground theme={theme} />
      <StudioWatermark theme={theme} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <div
          style={{
            width: 280,
            height: 280,
            borderRadius: "50%",
            background: `conic-gradient(from ${frame * 3}deg, ${theme.accent}, ${theme.highlight}, ${theme.accent})`,
            padding: 10,
            boxShadow: `0 0 80px ${theme.glow}`,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background: theme.backgroundAlt,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: theme.text,
              fontSize: 96,
              fontWeight: 800,
            }}
          >
            AI
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <div
            style={{
              color: theme.highlight,
              letterSpacing: 4,
              textTransform: "uppercase",
              fontSize: 18,
              fontWeight: 700,
              marginBottom: 10,
            }}
          >
            {host}
          </div>
          <div style={{ color: theme.text, fontSize: 56, fontWeight: 800 }}>{showName}</div>
          <div style={{ color: theme.muted, fontSize: 28, marginTop: 8 }}>{episode}</div>
        </div>

        <div style={{ width: 980 }}>
          <AnimatedWaveform theme={theme} bars={48} height={110} />
        </div>

        <div
          style={{
            minHeight: 90,
            maxWidth: 1200,
            textAlign: "center",
            color: theme.text,
            fontSize: 42,
            fontWeight: 700,
            background: theme.accentSoft,
            borderRadius: 24,
            padding: "18px 32px",
          }}
        >
          {caption?.text ?? ""}
        </div>
      </div>
    </AbsoluteFill>
  );
};
