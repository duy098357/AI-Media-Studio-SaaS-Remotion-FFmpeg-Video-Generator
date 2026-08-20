import { INTRO_FRAMES, OUTRO_FRAMES, msToFrames } from "@/remotion/shared";
import { SLIDE_DURATION } from "@/remotion/SlideVideo";
import type { LyricLine } from "@/lib/parseLrc";
import { lyricsDurationMs } from "@/lib/parseLrc";
import { SLIDE_DECK } from "@/lib/samples";

const FPS = 30;

export function lyricDuration(lines: LyricLine[]) {
  return INTRO_FRAMES + msToFrames(lyricsDurationMs(lines), FPS) + OUTRO_FRAMES;
}

export function podcastDuration(lines: LyricLine[]) {
  return INTRO_FRAMES + msToFrames(lyricsDurationMs(lines, 18_000), FPS) + OUTRO_FRAMES;
}

export function slideDuration(count = SLIDE_DECK.length) {
  return INTRO_FRAMES + count * SLIDE_DURATION + OUTRO_FRAMES;
}
