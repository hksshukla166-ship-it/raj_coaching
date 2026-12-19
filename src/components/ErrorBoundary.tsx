import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught UI error:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white rounded-2xl border border-neutral-200 p-8 text-center">
            <div className="w-12 h-12 rounded-xl bg-red-50 text-[#E50914] flex items-center justify-center mx-auto mb-5">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h1 className="font-display text-4xl font-bold text-[#171717] mb-3">
              Something Went Wrong
            </h1>
            <p className="text-neutral-600 text-base leading-relaxed mb-6">
              We hit an unexpected issue while loading this page. Please refresh to continue.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#E50914] text-white font-semibold hover:bg-[#A80000] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
