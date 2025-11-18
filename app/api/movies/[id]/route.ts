/**
 * TMDB Movie Details API Route
 *
 * Server-side endpoint for fetching detailed movie information by ID.
 * Demonstrates Next.js dynamic route parameters.
 *
 * Learning Objectives:
 * - Dynamic route parameters in API routes
 * - Type coercion and validation
 * - 404 handling for missing resources
 * - TypeScript for route context
 *
 * Usage:
 *   GET /api/movies/603  (The Matrix)
 */

import { NextRequest, NextResponse } from 'next/server';
import { getMovieDetails } from '@/lib/tmdb';
import type { MovieDetails } from '@/lib/tmdb-types';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Extract ID from route parameters
    const { id: idParam } = await params;
    const id = parseInt(idParam, 10);

    // Validate ID is a valid number
    if (isNaN(id) || id <= 0) {
      return NextResponse.json(
        { error: 'Invalid movie ID. Must be a positive number.' },
        { status: 400 }
      );
    }

    // Fetch movie details from TMDB
    const movie: MovieDetails = await getMovieDetails(id);

    // Return successful response
    return NextResponse.json(movie, { status: 200 });
  } catch (error) {
    console.error('Movie details API error:', error);

    // Check if it's a 404 (movie not found)
    if (
      error instanceof Error &&
      error.message.includes('The resource you requested could not be found')
    ) {
      return NextResponse.json(
        { error: 'Movie not found' },
        { status: 404 }
      );
    }

    // Return generic error for other failures
    return NextResponse.json(
      {
        error: 'Failed to fetch movie details',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
