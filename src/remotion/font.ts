import { loadFont } from "@remotion/google-fonts/NotoSansDevanagari";

export function getHindiFontFamily() {
  if (typeof document === "undefined") {
    return "Noto Sans Devanagari, sans-serif";
  }
  return loadFont().fontFamily;
}
