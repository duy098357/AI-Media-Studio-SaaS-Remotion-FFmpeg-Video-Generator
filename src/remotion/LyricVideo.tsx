import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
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

export type LyricVideoProps = {
  title: string;
  artist: string;
  lyrics: LyricLine[];
  themeId: ThemeId;
};

export const LyricVideo: React.FC<LyricVideoProps> = ({
  title,
  artist,
  lyrics,
  themeId,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const theme = getTheme(themeId);
  const fontFamily = getHindiFontFamily();
  const timeMs = (frame / fps) * 1000;
  const outroStart = durationInFrames - OUTRO_FRAMES;

  const currentLine =
    lyrics.find((line) => timeMs >= line.startMs && timeMs < line.endMs) ??
    lyrics.reduce<LyricLine | null>((best, line) => {
      if (line.startMs <= timeMs) return line;
      return best;
    }, null);

  const nextLine = currentLine
    ? lyrics[lyrics.findIndex((line) => line.startMs === currentLine.startMs) + 1]
    : lyrics[0];

  const coverPop = spring({
    frame: Math.max(0, frame - INTRO_FRAMES),
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  if (frame < INTRO_FRAMES) {
    return (
      <IntroCard
        theme={theme}
        kicker="Lyric Video"
        title={title}
        subtitle={artist}
      />
    );
  }

  if (frame >= outroStart) {
    return <OutroCard theme={theme} />;
  }

  return (
    <AbsoluteFill style={{ fontFamily, background: theme.background }}>
      <SceneBackground theme={theme} />
      <StudioWatermark theme={theme} />

      <div
        style={{
          position: "absolute",
          left: 120,
          top: 150,
          width: 420,
          transform: `scale(${0.86 + coverPop * 0.14})`,
        }}
      >
        <div
          style={{
            width: 420,
            height: 420,
            borderRadius: 36,
            background: `linear-gradient(145deg, ${theme.accent}, ${theme.backgroundAlt})`,
            boxShadow: `0 30px 80px ${theme.glow}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: theme.text,
            fontSize: 148,
            fontWeight: 700,
          }}
        >
          {title.slice(0, 1)}
        </div>
        <div style={{ marginTop: 28, color: theme.text, fontSize: 42, fontWeight: 800 }}>
          {title}
        </div>
        <div style={{ marginTop: 8, color: theme.muted, fontSize: 26 }}>{artist}</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 620,
          right: 100,
          top: 250,
          minHeight: 280,
        }}
      >
        <KaraokeLine line={currentLine} timeMs={timeMs} themeAccent={theme.highlight} muted={theme.muted} text={theme.text} />
        {nextLine ? (
          <div
            style={{
              marginTop: 28,
              color: theme.muted,
              fontSize: 36,
              opacity: 0.7,
            }}
          >
            {nextLine.text}
          </div>
        ) : null}
      </div>

      <div style={{ position: "absolute", left: 80, right: 80, bottom: 70 }}>
        <AnimatedWaveform theme={theme} />
      </div>
    </AbsoluteFill>
  );
};

const KaraokeLine: React.FC<{
  line: LyricLine | null | undefined;
  timeMs: number;
  themeAccent: string;
  muted: string;
  text: string;
}> = ({ line, timeMs, themeAccent, muted, text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame % 200, fps, config: { damping: 200 } });

  if (!line) {
    return (
      <div style={{ color: muted, fontSize: 54, fontWeight: 700 }}>
        ...
      </div>
    );
  }

  const opacity = interpolate(enter, [0, 1], [0.85, 1]);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 14, opacity }}>
      {line.words.map((word, i) => {
        const active = timeMs >= word.startMs && timeMs < word.endMs;
        const sung = timeMs >= word.endMs;
        return (
          <span
            key={`${word.startMs}-${i}`}
            style={{
              fontSize: 62,
              fontWeight: 800,
              color: active || sung ? themeAccent : text,
              transform: active ? "translateY(-6px) scale(1.04)" : "none",
              textShadow: active ? `0 0 24px ${themeAccent}` : "none",
              opacity: sung ? 0.78 : 1,
              transition: "none",
            }}
          >
            {word.text}
          </span>
        );
      })}
    </div>
  );
};
