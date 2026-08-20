import { Link, useLocation } from "react-router-dom";
import { Clapperboard, Mic2, Music2, Presentation } from "lucide-react";

const NAV = [
  { href: "/studio", label: "Dashboard", icon: Clapperboard },
  { href: "/studio/lyric", label: "Lyric Video", icon: Music2 },
  { href: "/studio/podcast", label: "Podcast", icon: Mic2 },
  { href: "/studio/slides", label: "Slides", icon: Presentation },
];

export function StudioShell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-[#07070d] text-white studio-grid">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-white/10 bg-[#0b0b14]/90 p-5 md:flex md:flex-col">
        <Link to="/" className="mb-8 flex items-center gap-3">
          <span className="h-9 w-9 rounded-xl bg-violet-500 shadow-[0_0_24px_rgba(139,92,246,.55)]" />
          <div>
            <div className="text-sm font-semibold">AI Media Studio</div>
            <div className="text-xs text-white/45">Remotion + FFmpeg demo</div>
          </div>
        </Link>
        <nav className="space-y-1">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-white/55 hover:bg-white/5 hover:text-white"
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto rounded-2xl border border-white/10 p-4 text-xs text-white/50">
          Hindi Unicode, karaoke highlighting, waveform, intro/outro, and 4 themes.
        </div>
      </aside>
      <div className="md:pl-64">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#07070d]/80 px-4 py-3 backdrop-blur md:px-8">
          <div className="text-sm text-white/60">1080p preview · 30 fps</div>
          <Link
            to="/"
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70 hover:bg-white/5"
          >
            Back to site
          </Link>
        </header>
        <nav className="flex gap-1 overflow-x-auto border-b border-white/10 px-3 py-2 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs ${
                pathname === item.href ? "bg-white/15" : "text-white/55"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <main className="px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
