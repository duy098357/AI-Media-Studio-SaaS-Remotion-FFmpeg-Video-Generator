import { Link } from "react-router-dom";
import { Mic2, Music2, Presentation } from "lucide-react";
import { StudioShell } from "@/components/StudioShell";

const JOBS = [
  { name: "तुम ही हो — Lyric", status: "Ready", type: "Lyric" },
  { name: "Tech Baatein Ep. 12", status: "Ready", type: "Podcast" },
  { name: "AI Media Training", status: "Ready", type: "Slides" },
];

export default function StudioPage() {
  return (
    <StudioShell>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <p className="mt-2 text-sm text-white/50">
          Pick a template, preview in the browser, then export 1080p on the VPS with FFmpeg.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            href: "/studio/lyric",
            title: "Lyric Video",
            desc: "Karaoke lyrics, waveform, Hindi Unicode",
            icon: Music2,
          },
          {
            href: "/studio/podcast",
            title: "Podcast Video",
            desc: "Audiogram, captions, branding",
            icon: Mic2,
          },
          {
            href: "/studio/slides",
            title: "Slide / Training",
            desc: "Ken Burns zoom, transitions, titles",
            icon: Presentation,
          },
        ].map((card) => (
          <Link
            key={card.href}
            to={card.href}
            className="glass rounded-3xl p-6 hover:border-white/20"
          >
            <card.icon className="mb-4 text-violet-300" />
            <div className="text-lg font-semibold">{card.title}</div>
            <p className="mt-1 text-sm text-white/50">{card.desc}</p>
            <div className="mt-5 text-sm text-violet-200">Open generator →</div>
          </Link>
        ))}
      </div>

      <h2 className="mb-3 mt-10 text-lg font-medium">Render history</h2>
      <div className="overflow-hidden rounded-2xl border border-white/10">
        {JOBS.map((job, i) => (
          <div
            key={job.name}
            className={`flex items-center justify-between px-4 py-3 text-sm ${
              i !== JOBS.length - 1 ? "border-b border-white/10" : ""
            }`}
          >
            <div>
              <div>{job.name}</div>
              <div className="text-xs text-white/40">{job.type} · 1920×1080</div>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs text-emerald-300">
              {job.status}
            </span>
          </div>
        ))}
      </div>
    </StudioShell>
  );
}
