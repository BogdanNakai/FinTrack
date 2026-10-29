import { Component, type ErrorInfo, type ReactNode } from "react";

interface IErrorBoundaryProps {
  children: ReactNode;
}

interface IErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<
  IErrorBoundaryProps,  
  IErrorBoundaryState
> {
  state: IErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): IErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Unhandled application error:", error, errorInfo);
  }

  handleReload = () => {
    window.location.assign("/");
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F8FAFC] px-4 text-center">
          <p className="text-[28px] font-semibold text-[#1E293B]">
            Something went wrong
          </p>
          <p className="max-w-[420px] text-[14px] text-[#64748B]">
            An unexpected error occurred. Reload the app to continue. Your saved
            data is stored in this browser and is not affected.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="rounded-lg bg-[#047857] px-5 py-2.5 text-[14px] text-white transition hover:bg-[#065f46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2"
          >
            Reload FinTrack
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
