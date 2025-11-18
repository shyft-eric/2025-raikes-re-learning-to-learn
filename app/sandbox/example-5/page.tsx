/**
 * Example 5: Error Handling & Loading States
 *
 * Learning Objectives:
 * - Error boundaries for catching runtime errors
 * - Multiple loading states (idle, loading, success, error)
 * - Skeleton screens vs spinners
 * - Retry logic and error recovery
 * - Defensive programming patterns
 * - User feedback and accessibility
 *
 * This example demonstrates production-ready error handling and
 * loading state management for async operations.
 */

'use client';

import { useState } from 'react';
import { ErrorBoundary } from '@/components/sandbox/ErrorBoundary';
import { LoadingSpinner } from '@/components/sandbox/LoadingSpinner';
import { ErrorMessage } from '@/components/sandbox/ErrorMessage';
import { SkeletonCard } from '@/components/sandbox/SkeletonCard';
import { MovieCard } from '@/components/sandbox/MovieCard';
import type { Movie, SearchResponse } from '@/lib/tmdb-types';

// Loading state type for better type safety
type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export default function Example5Page() {
  // State for search functionality
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string | null>(null);

  /**
   * Search movies with comprehensive error handling
   */
  const handleSearch = async (searchQuery: string) => {
    if (searchQuery.trim().length < 2) {
      return;
    }

    setLoadingState('loading');
    setError(null);

    try {
      /**
       * TODO: Add timeout handling
       *
       * Learning objective: Handle slow network requests
       *
       * Implement a timeout mechanism that cancels the request if it
       * takes longer than 10 seconds. This improves UX on slow connections.
       *
       * Hint: Use AbortController and setTimeout
       * Example:
       * const controller = new AbortController();
       * const timeoutId = setTimeout(() => controller.abort(), 10000);
       * fetch(url, { signal: controller.signal })
       */

      const response = await fetch(`/api/movies/search?query=${encodeURIComponent(searchQuery)}`);

      if (!response.ok) {
        throw new Error(`Search failed: ${response.status} ${response.statusText}`);
      }

      const data: SearchResponse = await response.json();
      setMovies(data.results);
      setLoadingState('success');
    } catch (err) {
      /**
       * TODO: Implement different error types handling
       *
       * Learning objective: Distinguish between error types
       *
       * Different errors need different messages:
       * - Network errors (fetch failed): "Connection issue. Check your internet."
       * - Timeout errors (AbortError): "Request took too long. Please try again."
       * - API errors (4xx/5xx): "Search failed. Try a different query."
       *
       * Hint: Check err.name for 'AbortError', err.message for details
       */
      console.error('Search error:', err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setLoadingState('error');
    }
  };

  /**
   * TODO: Implement retry logic with exponential backoff
   *
   * Learning objective: Graceful error recovery
   *
   * When a search fails, retrying immediately often fails again.
   * Implement exponential backoff: wait longer between each retry attempt.
   *
   * Strategy:
   * 1. Track retry count in state (useState)
   * 2. On retry, wait (2^retryCount) * 1000 ms before attempting
   * 3. Max 3 retry attempts, then give up
   * 4. Reset retry count on successful search
   *
   * This prevents overwhelming the server and increases success rate.
   */
  const handleRetry = () => {
    // TODO: Implement exponential backoff retry
    handleSearch(query);
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  return (
    <ErrorBoundary>
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Example 5: Error Handling & Loading States
          </h1>
          <p className="text-slate-300 text-lg mb-2">
            Production-ready patterns for async operations and error recovery
          </p>
          <div className="text-sm text-slate-400">
            <p className="mb-1">
              <strong className="text-slate-300">Learning Objectives:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Error boundaries for component errors</li>
              <li>Loading state management (idle → loading → success/error)</li>
              <li>Skeleton screens for better perceived performance</li>
              <li>Retry logic with exponential backoff</li>
              <li>Timeout handling for slow requests</li>
              <li>User-friendly error messages</li>
            </ul>
          </div>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for movies..."
              className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={loadingState === 'loading'}
            />
            <button
              type="submit"
              disabled={loadingState === 'loading' || query.trim().length < 2}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg transition-colors font-medium disabled:cursor-not-allowed"
            >
              {loadingState === 'loading' ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>

        {/* Content based on loading state */}
        <div className="min-h-[400px]">
          {/* Idle state - no search yet */}
          {loadingState === 'idle' && (
            <div className="text-center py-20">
              <svg
                className="w-20 h-20 text-slate-700 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <h3 className="text-xl font-semibold text-slate-400 mb-2">
                Search for Movies
              </h3>
              <p className="text-slate-500">
                Enter a movie title above to get started
              </p>
            </div>
          )}

          {/* Loading state - show skeleton cards */}
          {loadingState === 'loading' && (
            <div>
              <div className="mb-6">
                <LoadingSpinner text="Searching movies..." />
              </div>

              {/**
               * TODO: Replace spinner with skeleton screens
               *
               * Learning objective: Better perceived performance
               *
               * Skeleton screens (loading placeholders that match the final content shape)
               * provide better UX than spinners. They:
               * - Show where content will appear
               * - Reduce perceived loading time
               * - Prevent layout shift
               *
               * Replace the LoadingSpinner above with a grid of SkeletonCard components.
               * Match the same grid layout as the results (4 columns on desktop).
               */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            </div>
          )}

          {/* Error state */}
          {loadingState === 'error' && error && (
            <div className="py-12">
              <ErrorMessage
                message={error}
                onRetry={handleRetry}
                title="Search Failed"
              />

              {/**
               * TODO: Add detailed error information in development
               *
               * Learning objective: Developer-friendly error details
               *
               * In development mode, show additional debugging information:
               * - Full error stack trace
               * - Request details (URL, query params)
               * - Response status code
               * - Timestamp of error
               *
               * Only show this when process.env.NODE_ENV === 'development'
               */}
            </div>
          )}

          {/* Success state - show results */}
          {loadingState === 'success' && (
            <div>
              <div className="mb-6">
                <p className="text-slate-400">
                  Found <span className="text-white font-semibold">{movies.length}</span> results
                  for "{query}"
                </p>
              </div>

              {movies.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-slate-400 text-lg mb-4">
                    No movies found for "{query}"
                  </p>
                  <p className="text-slate-500 text-sm">
                    Try searching for something else
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Learning Notes */}
        <div className="mt-12 p-6 bg-slate-800/30 border border-slate-700 rounded-lg">
          <h3 className="text-lg font-semibold text-white mb-3">Learning Notes</h3>
          <div className="space-y-2 text-sm text-slate-300">
            <p>
              <strong className="text-blue-400">Error Boundaries:</strong> Wrap components in
              ErrorBoundary to catch runtime errors and show fallback UI instead of crashing.
            </p>
            <p>
              <strong className="text-blue-400">Loading States:</strong> Use specific states
              (idle, loading, success, error) instead of boolean flags for better control.
            </p>
            <p>
              <strong className="text-blue-400">Skeleton Screens:</strong> Better UX than spinners
              because they show content structure and reduce perceived loading time.
            </p>
            <p>
              <strong className="text-blue-400">Error Recovery:</strong> Always provide retry
              mechanisms. Exponential backoff prevents overwhelming servers during issues.
            </p>
            <p>
              <strong className="text-blue-400">User Feedback:</strong> Clear error messages,
              loading indicators, and empty states keep users informed and reduce frustration.
            </p>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
