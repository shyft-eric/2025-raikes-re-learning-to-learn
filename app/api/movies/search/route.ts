/**
 * TMDB Movie Search API Route
 *
 * Server-side API endpoint that proxies requests to TMDB.
 * This keeps the API key secure on the server side.
 *
 * Learning Objectives:
 * - Next.js API route handlers (App Router)
 * - Server-side API proxying for security
 * - Request validation and error handling
 * - TypeScript for API responses
 *
 * Usage:
 *   GET /api/movies/search?query=matrix
 */

import { NextRequest, NextResponse } from 'next/server';
import { searchMovies } from '@/lib/tmdb';
import type { SearchResponse } from '@/lib/tmdb-types';

export async function GET(request: NextRequest) {
  try {
    // Extract query parameter from URL
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('query');

    // Validate query parameter
    if (!query || query.trim().length === 0) {
      return NextResponse.json(
        { error: 'Query parameter is required' },
        { status: 400 }
      );
    }

    // TODO: Add minimum length validation (e.g., query.length >= 2)
    // This helps avoid unnecessary API calls for single characters

    // Call TMDB API using our client library
    const results: SearchResponse = await searchMovies(query);

    // Return successful response with typed data
    return NextResponse.json(results, { status: 200 });
  } catch (error) {
    // Log error for debugging (in production, use proper logging)
    console.error('Search API error:', error);

    // Return user-friendly error message
    return NextResponse.json(
      {
        error: 'Failed to search movies',
        message: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
