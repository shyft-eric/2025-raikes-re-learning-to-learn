/**
 * LoadingSpinner Component
 *
 * Learning Objectives:
 * - Accessible loading indicators
 * - CSS animations
 * - ARIA attributes for screen readers
 * - Reusable UI components
 *
 * A simple, accessible loading spinner that provides visual
 * and screen reader feedback during async operations.
 */

interface LoadingSpinnerProps {
  /** Optional text to display below spinner */
  text?: string;
  /** Size of the spinner */
  size?: 'small' | 'medium' | 'large';
}

export function LoadingSpinner({ text = 'Loading...', size = 'medium' }: LoadingSpinnerProps) {
  const sizeClasses = {
    small: 'w-6 h-6 border-2',
    medium: 'w-12 h-12 border-3',
    large: 'w-16 h-16 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8">
      {/* Spinner SVG with rotation animation */}
      <div
        className={`${sizeClasses[size]} border-blue-500 border-t-transparent rounded-full animate-spin`}
        role="status"
        aria-label={text}
      />

      {/* Loading text */}
      {text && (
        <p className="text-slate-400 text-sm">
          {text}
        </p>
      )}
    </div>
  );
}
