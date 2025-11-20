'use client';

/**
 * Example 3: Figma to Code - Movie Browsing App
 *
 * This example demonstrates translating a Figma design into a functional
 * React component using Tailwind CSS. Students learn to interpret visual
 * designs and implement them with modern web technologies.
 */

import { useState } from 'react';
import { DEMO_MOVIES } from '@/lib/hardcoded-movies';
import type { Movie } from '@/lib/tmdb-types';

type Screen = 'home' | 'detail' | 'watchlist';
type Category = 'now-playing' | 'upcoming' | 'top-rated' | 'popular';

// Genre ID to name mapping (from TMDB)
const GENRE_MAP: Record<number, string> = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Science Fiction',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

export default function Example3Page() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [watchlist, setWatchlist] = useState<Movie[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category>('now-playing');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'about' | 'reviews' | 'cast'>('about');

  // Use first 5 movies for demo
  const movies = DEMO_MOVIES.slice(0, 5);

  const toggleWatchlist = (movie: Movie) => {
    setWatchlist((prev) => {
      const exists = prev.find((m) => m.id === movie.id);
      if (exists) {
        return prev.filter((m) => m.id !== movie.id);
      } else {
        return [...prev, movie];
      }
    });
  };

  const isInWatchlist = (movieId: number) => {
    return watchlist.some((m) => m.id === movieId);
  };

  const getGenreNames = (genreIds: number[]) => {
    return genreIds.map((id) => GENRE_MAP[id] || 'Unknown').join(', ');
  };

  const getYear = (dateString: string) => {
    return new Date(dateString).getFullYear();
  };

  // Mock runtime calculation (in real app, would come from API)
  const getRuntime = (movie: Movie) => {
    return Math.floor(120 + movie.popularity % 60); // Mock runtime
  };

  const formatRuntime = (minutes: number) => {
    return `${minutes} minutes`;
  };

  const getImageUrl = (path: string | null, size: 'w342' | 'w500' | 'original' = 'w500') => {
    if (!path) return '/placeholder-movie.jpg';
    return `https://image.tmdb.org/t/p/${size}${path}`;
  };

  // Home Screen Component
  const HomeScreen = () => (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="px-12 pt-12 pb-8">
        <h1 className="text-4xl font-bold mb-8">What do you want to watch?</h1>

        {/* Search Bar */}
        <div className="relative max-w-xl mb-12">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 rounded-full px-6 py-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <svg
            className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Category Filters */}
        <div className="flex gap-8 mb-8">
          {[
            { key: 'now-playing', label: 'Now playing' },
            { key: 'upcoming', label: 'Upcoming' },
            { key: 'top-rated', label: 'Top rated' },
            { key: 'popular', label: 'Popular' },
          ].map((category) => (
            <button
              key={category.key}
              onClick={() => setSelectedCategory(category.key as Category)}
              className={`text-lg pb-2 border-b-2 transition-colors ${
                selectedCategory === category.key
                  ? 'text-white border-blue-500'
                  : 'text-slate-400 border-transparent hover:text-white'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Movie Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {movies.map((movie, index) => (
            <div
              key={movie.id}
              className="cursor-pointer group"
              onClick={() => {
                setSelectedMovie(movie);
                setCurrentScreen('detail');
              }}
            >
              <div className="relative mb-4 rounded-2xl overflow-hidden aspect-[2/3]">
                <img
                  src={getImageUrl(movie.poster_path)}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-0 left-0 w-16 h-16 flex items-center justify-center">
                  <span className="text-5xl font-bold text-slate-800/50">{index + 1}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800">
        <div className="flex justify-around py-4 px-12 max-w-4xl mx-auto">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1 ${
              currentScreen === 'home' ? 'text-blue-500' : 'text-slate-400'
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span className="text-xs">Search</span>
          </button>
          <button
            onClick={() => setCurrentScreen('watchlist')}
            className={`flex flex-col items-center gap-1 ${
              currentScreen === 'watchlist' ? 'text-blue-500' : 'text-slate-400'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
            <span className="text-xs">Watch list</span>
          </button>
        </div>
      </nav>
    </div>
  );

  // Detail Screen Component
  const DetailScreen = () => {
    if (!selectedMovie) return null;

    const runtime = getRuntime(selectedMovie);
    const genreNames = getGenreNames(selectedMovie.genre_ids);

    return (
      <div className="min-h-screen bg-slate-950 text-white pb-24">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6">
          <button
            onClick={() => setCurrentScreen('home')}
            className="flex items-center gap-2 text-white hover:text-slate-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <h2 className="text-xl font-semibold">Detail</h2>
          <button
            onClick={() => toggleWatchlist(selectedMovie)}
            className="text-white hover:text-blue-500"
          >
            <svg
              className="w-7 h-7"
              fill={isInWatchlist(selectedMovie.id) ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
          </button>
        </div>

        {/* Movie Poster/Backdrop */}
        <div className="relative w-full max-w-4xl mx-auto mb-8 px-8">
          <div className="relative rounded-2xl overflow-hidden aspect-video">
            <img
              src={getImageUrl(selectedMovie.backdrop_path || selectedMovie.poster_path, 'original')}
              alt={selectedMovie.title}
              className="w-full h-full object-cover"
            />
            {/* Smaller poster overlay */}
            <div className="absolute bottom-4 left-4 w-32 rounded-lg overflow-hidden shadow-2xl">
              <img
                src={getImageUrl(selectedMovie.poster_path)}
                alt={selectedMovie.title}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Movie Info */}
        <div className="px-8 max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-orange-500 text-xl">★</span>
            <span className="text-orange-500 text-xl font-semibold">
              {selectedMovie.vote_average.toFixed(1)}
            </span>
          </div>

          <h1 className="text-3xl font-bold mb-4">{selectedMovie.title}</h1>

          {/* Metadata */}
          <div className="flex items-center gap-4 text-slate-400 mb-6">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{getYear(selectedMovie.release_date)}</span>
            </div>
            <span>|</span>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{formatRuntime(runtime)}</span>
            </div>
            <span>|</span>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                />
              </svg>
              <span>{genreNames}</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-8 border-b border-slate-800 mb-6">
            {[
              { key: 'about', label: 'About Movie' },
              { key: 'reviews', label: 'Reviews' },
              { key: 'cast', label: 'Cast' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`pb-4 px-2 border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? 'text-white border-blue-500'
                    : 'text-slate-400 border-transparent hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'about' && (
            <div className="text-slate-300 leading-relaxed">{selectedMovie.overview}</div>
          )}
          {activeTab === 'reviews' && (
            <div className="text-slate-400 italic">Reviews coming soon...</div>
          )}
          {activeTab === 'cast' && <div className="text-slate-400 italic">Cast coming soon...</div>}
        </div>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800">
          <div className="flex justify-around py-4 px-12 max-w-4xl mx-auto">
            <button
              onClick={() => setCurrentScreen('home')}
              className={`flex flex-col items-center gap-1 ${
                currentScreen === 'home' ? 'text-blue-500' : 'text-slate-400'
              }`}
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              <span className="text-xs">Home</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-slate-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <span className="text-xs">Search</span>
            </button>
            <button
              onClick={() => setCurrentScreen('watchlist')}
              className={`flex flex-col items-center gap-1 ${
                currentScreen === 'watchlist' ? 'text-blue-500' : 'text-slate-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                />
              </svg>
              <span className="text-xs">Watch list</span>
            </button>
          </div>
        </nav>
      </div>
    );
  };

  // Watchlist Screen Component
  const WatchlistScreen = () => (
    <div className="min-h-screen bg-slate-950 text-white pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-8 py-6 border-b border-slate-800">
        <button
          onClick={() => setCurrentScreen('home')}
          className="flex items-center gap-2 text-white hover:text-slate-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <h2 className="text-xl font-semibold">Watch list</h2>
        <div className="w-6" />
      </div>

      {/* Watchlist Content */}
      <div className="px-8 py-6 max-w-3xl mx-auto">
        {watchlist.length === 0 ? (
          <div className="text-center text-slate-400 py-12">
            <svg
              className="w-16 h-16 mx-auto mb-4 opacity-50"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
            <p className="text-lg">Your watch list is empty</p>
            <p className="text-sm mt-2">Add movies from the home screen to save them here</p>
          </div>
        ) : (
          <div className="space-y-6">
            {watchlist.map((movie) => (
              <div
                key={movie.id}
                className="flex gap-4 cursor-pointer group"
                onClick={() => {
                  setSelectedMovie(movie);
                  setCurrentScreen('detail');
                }}
              >
                <div className="w-32 flex-shrink-0 rounded-lg overflow-hidden">
                  <img
                    src={getImageUrl(movie.poster_path, 'w342')}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-500 transition-colors">
                    {movie.title}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-orange-500">★</span>
                    <span className="text-orange-500 font-semibold">
                      {movie.vote_average.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-400 mb-3">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                        />
                      </svg>
                      <span>{getGenreNames(movie.genre_ids).split(',')[0]}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span>{getYear(movie.release_date)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>{formatRuntime(getRuntime(movie))}</span>
                    </div>
                  </div>
                  <p className="text-slate-400 text-sm line-clamp-2">{movie.overview}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800">
        <div className="flex justify-around py-4 px-12 max-w-4xl mx-auto">
          <button
            onClick={() => setCurrentScreen('home')}
            className={`flex flex-col items-center gap-1 ${
              currentScreen === 'home' ? 'text-blue-500' : 'text-slate-400'
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span className="text-xs">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span className="text-xs">Search</span>
          </button>
          <button
            onClick={() => setCurrentScreen('watchlist')}
            className={`flex flex-col items-center gap-1 ${
              currentScreen === 'watchlist' ? 'text-blue-500' : 'text-slate-400'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
              />
            </svg>
            <span className="text-xs">Watch list</span>
          </button>
        </div>
      </nav>
    </div>
  );

  // Render current screen
  return (
    <>
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'detail' && <DetailScreen />}
      {currentScreen === 'watchlist' && <WatchlistScreen />}
    </>
  );
}
