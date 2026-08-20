import { useState } from "react";
import { StudioShell } from "@/components/StudioShell";
import { ThemePicker } from "@/components/ThemePicker";
import { Field, VideoPreview } from "@/components/VideoPreview";
import { slideDuration } from "@/lib/duration";
import type { ThemeId } from "@/lib/themes";
import { SlideVideo } from "@/remotion/SlideVideo";

export default function SlidesStudioPage() {
  const [themeId, setThemeId] = useState<ThemeId>("midnight");

  return (
    <StudioShell>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold">Slide / Training Video</h1>
        <p className="mt-2 text-sm text-white/50">
          Automatic transitions, zoom/pan, Hindi + English titles, and professional pacing.
        </p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <VideoPreview
          component={SlideVideo}
          durationInFrames={slideDuration()}
          inputProps={{ themeId }}
        />
        <div className="glass space-y-4 rounded-3xl p-5">
          <Field label="Theme">
            <ThemePicker value={themeId} onChange={setThemeId} />
          </Field>
          <div className="rounded-2xl border border-white/10 p-4 text-sm text-white/60">
            Demo deck includes 4 training slides. Production version accepts PPT, PDF, images, and voice-over MP3.
          </div>
        </div>
      </div>
    </StudioShell>
  );
}
