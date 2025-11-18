# Research: Sandbox Demo Feature with TMDB API

## Summary

This research document covers the implementation of a progressive learning sandbox feature using The Movie Database (TMDB) API. The feature consists of 5 example pages that teach Next.js and React concepts through hands-on movie database interactions, designed for university students learning AI-assisted development.

## Feature Understanding

### What the User is Requesting

A live demonstration sandbox for a university talk that teaches Next.js/React concepts through 5 progressively complex examples:

1. **Example 1**: Basic TMDB API movie search - API fundamentals
2. **Example 2**: Movie card components with hardcoded data - Component architecture
3. **Example 3**: Figma mockup to code translation - Design-to-code workflow
4. **Example 4**: State management and filtering - Complex state patterns
5. **Example 5**: Error handling and loading states - Production-ready UX

### Core Requirements

- Educational sandbox environment at `/sandbox` with 5 example routes
- Integration with TMDB API for real movie data
- Each example demonstrates specific learning objectives
- "Coloring book" style scaffolds with intentional gaps for learners
- Companion learning guides created by Coloring Book agent
- University student skill level (intermediate programming knowledge)

### User Goals and Use Cases

- **Educators**: Demonstrate AI-assisted learning patterns in live presentation
- **Students**: Learn by filling gaps in working code examples
- **Presentation**: Show real-world API integration in teaching context
- **Meta-demonstration**: The sandbox itself exemplifies AI-assisted development

### Scope Boundaries

**In Scope:**
- 5 example pages with distinct learning objectives
- TMDB API integration for search and movie details
- Hardcoded movie data for Example 2
- Basic error handling and loading states
- Responsive layouts using Tailwind CSS
- TypeScript typing throughout

**Out of Scope:**
- User authentication or personalization
- Database persistence of user data
- Advanced features (watchlists, reviews, recommendations)
- Production-level caching infrastructure
- Comprehensive test coverage (focus on demonstration)

## Recommendations

### TMDB API Integration

**Recommended Approach:** Server-side API calls using Next.js API routes

**Justification:**
- Keeps API key secure (never exposed to client)
- Avoids CORS issues
- Allows request throttling and caching
- Demonstrates Next.js best practices for API integration

**Specific Implementation:**
```typescript
// app/api/movies/search/route.ts
// app/api/movies/[id]/route.ts
```

### TypeScript Client Library

**Recommendation:** Create custom typed client in `lib/tmdb.ts`

**Justification:**
- Full control over error handling
- Educational value (students see the implementation)
- Lightweight (no external dependencies)
- Demonstrates TypeScript best practices

**Alternative Considered:** `tmdb-typescript-api` npm package
- **Pros:** Ready-made, fully typed
- **Cons:** Black box for learning, adds dependency
- **Decision:** Build custom client for educational transparency

### Data Strategy

**Example 1-4:** Real TMDB API calls
**Example 2 Specifically:** Hardcoded movie data with TMDB structure

**Hardcoded Movie Data Recommendations:**
```typescript
// lib/hardcoded-movies.ts
const DEMO_MOVIES = [
  // AI-themed films for thematic alignment
  { id: 603, title: "The Matrix", ... },
  { id: 218, title: "The Terminator", ... },
  { id: 157336, title: "Interstellar", ... },
  { id: 27205, title: "Inception", ... },
  { id: 335984, title: "Blade Runner 2049", ... },
  { id: 78, title: "Blade Runner", ... },
  { id: 68718, title: "Django Unchained", ... }, // Tarantino for variety
  { id: 13, title: "Forrest Gump", ... }, // Classic for contrast
];
```

### Route Structure

**Recommendation:**
```
/sandbox                    # Landing page with example cards
/sandbox/example-1          # API Search
/sandbox/example-2          # Component Props
/sandbox/example-3          # Figma to Code
/sandbox/example-4          # State Management
/sandbox/example-5          # Error Handling
```

**Layout Strategy:**
- Shared layout with navigation between examples
- Breadcrumb navigation (Sandbox > Example N)
- "View Learning Guide" link to coloring book content
- Code snippet viewers for key implementations

