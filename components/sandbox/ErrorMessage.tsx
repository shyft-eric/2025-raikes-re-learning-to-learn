/**
 * ErrorMessage Component
 *
 * Learning Objectives:
 * - User-friendly error handling
 * - Retry patterns in UI
 * - Conditional rendering
 * - Callback props pattern
 *
 * Displays errors in a consistent, accessible way with optional retry.
 */

interface ErrorMessageProps {
  /** Error message to display */
  message: string;
  /** Optional callback for retry button */
  onRetry?: () => void;
  /** Optional title (defaults to "Error") */
  title?: string;
}

export function ErrorMessage({ message, onRetry, title = 'Error' }: ErrorMessageProps) {
  return (
    <div className="max-w-md mx-auto p-6 bg-red-500/10 border border-red-500/30 rounded-lg">
      <div className="flex items-start gap-3">
        {/* Error icon */}
        <svg
          className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>

        {/* Error content */}
        <div className="flex-1">
          <h3 className="text-red-400 font-semibold mb-1">{title}</h3>
          <p className="text-red-300 text-sm">{message}</p>

          {/* Optional retry button */}
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-md transition-colors text-sm font-medium"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
