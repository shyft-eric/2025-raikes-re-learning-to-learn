/**
 * Hardcoded Movie Data for Sandbox Example 2
 *
 * This file provides reliable demo data for the Component Props example.
 * Using hardcoded AI-themed movies ensures the demo works even if
 * the TMDB API is slow or unavailable during presentation.
 *
 * Data structure matches the TMDB Movie interface exactly.
 */

import type { Movie } from './tmdb-types';

/**
 * Curated list of AI and sci-fi themed movies
 * These movies align with the presentation's theme of AI-assisted learning
 */
export const DEMO_MOVIES: Movie[] = [
  {
    id: 603,
    title: 'The Matrix',
    original_title: 'The Matrix',
    overview:
      'Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.',
    poster_path: '/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    backdrop_path: '/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg',
    release_date: '1999-03-31',
    vote_average: 8.2,
    vote_count: 23000,
    popularity: 80.5,
    adult: false,
    genre_ids: [28, 878],
    original_language: 'en',
    video: false,
  },
  {
    id: 218,
    title: 'The Terminator',
    original_title: 'The Terminator',
    overview:
      'In the post-apocalyptic future, reigning tyrannical supercomputers teleport a cyborg assassin known as the "Terminator" back to 1984 to kill Sarah Connor, whose unborn son is destined to lead insurgents against 21st century mechanical hegemony.',
    poster_path: '/qvktm0BHcnmDpul4Hz01GIazWPr.jpg',
    backdrop_path: '/6yFoLNQgFdVbA8TZMdfgVpszOla.jpg',
    release_date: '1984-10-26',
    vote_average: 7.7,
    vote_count: 11000,
    popularity: 65.3,
    adult: false,
    genre_ids: [28, 53, 878],
    original_language: 'en',
    video: false,
  },
  {
    id: 27205,
    title: 'Inception',
    original_title: 'Inception',
    overview:
      'Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: "inception", the implantation of another person\'s idea into a target\'s subconscious.',
    poster_path: '/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    backdrop_path: '/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
    release_date: '2010-07-16',
    vote_average: 8.4,
    vote_count: 33000,
    popularity: 95.2,
    adult: false,
    genre_ids: [28, 878, 53],
    original_language: 'en',
    video: false,
  },
  {
    id: 157336,
    title: 'Interstellar',
    original_title: 'Interstellar',
    overview:
      'The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.',
    poster_path: '/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop_path: '/pbrkL804c8yAv3zBZR4QPEafpAR.jpg',
    release_date: '2014-11-07',
    vote_average: 8.4,
    vote_count: 31000,
    popularity: 120.5,
    adult: false,
    genre_ids: [12, 18, 878],
    original_language: 'en',
    video: false,
  },
  {
    id: 335984,
    title: 'Blade Runner 2049',
    original_title: 'Blade Runner 2049',
    overview:
      'Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what\'s left of society into chaos.',
    poster_path: '/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
    backdrop_path: '/ilRyazdMJwN05exqhwK4tMKBYZs.jpg',
    release_date: '2017-10-04',
    vote_average: 7.6,
    vote_count: 13000,
    popularity: 70.8,
    adult: false,
    genre_ids: [878, 18],
    original_language: 'en',
    video: false,
  },
  {
    id: 78,
    title: 'Blade Runner',
    original_title: 'Blade Runner',
    overview:
      'In the smog-choked dystopian Los Angeles of 2019, blade runner Rick Deckard is called out of retirement to terminate a quartet of replicants who have escaped to Earth seeking their creator for a way to extend their short life spans.',
    poster_path: '/63N9uy8nd9j7Eog2axPQ8lbr3Wj.jpg',
    backdrop_path: '/p64TtbZGCElxQHpAMWmDHkWJlH2.jpg',
    release_date: '1982-06-25',
    vote_average: 7.9,
    vote_count: 12500,
    popularity: 55.4,
    adult: false,
    genre_ids: [878, 18, 53],
    original_language: 'en',
    video: false,
  },
  {
    id: 329865,
    title: 'Arrival',
    original_title: 'Arrival',
    overview:
      'Taking place after alien crafts land around the world, an expert linguist is recruited by the military to determine whether they come in peace or are a threat.',
    poster_path: '/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg',
    backdrop_path: '/yIZ1xendyqKvY3FGeeUYUd5X9Mm.jpg',
    release_date: '2016-11-11',
    vote_average: 7.6,
    vote_count: 15500,
    popularity: 82.3,
    adult: false,
    genre_ids: [878, 18, 9648],
    original_language: 'en',
    video: false,
  },
  {
    id: 68718,
    title: 'Her',
    original_title: 'Her',
    overview:
      'In the not so distant future, Theodore, a lonely writer purchases a newly developed operating system designed to meet the user\'s every need. To Theodore\'s surprise, a romantic relationship develops between him and his operating system.',
    poster_path: '/lEIaL12hSkqqe83kgADkbUqEnvk.jpg',
    backdrop_path: '/kKSdv4YRyPXjRpBNq5GK0gxFxyA.jpg',
    release_date: '2013-12-18',
    vote_average: 7.9,
    vote_count: 14000,
    popularity: 58.7,
    adult: false,
    genre_ids: [18, 10749, 878],
    original_language: 'en',
    video: false,
  },
];