## Best Practices

### TMDB API Usage

1. **Authentication**
   - Store API key in `.env.local` as `TMDB_API_KEY`
   - Use `TMDB_API_READ_ACCESS_TOKEN` for Bearer token auth (preferred)
   - Never expose keys in client-side code

2. **Rate Limiting**
   - TMDB allows 50 requests/second, 20 connections per IP
   - For demonstration purposes, basic throttling is sufficient
   - Consider simple in-memory cache for repeated searches

3. **Error Handling**
   - Handle network failures gracefully
   - Show user-friendly error messages
   - Demonstrate error boundaries in Example 5

4. **Image Loading**
   - Use TMDB image CDN: `https://image.tmdb.org/t/p/{size}/{path}`
   - Recommended sizes: `w500` for cards, `original` for details
   - Use Next.js `<Image>` component with `loader` prop

### Next.js Patterns

1. **API Routes**
   - Keep API logic server-side
   - Use route handlers (App Router): `app/api/*/route.ts`
   - Return typed responses with proper error codes

2. **Component Architecture**
   - Separate presentation from data fetching
   - Use server components where appropriate
   - Client components only for interactivity (search, filters)

3. **TypeScript Typing**
   - Type all API responses
   - Use interfaces for component props
   - Demonstrate proper type inference

### Educational Code Patterns

1. **Progressive Complexity**
   - Start simple (single API call)
   - Add layers (components, state, error handling)
   - Each example builds on previous concepts

2. **Intentional Gaps**
   - Leave TODOs with clear instructions
   - Provide type signatures as scaffolding
   - Include hints in comments

3. **Working Code First**
   - All examples should compile and run
   - Gaps should be enhancements, not blockers
   - "Fill in the blank" not "fix the broken code"

## Technical Requirements

### Dependencies

**Required npm Packages:**
- No additional packages needed beyond current Next.js setup
- Use native `fetch` for API calls
- Tailwind CSS already installed

**Optional but Recommended:**
- `@types/node` - TypeScript types for Node.js (likely already present)

### Environment Variables

**File:** `.env.local`
```env
TMDB_API_READ_ACCESS_TOKEN=eyJhbGciOiJIUzI1NiJ9...
# OR
TMDB_API_KEY=your_api_key_here
```

**Documentation Needed:**
- README section on obtaining TMDB API key
- Link to https://www.themoviedb.org/settings/api
- Instructions for adding to `.env.local`

### File Structure

```
app/
  sandbox/
    page.tsx                        # Landing page
    layout.tsx                      # Shared layout
    example-1/
      page.tsx                      # API Search example
    example-2/
      page.tsx                      # Component Props example
    example-3/
      page.tsx                      # Figma to Code example
    example-4/
      page.tsx                      # State Management example
    example-5/
      page.tsx                      # Error Handling example
  api/
    movies/
      search/
        route.ts                    # Search endpoint
      [id]/
        route.ts                    # Movie details endpoint

lib/
  tmdb.ts                           # TMDB client functions
  tmdb-types.ts                     # TypeScript interfaces
  hardcoded-movies.ts               # Demo data for Example 2

components/
  sandbox/
    MovieCard.tsx                   # Reusable movie card
    SearchBar.tsx                   # Search input component
    FilterControls.tsx              # Filter UI for Example 4
    LoadingSpinner.tsx              # Loading state
    ErrorBoundary.tsx               # Error handling
```

### TypeScript Types Needed

```typescript
// lib/tmdb-types.ts

export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  adult: boolean;
  genre_ids: number[];
  original_language: string;
  video: boolean;
}

export interface MovieDetails extends Movie {
  budget: number;
  genres: Genre[];
  homepage: string;
  imdb_id: string;
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  revenue: number;
  runtime: number;
  status: string;
  tagline: string;
}

export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SearchResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface TMDBError {
  status_code: number;
  status_message: string;
  success: false;
}
```

## Educational Goals

### Example 1: Basic TMDB API Movie Search

