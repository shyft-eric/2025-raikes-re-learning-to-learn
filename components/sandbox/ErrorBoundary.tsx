/**
 * ErrorBoundary Component
 *
 * Learning Objectives:
 * - React error boundaries for catching runtime errors
 * - Class components (still needed for error boundaries)
 * - Error recovery patterns
 * - Graceful degradation
 *
 * Catches JavaScript errors anywhere in the child component tree
 * and displays a fallback UI instead of crashing the entire app.
 */

'use client';

import { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  /** Optional fallback UI component */
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Error Boundary - must be a class component
 *
 * React doesn't yet support error boundaries with hooks,
 * so this is one of the few remaining use cases for class components.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // You can also log the error to an error reporting service
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  /**
   * TODO: Add a reset mechanism to recover from errors
   *
   * Learning objective: Error recovery patterns
   *
   * Hint: Add a method that calls this.setState({ hasError: false, error: null })
   * and expose it via a "Try Again" button in the fallback UI.
   *
   * This allows users to recover from errors without refreshing the entire page.
   */
  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    if (this.state.hasError) {
      // Use custom fallback if provided, otherwise use default
      if (this.props.fallback) {
        return this.props.fallback;
      }

      /**
       * TODO: Enhance the default fallback UI
       *
       * Learning objective: Better error UX
       *
       * Ideas to improve this fallback:
       * - Show the error message in development mode but hide in production
       * - Add a "Report Bug" button that captures error details
       * - Style it to match the app's design system
       * - Add an illustration or icon to make it more friendly
       * - Include helpful suggestions for common errors
       */
      return (
        <div className="min-h-[400px] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-red-500/10 border border-red-500/30 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <svg
                className="w-8 h-8 text-red-500 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>

              <div className="flex-1">
                <h3 className="text-red-400 font-semibold text-lg mb-2">
                  Something went wrong
                </h3>
                <p className="text-red-300 text-sm mb-4">
                  We encountered an unexpected error. This has been logged and we'll look into it.
                </p>

                {/* Development mode: show error details */}
                {process.env.NODE_ENV === 'development' && this.state.error && (
                  <details className="mb-4 text-xs">
                    <summary className="text-red-300 cursor-pointer mb-2">
                      Error Details (dev only)
                    </summary>
                    <pre className="bg-slate-900 p-2 rounded overflow-auto text-red-200">
                      {this.state.error.toString()}
                    </pre>
                  </details>
                )}

                <button
                  onClick={this.handleReset}
                  className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-md transition-colors text-sm font-medium"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
