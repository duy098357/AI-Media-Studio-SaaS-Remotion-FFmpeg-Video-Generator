export type ThemeId = "midnight" | "sunset" | "ocean" | "royal";

export type StudioTheme = {
  id: ThemeId;
  name: string;
  background: string;
  backgroundAlt: string;
  accent: string;
  accentSoft: string;
  text: string;
  muted: string;
  highlight: string;
  glow: string;
};

export const THEMES: StudioTheme[] = [
  {
    id: "midnight",
    name: "Midnight",
    background: "#070712",
    backgroundAlt: "#141428",
    accent: "#8b7cff",
    accentSoft: "rgba(139, 124, 255, 0.22)",
    text: "#f6f6ff",
    muted: "rgba(246, 246, 255, 0.55)",
    highlight: "#f5d36c",
    glow: "rgba(139, 124, 255, 0.45)",
  },
  {
    id: "sunset",
    name: "Sunset",
    background: "#1a0b0a",
    backgroundAlt: "#3a1410",
    accent: "#ff7a45",
    accentSoft: "rgba(255, 122, 69, 0.22)",
    text: "#fff6f1",
    muted: "rgba(255, 246, 241, 0.55)",
    highlight: "#ffd166",
    glow: "rgba(255, 122, 69, 0.4)",
  },
  {
    id: "ocean",
    name: "Ocean",
    background: "#04131c",
    backgroundAlt: "#0b2a3a",
    accent: "#3ec6ff",
    accentSoft: "rgba(62, 198, 255, 0.2)",
    text: "#f3fbff",
    muted: "rgba(243, 251, 255, 0.55)",
    highlight: "#7dffc5",
    glow: "rgba(62, 198, 255, 0.42)",
  },
  {
    id: "royal",
    name: "Royal",
    background: "#140816",
    backgroundAlt: "#2a1033",
    accent: "#d4a017",
    accentSoft: "rgba(212, 160, 23, 0.2)",
    text: "#fff8e8",
    muted: "rgba(255, 248, 232, 0.55)",
    highlight: "#ffe08a",
    glow: "rgba(212, 160, 23, 0.4)",
  },
];

export function getTheme(id: ThemeId) {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}