**Learning Objectives:**
- Understanding async/await patterns
- API authentication (server-side)
- TypeScript response typing
- Basic error handling with try/catch
- Rendering lists of data

**Key Concepts:**
- Next.js API routes (server-side proxying)
- Fetch API usage
- JSON parsing and typing
- Environment variables

**Intentional Gaps:**
- TODO: Add query parameter validation
- TODO: Implement basic search debouncing
- TODO: Add "No results" empty state

**Student Actions:**
- Complete the search query validation
- Add debouncing logic
- Style the empty state message

### Example 2: Movie Card Components with Hardcoded Data

**Learning Objectives:**
- Component props and TypeScript interfaces
- Flexbox/Grid layout with Tailwind
- Component reusability
- Image optimization with Next.js Image
- Responsive design principles

**Key Concepts:**
- Props destructuring
- CSS Grid for responsive layouts
- Tailwind utility classes
- Image loaders and sizes

**Intentional Gaps:**
- TODO: Complete MovieCard component props interface
- TODO: Add responsive grid classes
- TODO: Implement fallback for missing posters

**Student Actions:**
- Define complete TypeScript interface
- Add Tailwind responsive breakpoints
- Create placeholder image component

### Example 3: Figma Mockup to Code Translation

**Learning Objectives:**
- Design-to-code translation workflow
- Tailwind CSS utility-first styling
- Visual hierarchy and spacing
- Typography and color systems
- Layout composition

**Key Concepts:**
- Interpreting design specifications
- Tailwind spacing scale (p-4, m-6, etc.)
- Flexbox for complex layouts
- Custom color classes
- Hover states and transitions

**Intentional Gaps:**
- TODO: Match exact spacing from Figma (provided as comments)
- TODO: Implement hover effects
- TODO: Add responsive breakpoints

**Student Actions:**
- Apply Tailwind classes to match design
- Add interactive states
- Test responsive behavior

### Example 4: State Management and Filtering

**Learning Objectives:**
- Complex state with multiple filters
- useMemo for computed values
- Form controls (select, checkbox, range)
- Array filtering and sorting
- Performance considerations

**Key Concepts:**
- useState for multiple filter states
- useMemo for expensive computations
- Controlled form inputs
- Array methods (filter, sort)
- Preventing unnecessary re-renders

**Intentional Gaps:**
- TODO: Implement genre filter logic
- TODO: Add useMemo for filtered results
- TODO: Create year range filter

**Student Actions:**
- Complete filter state management
- Optimize with useMemo
- Add additional filter controls

### Example 5: Error Handling and Loading States

**Learning Objectives:**
- Error boundaries in React
- Loading UI patterns
- Network error handling
- Retry logic
- User feedback best practices

**Key Concepts:**
- Error boundary implementation
- Suspense and loading states
- Async error handling patterns
- Graceful degradation
- Accessibility for loading states

**Intentional Gaps:**
- TODO: Implement ErrorBoundary fallback UI
- TODO: Add retry button functionality
- TODO: Create skeleton loading states

**Student Actions:**
- Build error boundary component
- Implement retry mechanism
- Design skeleton screens

## Integration with Coloring Book Agent

### Coloring Book Directory Structure

```
.claude/features/sandbox-demo/coloring-book/
  example-1-api-search.md
  example-2-components.md
  example-3-figma-to-code.md
  example-4-state-management.md
  example-5-error-handling.md
```

### Learning Guide Format

Each coloring book guide should include:

1. **Overview** - What the example demonstrates
2. **Prerequisites** - Required knowledge
3. **Key Concepts** - Core ideas being taught
4. **Step-by-Step** - Guided implementation
5. **Challenge Tasks** - Extensions for advanced learners
6. **Common Pitfalls** - What to watch out for
7. **Next Steps** - Link to next example

### Scaffolding Strategy

**Principle:** Code should compile and run, but be incomplete

**Levels of Scaffolding:**

1. **Type-Level Scaffolds** (Highest Level)
   ```typescript
   interface MovieCardProps {
     // TODO: Add required props
   }
   ```

