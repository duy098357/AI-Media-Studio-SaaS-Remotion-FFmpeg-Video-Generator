import { Component, type ComponentType, type ErrorInfo, type ReactNode, useEffect, useState } from "react";
import { Player } from "@remotion/player";

type PreviewProps<P extends object> = {
  component: ComponentType<P>;
  durationInFrames: number;
  inputProps: P;
};

class PlayerErrorBoundary extends Component<
  { children: ReactNode },
  { error: string | null }
> {
  state = { error: null as string | null };

  static getDerivedStateFromError(error: Error) {
    return { error: error.message || "Preview failed to load" };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Remotion player error:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex aspect-video items-center justify-center bg-black px-6 text-center text-sm text-white/70">
          Preview unavailable: {this.state.error}
        </div>
      );
    }
    return this.props.children;
  }
}

export function VideoPreview<P extends object>({
  component,
  durationInFrames,
  inputProps,
}: PreviewProps<P>) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_20px_80px_rgba(0,0,0,.45)]">
      {!ready ? (
        <div className="flex aspect-video items-center justify-center text-sm text-white/50">
          Loading player…
        </div>
      ) : (
        <PlayerErrorBoundary>
          <Player
            component={component as ComponentType<Record<string, unknown>>}
            durationInFrames={Math.max(180, durationInFrames)}
            fps={30}
            compositionWidth={1920}
            compositionHeight={1080}
            style={{ width: "100%", aspectRatio: "16 / 9" }}
            controls
            loop
            autoPlay
            acknowledgeRemotionLicense
            inputProps={inputProps as Record<string, unknown>}
          />
        </PlayerErrorBoundary>
      )}
    </div>
  );
}

export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-xs font-medium uppercase tracking-wide text-white/45">
        {label}
      </span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none ring-violet-400/40 placeholder:text-white/30 focus:ring-2";
