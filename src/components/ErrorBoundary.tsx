import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error.message };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Paid Media Pacer ErrorBoundary:', error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFFDF0] p-8 flex items-center justify-center">
          <div className="neo-card-lg max-w-lg w-full p-6 bg-white">
            <div className="inline-block bg-[#FF3B30] text-white font-mono text-[11px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 border-2 border-[#0A0A0A] mb-4">
              RUNTIME EXCEPTION
            </div>
            <h1 className="text-[24px] font-bold tracking-[-0.02em] text-[#0A0A0A] mb-2">
              Something broke in the workspace
            </h1>
            <p className="text-[14px] text-[#262626] mb-5 font-mono bg-[#FFF4B8] p-3 border-2 border-[#0A0A0A]">
              {this.state.errorMessage || 'Unexpected rendering error.'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="neo-btn bg-[#C4F82A] text-[#0A0A0A] font-bold text-[13px] uppercase tracking-[0.04em] px-4 py-2.5 cursor-pointer"
            >
              Reload Workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

