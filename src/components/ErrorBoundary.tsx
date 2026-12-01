import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught error:', error);
  }

  render() {
    if (this.state.hasError) {
      let displayMessage = 'Something went wrong while loading the canteen app.';
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error) {
          displayMessage = `Unable to complete data request (${parsed.operationType || 'read'}). Please try signing in again.`;
        }
      } catch {
        if (this.state.message && this.state.message.length < 180) {
          displayMessage = this.state.message;
        }
      }

      return (
        <div className="min-h-screen bg-[#FAF6EE] text-[#1A1A1A] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl border border-red-900/15 p-8 text-center space-y-4 shadow-sm">
            <h1 className="font-display text-2xl font-bold text-red-900">
              Queue to Quick
            </h1>
            <p className="text-sm text-gray-600 leading-relaxed">{displayMessage}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.hash = '#landing';
                window.location.reload();
              }}
              className="px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white text-sm font-semibold transition-colors"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