2. **Function Signatures** (Medium Level)
   ```typescript
   function filterMoviesByGenre(movies: Movie[], genre: string): Movie[] {
     // TODO: Implement filter logic
     return movies;
   }
   ```

3. **Implementation Gaps** (Lower Level)
   ```typescript
   function SearchBar() {
     const [query, setQuery] = useState('');
     // TODO: Add debouncing

     return (
       <input
         value={query}
         onChange={(e) => setQuery(e.target.value)}
         // TODO: Add styling
       />
     );
   }
   ```

### Skill Level Targeting

**Target Audience:** University students with:
- Basic JavaScript/TypeScript knowledge
- Familiarity with React fundamentals
- Understanding of HTML/CSS
- Command line comfort

**Avoid:**
- Overly simplistic explanations (not high school level)
- Assuming advanced CS concepts (algorithms, data structures)
- Production-level concerns (authentication, database design)

**Focus On:**
- Modern web development patterns
- Real-world API integration
- Developer tool usage
- AI-assisted learning techniques

## Implementation Considerations

### Potential Challenges

1. **TMDB API Key Management**
   - **Challenge:** Students need their own keys for local development
   - **Solution:** Clear documentation with screenshots
   - **Alternative:** Provide demo API endpoint with rate limiting

2. **Image Loading Performance**
   - **Challenge:** TMDB images can be slow to load
   - **Solution:** Use Next.js Image component with proper sizing
   - **Consideration:** Demonstrate loading states in Example 5

3. **TypeScript Complexity**
   - **Challenge:** TMDB response types are complex
   - **Solution:** Provide complete types, focus on usage not definition
   - **Note:** Types are scaffolding, not the lesson

4. **Search Debouncing**
   - **Challenge:** Too many API calls during typing
   - **Solution:** Implement in Example 1, explain in coloring book
   - **Learning Moment:** Performance optimization awareness

### Edge Cases to Handle

1. **Missing Poster Images**
   - Provide placeholder component
   - Demonstrate conditional rendering

2. **Empty Search Results**
   - User-friendly empty state
   - Suggestions for better search

3. **API Errors**
   - Network failures
   - Rate limiting (unlikely in demo)
   - Invalid responses

4. **Long Movie Titles/Overviews**
   - Text truncation with Tailwind (`line-clamp`)
   - Tooltip or modal for full text

### Performance Implications

