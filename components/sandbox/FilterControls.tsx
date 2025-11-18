/**
 * FilterControls Component
 *
 * Learning Objectives:
 * - Controlled components pattern
 * - Complex form state management
 * - onChange handlers and event typing
 * - Callback props pattern
 * - Form accessibility (labels, semantic HTML)
 *
 * Provides UI controls for filtering movie results by various criteria.
 * This is a controlled component - all state is managed by the parent.
 */

export interface FilterState {
  searchQuery: string;
  minRating: number;
  yearFrom: number;
  yearTo: number;
  sortBy: 'rating' | 'year' | 'title';
}

interface FilterControlsProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export function FilterControls({
  filters,
  onFilterChange,
  onClearFilters,
}: FilterControlsProps) {
  // Helper to update a single filter value
  const updateFilter = (key: keyof FilterState, value: string | number) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Filters</h2>
        <button
          onClick={onClearFilters}
          className="px-3 py-1 text-sm text-slate-400 hover:text-white transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Search Query */}
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-slate-300 mb-2">
            Search
          </label>
          <input
            id="search"
            type="text"
            value={filters.searchQuery}
            onChange={(e) => updateFilter('searchQuery', e.target.value)}
            placeholder="Movie title..."
            className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Minimum Rating */}
        <div>
          <label htmlFor="rating" className="block text-sm font-medium text-slate-300 mb-2">
            Min Rating: {filters.minRating.toFixed(1)}
          </label>
          <input
            id="rating"
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={filters.minRating}
            onChange={(e) => updateFilter('minRating', parseFloat(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>0</span>
            <span>10</span>
          </div>
        </div>

        {/* Year Range */}
        <div>
          <label htmlFor="yearFrom" className="block text-sm font-medium text-slate-300 mb-2">
            Year Range
          </label>
          <div className="flex gap-2 items-center">
            <input
              id="yearFrom"
              type="number"
              value={filters.yearFrom}
              onChange={(e) => updateFilter('yearFrom', parseInt(e.target.value) || 1900)}
              min="1900"
              max={new Date().getFullYear()}
              className="w-full px-2 py-2 bg-slate-900 border border-slate-700 rounded-md text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <span className="text-slate-500">to</span>
            <input
              id="yearTo"
              type="number"
              value={filters.yearTo}
              onChange={(e) => updateFilter('yearTo', parseInt(e.target.value) || new Date().getFullYear())}
              min="1900"
              max={new Date().getFullYear()}
              className="w-full px-2 py-2 bg-slate-900 border border-slate-700 rounded-md text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Sort By */}
        <div>
          <label htmlFor="sortBy" className="block text-sm font-medium text-slate-300 mb-2">
            Sort By
          </label>
          <select
            id="sortBy"
            value={filters.sortBy}
            onChange={(e) => updateFilter('sortBy', e.target.value)}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="rating">Rating (High to Low)</option>
            <option value="year">Year (Newest First)</option>
            <option value="title">Title (A-Z)</option>
          </select>
        </div>
      </div>
    </div>
  );
}
