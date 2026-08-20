import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SLIDE_DECK } from "@/lib/samples";
import { getTheme, type ThemeId } from "@/lib/themes";
import { getHindiFontFamily } from "./font";
import { IntroCard, INTRO_FRAMES, OutroCard, OUTRO_FRAMES, StudioWatermark } from "./shared";

export const SLIDE_DURATION = 90;

export type SlideVideoProps = {
  themeId: ThemeId;
  deck?: typeof SLIDE_DECK;
};

export const SlideVideo: React.FC<SlideVideoProps> = ({
  themeId,
  deck = SLIDE_DECK,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const theme = getTheme(themeId);
  const fontFamily = getHindiFontFamily();
  const outroStart = durationInFrames - OUTRO_FRAMES;

  if (frame < INTRO_FRAMES) {
    return (
      <IntroCard
        theme={theme}
        kicker="Training Video"
        title="Slide Film"
        subtitle="Zoom, pan, and professional transitions"
      />
    );
  }

  if (frame >= outroStart) {
    return <OutroCard theme={theme} title="End of module" />;
  }

  const local = frame - INTRO_FRAMES;
  const slideIndex = Math.min(deck.length - 1, Math.floor(local / SLIDE_DURATION));
  const slideFrame = local % SLIDE_DURATION;
  const slide = deck[slideIndex];
  const enter = spring({ frame: slideFrame, fps, config: { damping: 14 } });
  const zoom = interpolate(slideFrame, [0, SLIDE_DURATION], [1, 1.12], {
    extrapolateRight: "clamp",
  });
  const pan = interpolate(slideFrame, [0, SLIDE_DURATION], [-18, 18], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ fontFamily, background: theme.background }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(135deg, ${theme.background}, ${theme.backgroundAlt}, ${theme.accent})`,
          transform: `scale(${zoom}) translateX(${pan}px)`,
          opacity: 0.88,
        }}
      />
      <StudioWatermark theme={theme} />

      <div
        style={{
          position: "absolute",
          left: 140,
          right: 140,
          top: 180,
          transform: `translateY(${(1 - enter) * 36}px)`,
          opacity: enter,
        }}
      >
        <div
          style={{
            color: theme.highlight,
            letterSpacing: 5,
            textTransform: "uppercase",
            fontWeight: 700,
            fontSize: 22,
            marginBottom: 18,
          }}
        >
          {slide.kicker}
        </div>
        <div style={{ color: theme.text, fontSize: 78, fontWeight: 800, lineHeight: 1.08 }}>
          {slide.title}
        </div>
        <div style={{ color: theme.muted, fontSize: 32, marginTop: 18, maxWidth: 1200 }}>
          {slide.subtitle}
        </div>
        <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 16 }}>
          {slide.points.map((point) => (
            <div key={point} style={{ color: theme.text, fontSize: 34, fontWeight: 600 }}>
              ▸ {point}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 140,
          bottom: 70,
          display: "flex",
          gap: 10,
        }}
      >
        {deck.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === slideIndex ? 42 : 14,
              height: 14,
              borderRadius: 999,
              background: i === slideIndex ? theme.highlight : theme.muted,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
