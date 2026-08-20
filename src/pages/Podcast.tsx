import { useMemo, useState } from "react";
import { StudioShell } from "@/components/StudioShell";
import { ThemePicker } from "@/components/ThemePicker";
import { Field, inputClass, VideoPreview } from "@/components/VideoPreview";
import { podcastDuration } from "@/lib/duration";
import { parseLrc } from "@/lib/parseLrc";
import { SAMPLE_PODCAST_CAPTIONS } from "@/lib/samples";
import type { ThemeId } from "@/lib/themes";
import { PodcastVideo } from "@/remotion/PodcastVideo";

export default function PodcastStudioPage() {
  const [showName, setShowName] = useState("Tech Baatein");
  const [episode, setEpisode] = useState("Ep. 12 — AI Video Studio");
  const [host, setHost] = useState("Hosted by Studio");
  const [captionsRaw, setCaptionsRaw] = useState(SAMPLE_PODCAST_CAPTIONS);
  const [themeId, setThemeId] = useState<ThemeId>("ocean");
  const captions = useMemo(() => parseLrc(captionsRaw), [captionsRaw]);

  return (
    <StudioShell>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">Podcast Video Generator</h1>
        <p className="mt-2 text-sm text-white/50">
          Animated audiogram with captions, waveform, and branding — YouTube-ready framing.
        </p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <VideoPreview
          component={PodcastVideo}
          durationInFrames={podcastDuration(captions)}
          inputProps={{ showName, episode, host, captions, themeId }}
        />
        <div className="glass space-y-4 rounded-3xl p-5">
          <Field label="Show name">
            <input className={inputClass} value={showName} onChange={(e) => setShowName(e.target.value)} />
          </Field>
          <Field label="Episode">
            <input className={inputClass} value={episode} onChange={(e) => setEpisode(e.target.value)} />
          </Field>
          <Field label="Host">
            <input className={inputClass} value={host} onChange={(e) => setHost(e.target.value)} />
          </Field>
          <Field label="Theme">
            <ThemePicker value={themeId} onChange={setThemeId} />
          </Field>
          <Field label="Captions (LRC)">
            <textarea
              className={`${inputClass} min-h-[180px] font-mono text-xs leading-5`}
              value={captionsRaw}
              onChange={(e) => setCaptionsRaw(e.target.value)}
            />
          </Field>
        </div>
      </div>
    </StudioShell>
  );
}