**Acceptable for Demo:**
- No sophisticated caching (simple in-memory acceptable)
- No CDN for images (use TMDB's CDN)
- Client-side filtering for small datasets

**Demonstrate Good Practices:**
- Server-side API calls (security)
- Image optimization (Next.js Image)
- Lazy loading for long lists (Example 4)
- Memoization for computed values (Example 4)

### Accessibility Requirements

**Minimum Standards:**
- Semantic HTML elements
- Alt text for all images
- Keyboard navigation support
- ARIA labels for search/filter controls
- Focus indicators visible

**Teaching Opportunities:**
- Loading state announcements for screen readers
- Skip links for keyboard users
- Color contrast (Tailwind classes)

**Not Required (Out of Scope):**
- Full WCAG AAA compliance
- Comprehensive screen reader testing
- Advanced ARIA patterns

## References

### TMDB API Documentation

- **Official API Docs:** https://developer.themoviedb.org/docs/getting-started
- **Authentication:** https://developer.themoviedb.org/docs/authentication-application
- **Rate Limiting:** https://developer.themoviedb.org/docs/rate-limiting
- **Search Movies Endpoint:** https://developer.themoviedb.org/reference/search-movie
- **Movie Details Endpoint:** https://developer.themoviedb.org/reference/movie-details
- **Image CDN:** https://developer.themoviedb.org/docs/image-basics

### Next.js Best Practices

- **API Routes (App Router):** https://nextjs.org/docs/app/building-your-application/routing/route-handlers
- **Image Optimization:** https://nextjs.org/docs/app/api-reference/components/image
- **Environment Variables:** https://nextjs.org/docs/app/building-your-application/configuring/environment-variables
- **TypeScript:** https://nextjs.org/docs/app/building-your-application/configuring/typescript

### Example Projects

- **Movie App with Next.js 13 & TypeScript:** https://dev.to/said_mounaim/movie-app-with-nextjs-13-tailwindcss-typescript-386m
- **TMDB Next.js Example:** https://github.com/liorkasti/kst-tmdb-nextjs
- **React Query + TMDB:** https://dev.to/donsmog/data-fetching-with-react-query-and-typescript-using-the-movie-database-api-4ddg

### Educational Resources

- **Tailwind CSS Documentation:** https://tailwindcss.com/docs
- **React TypeScript Cheatsheet:** https://react-typescript-cheatsheet.netlify.app/
- **MDN Async/Await:** https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Promises

## Handoff Notes for Planning Agent

### Key Decisions Made

1. **Custom TMDB Client:** Build our own typed client for educational transparency
2. **Server-Side API Calls:** Use Next.js API routes to keep keys secure
3. **Hardcoded Data for Example 2:** AI-themed movies for thematic consistency
4. **5 Example Progressive Structure:** Each builds on previous concepts
5. **Coloring Book Integration:** Companion learning guides for each example

### Areas Needing Special Attention

1. **Example Ordering:** Ensure proper skill progression
2. **Scaffolding Balance:** Working code with meaningful gaps
3. **Coloring Book Coordination:** Examples must align with learning guides
4. **API Key Documentation:** Clear instructions for students
5. **Responsive Design:** Must work on laptop screens (presentation context)

### Suggested Phase Breakdown

**Phase 1: Foundation**
- Set up TMDB client library (`lib/tmdb.ts`, `lib/tmdb-types.ts`)
- Create API routes (`app/api/movies/*`)
- Environment variable configuration
- Hardcoded movie data file

**Phase 2: Sandbox Structure**
- Landing page (`/sandbox`)
- Shared layout with navigation
- Example page templates (all 5)
- Basic routing

**Phase 3: Individual Examples**
- Example 1: API Search implementation
- Example 2: Component Props implementation
- Example 3: Figma to Code implementation
- Example 4: State Management implementation
- Example 5: Error Handling implementation

**Phase 4: Coloring Book Integration**
- Coordinate with Coloring Book agent
- Add "View Learning Guide" links
- Create code snippet viewers
- Documentation for each example

**Phase 5: Polish**
- Responsive design testing
- Error handling verification
- Accessibility review
- Documentation cleanup

### Dependencies on Other Features

**No Hard Dependencies** - This is a standalone feature

**Complementary Features:**
- Slide system (for presenting the sandbox during talk)
- Coloring Book agent (for learning guides)

**Potential Future Enhancements:**
- Live coding sandbox (code editor in browser)
- AI chat integration (answer questions about examples)
- Progress tracking (completed TODOs)

### Success Criteria

1. All 5 examples compile and run successfully
2. TMDB API integration works with valid key
3. Each example demonstrates stated learning objectives
4. Code has intentional gaps suitable for university students
5. Examples progress logically in complexity
6. Responsive design works on laptop screens
7. Basic accessibility standards met
8. Clear documentation for setup and usage

### Estimated Complexity

- **Phase 1:** Medium (TMDB client requires careful typing)
- **Phase 2:** Low (Standard Next.js routing)
- **Phase 3:** High (5 distinct examples with different patterns)
- **Phase 4:** Medium (Coordination with another agent)
- **Phase 5:** Low (Cleanup and testing)

**Overall:** Medium-High complexity, suitable for iterative development

### Questions for Planning Agent

1. Should examples share components or keep them isolated for teaching?
2. How much code should be in the initial scaffold vs. TODOs?
3. Should we include a "solutions" branch for instructors?
4. Do we need analytics to track which TODOs students complete?
5. Should the sandbox landing page explain the learning objectives?

---

**Research Complete - Ready for Planning Phase**

This document provides comprehensive information for the Planning agent to create a detailed implementation plan for the Sandbox Demo feature with TMDB API integration.
