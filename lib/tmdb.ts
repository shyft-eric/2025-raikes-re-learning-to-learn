/**
 * TMDB API Client Library
 *
 * Provides typed functions for interacting with The Movie Database API.
 * Uses server-side authentication to keep API keys secure.
 *
 * Learning Objectives:
 * - How to build a typed API client
 * - Environment variable usage
 * - Error handling patterns
 * - Helper function design
 */

import type {
  Movie,
  MovieDetails,
  SearchResponse,
  TMDBError,
  ImageSize,
} from './tmdb-types';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';

/**
 * Get the TMDB API access token from environment variables
 */
function getApiToken(): string {
  const token = process.env.TMDB_ACCESS_TOKEN || process.env.TMDB_API_READ_ACCESS_TOKEN;
  if (!token) {
    throw new Error(
      'TMDB_ACCESS_TOKEN is not defined. Please add it to your .env.local file.'
    );
  }
  return token;
}

/**
 * Search for movies by query string
 *
 * @param query - Search term (movie title, keywords, etc.)
 * @returns Promise with search results and pagination info
 *
 * Example:
 *   const results = await searchMovies('matrix');
 *   console.log(results.results); // Array of Movie objects
 */
export async function searchMovies(query: string): Promise<SearchResponse> {
  const token = getApiToken();
  const url = `${TMDB_BASE_URL}/search/movie?query=${encodeURIComponent(
    query
  )}&include_adult=false`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error: TMDBError = await response.json();
    throw new Error(`TMDB API error: ${error.status_message}`);
  }

  const data: SearchResponse = await response.json();
  return data;
}

/**
 * Get detailed information about a specific movie
 *
 * @param id - TMDB movie ID
 * @returns Promise with complete movie details
 *
 * Example:
 *   const movie = await getMovieDetails(603); // The Matrix
 *   console.log(movie.tagline, movie.runtime);
 */
export async function getMovieDetails(id: number): Promise<MovieDetails> {
  const token = getApiToken();
  const url = `${TMDB_BASE_URL}/movie/${id}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error: TMDBError = await response.json();
    throw new Error(`TMDB API error: ${error.status_message}`);
  }

  const data: MovieDetails = await response.json();
  return data;
}

/**
 * Get the full URL for a TMDB image
 *
 * @param path - Image path from TMDB API (e.g., poster_path or backdrop_path)
 * @param size - Desired image size
 * @returns Full URL to the image, or null if path is null
 *
 * Example:
 *   const url = getImageUrl(movie.poster_path, 'w500');
 *   <img src={url} alt={movie.title} />
 */
export function getImageUrl(
  path: string | null,
  size: ImageSize = 'w500'
): string | null {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}${size}${path}`;
}

/**
 * Format a TMDB rating for display
 *
 * @param rating - Vote average from TMDB (0-10 scale)
 * @returns Formatted rating string
 *
 * Example:
 *   formatRating(7.852) => "7.9"
 */
export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

/**
 * Extract year from TMDB release date string
 *
 * @param releaseDate - Release date in YYYY-MM-DD format
 * @returns Year as string, or empty string if invalid
 *
 * Example:
 *   getYear('1999-03-31') => '1999'
 */
export function getYear(releaseDate: string): string {
  if (!releaseDate) return '';
  return releaseDate.split('-')[0];
}
