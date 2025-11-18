/**
 * Example 4: State Management & Filtering
 *
 * Learning Objectives:
 * - Complex state management with multiple useState hooks
 * - Performance optimization with useMemo
 * - Array filtering and sorting algorithms
 * - Controlled components pattern
 * - Derived state calculations
 *
 * This example demonstrates managing multiple pieces of related state
 * and efficiently computing filtered/sorted results from a dataset.
 */

'use client';

import { useState, useMemo } from 'react';
import { DEMO_MOVIES } from '@/lib/hardcoded-movies';
import { MovieCard } from '@/components/sandbox/MovieCard';
import { FilterControls, type FilterState } from '@/components/sandbox/FilterControls';
import { getYear } from '@/lib/tmdb';
import type { Movie } from '@/lib/tmdb-types';

export default function Example4Page() {
  // State: Filter values (controlled by FilterControls component)
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    minRating: 0,
    yearFrom: 1900,
    yearTo: new Date().getFullYear(),
    sortBy: 'rating',
  });

  /**
   * TODO: Implement the complete filtering logic
   *
   * Learning objective: Combining multiple filter criteria
   *
   * Current implementation only filters by search query.
   * You need to also apply:
   * - Minimum rating filter (movie.vote_average >= filters.minRating)
   * - Year range filter (release year between yearFrom and yearTo)
   *
   * Hint: Use array.filter() and check all conditions with &&
   * Example: movies.filter(movie => condition1 && condition2 && condition3)
   */
  const filterMovies = (movies: Movie[]): Movie[] => {
    return movies.filter((movie) => {
      // Search query filter
      const matchesSearch =
        filters.searchQuery === '' ||
        movie.title.toLowerCase().includes(filters.searchQuery.toLowerCase());

      // TODO: Add rating filter
      // const matchesRating = movie.vote_average >= filters.minRating;

      // TODO: Add year range filter
      // const releaseYear = getYear(movie.release_date);
      // const matchesYear = releaseYear >= filters.yearFrom && releaseYear <= filters.yearTo;

      // TODO: Combine all filters with &&
      return matchesSearch; // Currently only using search filter
    });
  };

  /**
   * TODO: Implement sorting logic
   *
   * Learning objective: Array sorting with different comparators
   *
   * Create a function that sorts movies based on filters.sortBy value.
   * Should support:
   * - 'rating': Sort by vote_average (highest first)
   * - 'year': Sort by release_date (newest first)
   * - 'title': Sort alphabetically by title
   *
   * Hint: Use array.sort() with a comparator function
   * Example for rating: (a, b) => b.vote_average - a.vote_average
   */
  const sortMovies = (movies: Movie[]): Movie[] => {
    // Create a copy to avoid mutating the original array
    const sorted = [...movies];

    // TODO: Implement sorting based on filters.sortBy
    // switch (filters.sortBy) {
    //   case 'rating':
    //     return sorted.sort((a, b) => b.vote_average - a.vote_average);
    //   case 'year':
    //     return sorted.sort((a, b) => b.release_date.localeCompare(a.release_date));
    //   case 'title':
    //     return sorted.sort((a, b) => a.title.localeCompare(b.title));
    //   default:
    //     return sorted;
    // }

    return sorted; // Currently no sorting applied
  };

  /**
   * TODO: Add useMemo optimization
   *
   * Learning objective: Performance optimization with useMemo
   *
   * The filtering and sorting operations run on every render, even when
   * filters haven't changed. This is inefficient for large datasets.
   *
   * Wrap the filtering/sorting logic in useMemo to only recalculate when
   * filters or DEMO_MOVIES change.
   *
   * Hint:
   * const filteredAndSorted = useMemo(() => {
   *   const filtered = filterMovies(DEMO_MOVIES);
   *   return sortMovies(filtered);
   * }, [filters]); // Dependencies: recalculate when filters change
   */

  // Currently: Filtering and sorting on every render (inefficient)
  const filtered = filterMovies(DEMO_MOVIES);
  const filteredAndSorted = sortMovies(filtered);

  // TODO: Replace above with useMemo version for better performance

  /**
   * TODO: Implement "Clear Filters" functionality
   *
   * Learning objective: Resetting state to default values
   *
   * The FilterControls component has a "Clear All" button that calls
   * handleClearFilters, but currently it does nothing.
   *
   * Reset all filters to their initial/default values:
   * - searchQuery: ''
   * - minRating: 0
   * - yearFrom: 1900
   * - yearTo: current year
   * - sortBy: 'rating'
   */
  const handleClearFilters = () => {
    // TODO: Reset filters to default state
    // setFilters({ ... });
  };

  /**
   * TODO: Handle edge case - no results
   *
   * Learning objective: Conditional rendering and user feedback
   *
   * When filters result in zero movies, show a helpful empty state
   * instead of just a blank grid. Include:
   * - A message explaining no results match the filters
   * - Suggestion to adjust filters
   * - "Clear Filters" button as quick action
   */

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">
          Example 4: State Management & Filtering
        </h1>
        <p className="text-slate-300 text-lg mb-2">
          Managing complex state and optimizing performance with React hooks
        </p>
        <div className="text-sm text-slate-400">
          <p className="mb-1">
            <strong className="text-slate-300">Learning Objectives:</strong>
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Multiple useState hooks for related state</li>
            <li>useMemo for expensive calculations</li>
            <li>Array filter() and sort() methods</li>
            <li>Controlled components pattern</li>
            <li>Performance optimization strategies</li>
          </ul>
        </div>
      </div>

      {/* Filter Controls */}
      <FilterControls
        filters={filters}
        onFilterChange={setFilters}
        onClearFilters={handleClearFilters}
      />

      {/* Results Count */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-slate-400">
          Showing <span className="text-white font-semibold">{filteredAndSorted.length}</span> of{' '}
          <span className="text-white font-semibold">{DEMO_MOVIES.length}</span> movies
        </p>
        {filters.searchQuery && (
          <p className="text-sm text-slate-500">
            Searching for: "{filters.searchQuery}"
          </p>
        )}
      </div>

      {/* Movie Grid */}
      {filteredAndSorted.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAndSorted.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        // TODO: Improve this empty state
        <div className="text-center py-16">
          <p className="text-slate-400 text-lg mb-4">No movies match your filters</p>
          <button
            onClick={handleClearFilters}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Learning Notes */}
      <div className="mt-12 p-6 bg-slate-800/30 border border-slate-700 rounded-lg">
        <h3 className="text-lg font-semibold text-white mb-3">Learning Notes</h3>
        <div className="space-y-2 text-sm text-slate-300">
          <p>
            <strong className="text-blue-400">State Management:</strong> This example uses
            multiple useState hooks managed together. For very complex state, consider useReducer.
          </p>
          <p>
            <strong className="text-blue-400">Performance:</strong> useMemo prevents recalculating
            filtered results on every render. Only recalculate when dependencies change.
          </p>
          <p>
            <strong className="text-blue-400">Controlled Components:</strong> FilterControls is
            fully controlled by parent state, demonstrating the controlled component pattern.
          </p>
          <p>
            <strong className="text-blue-400">Array Methods:</strong> filter() and sort() are
            functional programming patterns that don't mutate the original array.
          </p>
        </div>
      </div>
    </div>
  );
}
