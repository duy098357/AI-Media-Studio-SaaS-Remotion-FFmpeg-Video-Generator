import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Languages, MonitorPlay, Sparkles } from "lucide-react";
import { VideoPreview } from "@/components/VideoPreview";
import { parseLrc } from "@/lib/parseLrc";
import { SAMPLE_LRC } from "@/lib/samples";
import { lyricDuration } from "@/lib/duration";
import { LyricVideo } from "@/remotion/LyricVideo";

const FEATURES = [
  "Lyric videos with LRC/SRT karaoke",
  "Hindi / Devanagari Unicode",
  "Podcast audiograms + captions",
  "Slide / training films with Ken Burns",
  "Waveform, intro, outro, watermark",
  "4 cinematic themes",
];

export default function HomePage() {
  const lyrics = useMemo(() => parseLrc(SAMPLE_LRC), []);

  return (
    <div className="min-h-screen bg-[#07070d] text-white">
      <div className="studio-grid">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-xl bg-violet-500 shadow-[0_0_24px_rgba(139,92,246,.55)]" />
            <span className="font-semibold">AI Media Studio</span>
          </div>
          <Link
            to="/studio"
            className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black"
          >
            Open studio
          </Link>
        </header>

        <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-8 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-violet-200">
              <Sparkles size={14} /> Remotion + FFmpeg demo
            </div>
            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              YouTube-ready videos from audio, lyrics, and slides.
            </h1>
            <p className="mt-4 max-w-xl text-white/60">
              Live preview of karaoke lyric videos, podcast audiograms, and training
              slide films — including Hindi Unicode highlighting.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/studio/lyric"
                className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-5 py-3 text-sm font-medium"
              >
                Try lyric generator <ArrowRight size={16} />
              </Link>
              <Link
                to="/studio"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm"
              >
                View dashboard
              </Link>
            </div>
          </div>
          <VideoPreview
            component={LyricVideo}
            durationInFrames={lyricDuration(lyrics)}
            inputProps={{
              title: "तुम ही हो",
              artist: "AI Media Studio",
              lyrics,
              themeId: "royal",
            }}
          />
        </section>
      </div>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-20 md:grid-cols-3">
        {[
          {
            href: "/studio/lyric",
            title: "Lyric Video",
            body: "MP3 + cover + LRC/SRT → karaoke 1080p with waveform.",
            icon: Languages,
          },
          {
            href: "/studio/podcast",
            title: "Podcast Video",
            body: "Animated audiogram, captions, and branding.",
            icon: MonitorPlay,
          },
          {
            href: "/studio/slides",
            title: "Training Video",
            body: "Slides with zoom/pan, titles, and professional pacing.",
            icon: Sparkles,
          },
        ].map((card) => (
          <Link
            key={card.href}
            to={card.href}
            className="glass rounded-3xl p-6 transition hover:-translate-y-0.5"
          >
            <card.icon className="mb-4 text-violet-300" />
            <h2 className="text-xl font-semibold">{card.title}</h2>
            <p className="mt-2 text-sm text-white/55">{card.body}</p>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="glass rounded-3xl p-8">
          <h2 className="text-2xl font-semibold">What this demo proves</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {FEATURES.map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-white/75">
                <CheckCircle2 size={16} className="text-emerald-400" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
