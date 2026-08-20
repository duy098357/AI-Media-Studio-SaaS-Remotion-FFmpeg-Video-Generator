export type LyricWord = {
  text: string;
  startMs: number;
  endMs: number;
};

export type LyricLine = {
  text: string;
  startMs: number;
  endMs: number;
  words: LyricWord[];
};

const TAG = /\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
const WORD_TAG = /<(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?>/g;

function toMs(min: string, sec: string, frac?: string) {
  const minutes = Number(min);
  const seconds = Number(sec);
  let ms = 0;
  if (frac) {
    ms = frac.length === 3 ? Number(frac) : Number(frac.padEnd(3, "0"));
  }
  return minutes * 60_000 + seconds * 1000 + ms;
}

function parseTimestamp(min: string, sec: string, frac?: string) {
  return toMs(min, sec, frac);
}

function splitWords(text: string) {
  return text
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function wordsFromLine(text: string, startMs: number, endMs: number): LyricWord[] {
  const enhanced: LyricWord[] = [];
  const re = new RegExp(WORD_TAG.source, "g");
  const matches = [...text.matchAll(re)];

  if (matches.length > 0) {
    for (let i = 0; i < matches.length; i++) {
      const match = matches[i];
      const start = parseTimestamp(match[1], match[2], match[3]);
      const next = matches[i + 1];
      const rawEnd = next
        ? parseTimestamp(next[1], next[2], next[3])
        : endMs;
      const chunkStart = (match.index ?? 0) + match[0].length;
      const chunkEnd = next ? next.index ?? text.length : text.length;
      const wordText = text.slice(chunkStart, chunkEnd).trim();
      if (!wordText) continue;
      enhanced.push({
        text: wordText,
        startMs: start,
        endMs: Math.max(start + 80, rawEnd),
      });
    }
    return enhanced;
  }

  const parts = splitWords(text.replace(WORD_TAG, ""));
  if (parts.length === 0) return [];
  const span = Math.max(endMs - startMs, parts.length * 120);
  return parts.map((word, i) => {
    const start = startMs + (span * i) / parts.length;
    const end = startMs + (span * (i + 1)) / parts.length;
    return { text: word, startMs: start, endMs: end };
  });
}

export function parseLrc(lrc: string): LyricLine[] {
  if (/\d+\s*\n\s*\d{2}:\d{2}:\d{2}[,.]\d{1,3}\s*-->/.test(lrc) || lrc.includes("-->")) {
    return parseSrt(lrc);
  }

  const rows: { startMs: number; text: string }[] = [];

  for (const raw of lrc.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("[ti:") || line.startsWith("[ar:") || line.startsWith("[al:")) {
      continue;
    }

    const tags = [...line.matchAll(new RegExp(TAG.source, "g"))];
    if (tags.length === 0) continue;
    const text = line.replace(TAG, "").trim();
    if (!text) continue;

    for (const tag of tags) {
      rows.push({
        startMs: parseTimestamp(tag[1], tag[2], tag[3]),
        text,
      });
    }
  }

  rows.sort((a, b) => a.startMs - b.startMs);

  return rows.map((row, i) => {
    const next = rows[i + 1];
    const endMs = next ? next.startMs : row.startMs + 2500;
    return {
      text: row.text.replace(WORD_TAG, "").replace(/\s+/g, " ").trim(),
      startMs: row.startMs,
      endMs,
      words: wordsFromLine(row.text, row.startMs, endMs),
    };
  });
}

function srtTimeToMs(value: string) {
  const match = value.trim().match(/(\d{2}):(\d{2}):(\d{2})[,.](\d{1,3})/);
  if (!match) return 0;
  return (
    Number(match[1]) * 3_600_000 +
    Number(match[2]) * 60_000 +
    Number(match[3]) * 1000 +
    Number(match[4].padEnd(3, "0"))
  );
}

function parseSrt(srt: string): LyricLine[] {
  const blocks = srt.replace(/\r/g, "").split(/\n\s*\n/);
  const lines: LyricLine[] = [];

  for (const block of blocks) {
    const parts = block.trim().split("\n");
    const timeLine = parts.find((row) => row.includes("-->"));
    if (!timeLine) continue;
    const [startRaw, endRaw] = timeLine.split("-->");
    const startMs = srtTimeToMs(startRaw);
    const endMs = srtTimeToMs(endRaw);
    const text = parts
      .filter((row) => !row.includes("-->") && !/^\d+$/.test(row.trim()))
      .join(" ")
      .trim();
    if (!text) continue;
    lines.push({
      text,
      startMs,
      endMs: Math.max(endMs, startMs + 400),
      words: wordsFromLine(text, startMs, Math.max(endMs, startMs + 400)),
    });
  }

  return lines.sort((a, b) => a.startMs - b.startMs);
}

export function lyricsDurationMs(lines: LyricLine[], fallback = 20_000) {
  if (lines.length === 0) return fallback;
  return Math.max(fallback, lines[lines.length - 1].endMs + 1200);
}
