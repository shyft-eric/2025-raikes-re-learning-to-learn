/**
 * Example 1: API Search
 *
 * Learning Objectives:
 * - Understanding async/await patterns for API calls
 * - TypeScript typing for API responses
 * - Server-side API proxying for security (API key stays on server)
 * - Basic error handling with try/catch
 * - Rendering lists of data in React
 *
 * This example demonstrates a basic movie search using the TMDB API.
 * The search calls our Next.js API route (/api/movies/search) which
 * then proxies the request to TMDB, keeping our API key secure.
 */

'use client';

import { useState } from 'react';
import type { Movie, SearchResponse } from '@/lib/tmdb-types';
import { getImageUrl, getYear } from '@/lib/tmdb';

export default function Example1Page() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  /**
   * Handle search form submission
   * This is where we make the API call to our Next.js API route
   */
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: Add query validation - check that query.length >= 2
    // This prevents unnecessary API calls for very short searches
    // Hint: Use an if statement to check query.trim().length

    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      // Call our Next.js API route (which proxies to TMDB)
      // Note: We're NOT calling TMDB directly from the client
      const response = await fetch(
        `/api/movies/search?query=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error('Failed to search movies');
      }

      const data: SearchResponse = await response.json();
      setMovies(data.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  // TODO: Implement search debouncing
  // Currently, we only search on form submit. For better UX, you could:
  // 1. Add an onChange handler that searches automatically
  // 2. Use setTimeout/clearTimeout to debounce (wait 300ms after typing stops)
  // 3. This prevents excessive API calls while typing
  // Hint: Look into useEffect with cleanup for debouncing

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-3">
          Example 1: API Search
        </h1>
        <p className="text-slate-300 text-lg">
          Search for movies using the TMDB API. Notice how we use a server-side
          API route to keep the API key secure.
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a movie... (try 'matrix' or 'inception')"
            className="flex-1 px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-700 border-t-blue-500"></div>
          <p className="text-slate-400 mt-4">Searching movies...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 mb-6">
          <p className="text-red-400">Error: {error}</p>
        </div>
      )}

      {/* Results */}
      {!loading && searched && movies.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-white mb-4">
            Found {movies.length} results
          </h2>
          <div className="space-y-4">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 flex gap-4 hover:bg-slate-800/70 transition-colors"
              >
                {/* Movie Poster */}
                {movie.poster_path ? (
                  <img
                    src={getImageUrl(movie.poster_path, 'w185') || ''}
                    alt={movie.title}
                    className="w-20 h-30 object-cover rounded"
                  />
                ) : (
                  <div className="w-20 h-30 bg-slate-700 rounded flex items-center justify-center text-slate-500 text-xs">
                    No Image
                  </div>
                )}

                {/* Movie Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {movie.title}
                    {movie.release_date && (
                      <span className="text-slate-400 font-normal ml-2">
                        ({getYear(movie.release_date)})
                      </span>
                    )}
                  </h3>
                  <p className="text-slate-300 text-sm line-clamp-2 mb-2">
                    {movie.overview}
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-yellow-500">
                      ★ {movie.vote_average.toFixed(1)}
                    </span>
                    <span className="text-slate-500">
                      {movie.vote_count.toLocaleString()} votes
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && searched && movies.length === 0 && !error && (
        // TODO: Improve this empty state
        // Ideas:
        // - Add suggestions for better search terms
        // - Show popular movies as fallback
        // - Add a "Try searching for..." hint
        // - Style it to match the overall design better
        <div className="text-center py-12 bg-slate-800/30 rounded-lg border border-slate-700">
          <p className="text-slate-400 text-lg">
            No movies found for "{query}"
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Try a different search term
          </p>
        </div>
      )}

      {/* Learning Notes */}
      <div className="mt-12 bg-blue-900/20 border border-blue-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-400 mb-3">
          Key Concepts Demonstrated
        </h3>
        <ul className="space-y-2 text-slate-300 text-sm">
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>
              <strong>Async/Await:</strong> We use async/await for the fetch
              call instead of .then() chains for cleaner code
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>
              <strong>TypeScript Typing:</strong> The SearchResponse and Movie
              types ensure we handle the API data correctly
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>
              <strong>Server-Side Proxy:</strong> We call /api/movies/search
              (our Next.js route), not TMDB directly, keeping the API key secure
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>
              <strong>Error Handling:</strong> The try/catch block handles
              network failures and invalid responses gracefully
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
