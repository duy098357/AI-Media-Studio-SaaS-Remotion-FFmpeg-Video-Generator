import { useMemo, useState } from "react";
import { StudioShell } from "@/components/StudioShell";
import { ThemePicker } from "@/components/ThemePicker";
import { Field, inputClass, VideoPreview } from "@/components/VideoPreview";
import { lyricDuration } from "@/lib/duration";
import { parseLrc } from "@/lib/parseLrc";
import { SAMPLE_LRC } from "@/lib/samples";
import type { ThemeId } from "@/lib/themes";
import { LyricVideo } from "@/remotion/LyricVideo";

export default function LyricStudioPage() {
  const [title, setTitle] = useState("तुम ही हो");
  const [artist, setArtist] = useState("AI Media Studio");
  const [lrc, setLrc] = useState(SAMPLE_LRC);
  const [themeId, setThemeId] = useState<ThemeId>("royal");
  const lyrics = useMemo(() => parseLrc(lrc), [lrc]);

  return (
    <StudioShell>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">Lyric Video Generator</h1>
        <p className="mt-2 text-sm text-white/50">
          Paste LRC or SRT. Words highlight in karaoke style, including Hindi.
        </p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <VideoPreview
          component={LyricVideo}
          durationInFrames={lyricDuration(lyrics)}
          inputProps={{ title, artist, lyrics, themeId }}
        />
        <div className="glass space-y-4 rounded-3xl p-5">
          <Field label="Song title">
            <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field label="Artist">
            <input className={inputClass} value={artist} onChange={(e) => setArtist(e.target.value)} />
          </Field>
          <Field label="Theme">
            <ThemePicker value={themeId} onChange={setThemeId} />
          </Field>
          <Field label="LRC / SRT lyrics">
            <textarea
              className={`${inputClass} min-h-[240px] font-mono text-xs leading-5`}
              value={lrc}
              onChange={(e) => setLrc(e.target.value)}
            />
          </Field>
          <p className="text-xs text-white/40">
            Production render muxes the uploaded MP3 with FFmpeg. This demo is a live Remotion preview.
          </p>
        </div>
      </div>
    </StudioShell>
  );
}
