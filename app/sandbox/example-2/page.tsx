/**
 * Example 2: Movie Cards with Component Props
 *
 * Learning Objectives:
 * - Component props and TypeScript interfaces
 * - Component composition and reusability
 * - CSS Grid layouts with Tailwind
 * - Responsive design patterns
 * - Mapping data to components
 *
 * This example demonstrates building reusable components with props.
 * We use hardcoded AI-themed movie data for reliability during demos.
 */

import { DEMO_MOVIES } from '@/lib/hardcoded-movies';
import { MovieCard } from '@/components/sandbox/MovieCard';

export default function Example2Page() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-3">
          Example 2: Movie Cards
        </h1>
        <p className="text-slate-300 text-lg mb-2">
          Building reusable components with TypeScript props. This example uses
          hardcoded AI-themed movies for demo reliability.
        </p>
        <p className="text-slate-400 text-sm">
          Featuring: {DEMO_MOVIES.length} iconic AI and sci-fi films
        </p>
      </div>

      {/* Movie Grid */}
      {/* TODO: Add responsive grid classes for better mobile/tablet/desktop experience
       * Current: Single column (works but not optimal)
       * Try:
       * - grid-cols-1 (mobile)
       * - sm:grid-cols-2 (tablets)
       * - md:grid-cols-3 (small desktops)
       * - lg:grid-cols-4 (large desktops)
       * This ensures the layout adapts to different screen sizes
       */}
      <div className="grid grid-cols-1 gap-6">
        {DEMO_MOVIES.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {/* Learning Notes */}
      <div className="mt-12 bg-blue-900/20 border border-blue-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-400 mb-3">
          Key Concepts Demonstrated
        </h3>
        <ul className="space-y-2 text-slate-300 text-sm">
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>
              <strong>Component Props:</strong> The MovieCard component receives
              movie data via props with a TypeScript interface ensuring type safety
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>
              <strong>Reusability:</strong> The same MovieCard component can be
              used throughout the app with different movie data
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>
              <strong>CSS Grid:</strong> Tailwind's grid utilities make it easy
              to create responsive layouts that adapt to screen size
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>
              <strong>Array Mapping:</strong> We use .map() to transform the
              DEMO_MOVIES array into React components efficiently
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-blue-400 mr-2">•</span>
            <span>
              <strong>Hardcoded Data:</strong> Using static data ensures the
              demo works reliably even if the API is slow or unavailable
            </span>
          </li>
        </ul>

        {/* Code Example */}
        <div className="mt-6 bg-slate-900/50 rounded-lg p-4 border border-slate-700">
          <p className="text-slate-400 text-xs mb-2 font-mono">
            Example Component Usage:
          </p>
          <pre className="text-green-400 text-xs font-mono overflow-x-auto">
            {`<MovieCard movie={movieData} />`}
          </pre>
          <p className="text-slate-500 text-xs mt-2">
            The MovieCard component is defined in{' '}
            <code className="text-blue-400">components/sandbox/MovieCard.tsx</code>
          </p>
        </div>
      </div>

      {/* TODO Section */}
      <div className="mt-8 bg-purple-900/20 border border-purple-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-purple-400 mb-3">
          Learning Opportunities (TODOs)
        </h3>
        <ul className="space-y-2 text-slate-300 text-sm">
          <li className="flex items-start">
            <span className="text-purple-400 mr-2">1.</span>
            <span>
              <strong>MovieCard Props:</strong> Open{' '}
              <code className="text-purple-300 text-xs bg-slate-800 px-1 rounded">
                components/sandbox/MovieCard.tsx
              </code>{' '}
              and complete the MovieCardProps interface with optional props (see TODO)
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-400 mr-2">2.</span>
            <span>
              <strong>Responsive Grid:</strong> Update the grid classes in this
              file to be responsive (see TODO above)
            </span>
          </li>
          <li className="flex items-start">
            <span className="text-purple-400 mr-2">3.</span>
            <span>
              <strong>Fallback Image:</strong> Enhance the "No Image" placeholder
              in MovieCard.tsx to be more visually appealing (see TODO)
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
