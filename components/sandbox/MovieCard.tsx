/**
 * MovieCard Component
 *
 * Learning Objectives:
 * - Component props with TypeScript interfaces
 * - Optional props and default values
 * - Conditional rendering (fallback images)
 * - Next.js Image optimization (if enhanced)
 * - Reusable component design
 *
 * This component displays a movie card with poster, title, and rating.
 * It's designed to be reusable across different examples.
 */

import type { Movie } from '@/lib/tmdb-types';
import { getImageUrl, getYear, formatRating } from '@/lib/tmdb';

/**
 * Props interface for MovieCard component
 *
 * TODO: Add optional props to make this component more flexible
 * Ideas to add:
 * - showOverview?: boolean (to optionally display the movie description)
 * - size?: 'small' | 'medium' | 'large' (for different card sizes)
 * - onClick?: () => void (to handle card clicks)
 * - className?: string (for custom styling)
 */
interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = getImageUrl(movie.poster_path, 'w342');
  const releaseYear = getYear(movie.release_date);

  return (
    <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg overflow-hidden hover:bg-slate-800/70 hover:border-slate-600 transition-all hover:shadow-xl hover:shadow-blue-500/10">
      {/* Movie Poster */}
      <div className="relative aspect-[2/3] bg-slate-900">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={`${movie.title} poster`}
            className="w-full h-full object-cover"
          />
        ) : (
          // TODO: Create a more visually appealing fallback component
          // Ideas:
          // - Add a film reel icon or movie camera SVG
          // - Use a gradient background
          // - Display the first letter of the movie title in large text
          // - Style it to match the overall theme
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
            <div className="text-center">
              <svg
                className="w-16 h-16 text-slate-600 mx-auto mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                />
              </svg>
              <p className="text-slate-500 text-xs">No Image</p>
            </div>
          </div>
        )}
      </div>

      {/* Movie Info */}
      <div className="p-4">
        {/* Title and Year */}
        <h3 className="text-lg font-semibold text-white mb-1 line-clamp-2">
          {movie.title}
        </h3>
        {releaseYear && (
          <p className="text-slate-400 text-sm mb-2">{releaseYear}</p>
        )}

        {/* Rating */}
        {movie.vote_average > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-yellow-500/20 px-2 py-1 rounded">
              <span className="text-yellow-500 text-sm">★</span>
              <span className="text-yellow-500 text-sm font-semibold ml-1">
                {formatRating(movie.vote_average)}
              </span>
            </div>
            <span className="text-slate-500 text-xs">
              {movie.vote_count.toLocaleString()} votes
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
