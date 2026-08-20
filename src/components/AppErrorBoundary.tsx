import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { error: string | null };

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error) {
    return { error: error.message || "Something went wrong" };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("App crash:", error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#07070d] px-6 text-center text-white">
          <div>
            <h1 className="text-2xl font-semibold">Demo failed to load</h1>
            <p className="mt-3 max-w-lg text-sm text-white/60">{this.state.error}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
