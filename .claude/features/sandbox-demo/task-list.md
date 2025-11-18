# Task List: Sandbox Demo Feature with TMDB API

## Phase 1: Foundation

### Environment Setup
- [ ] **Create `.env.local` file with TMDB API key**
  - **Description**: Set up environment variable for TMDB API authentication
  - **Acceptance Criteria**:
    - File contains `TMDB_API_READ_ACCESS_TOKEN=...` or `TMDB_API_KEY=...`
    - API key is valid and working (test with curl)
    - File is in `.gitignore` to prevent committing secrets
  - **Dependencies**: None
  - **Files**: `.env.local` (create), `.gitignore` (verify)
  - **Notes**: Get API key from https://www.themoviedb.org/settings/api. Check for contents in existing .env file

- [ ] **Update `.env.example` with TMDB variable template**
  - **Description**: Document required environment variables for other developers
  - **Acceptance Criteria**:
    - `.env.example` includes TMDB_API_READ_ACCESS_TOKEN with placeholder
    - Includes comment with link to API key registration
  - **Dependencies**: None
  - **Files**: `.env.example` (create or update)
  - **Notes**: Don't include actual key, just template

### TypeScript Type Definitions
- [ ] **Create `lib/tmdb-types.ts` with TMDB API types**
  - **Description**: Define TypeScript interfaces for all TMDB API responses
  - **Acceptance Criteria**:
    - `Movie` interface with all fields (id, title, poster_path, etc.)
    - `MovieDetails` interface extending Movie
    - `SearchResponse` interface with pagination
    - `Genre`, `ProductionCompany`, `ProductionCountry` interfaces
    - `TMDBError` interface for error responses
    - All fields properly typed (nullable fields as `| null`)
  - **Dependencies**: None
  - **Files**: `lib/tmdb-types.ts` (create)
  - **Notes**: Reference research.md lines 248-310 for complete type definitions

### TMDB Client Library
- [ ] **Create `lib/tmdb.ts` with TMDB API client**
  - **Description**: Build typed client functions for TMDB API calls
  - **Acceptance Criteria**:
    - `searchMovies(query: string)` function returns `Promise<SearchResponse>`
    - `getMovieDetails(id: number)` function returns `Promise<MovieDetails>`
    - Proper error handling with typed errors
    - Uses environment variable for API authentication
    - Includes JSDoc comments explaining usage
  - **Dependencies**: `lib/tmdb-types.ts` complete
  - **Files**: `lib/tmdb.ts` (create)
  - **Notes**: Use native `fetch`, no external dependencies. Base URL: `https://api.themoviedb.org/3`

- [ ] **Add helper functions to TMDB client**
  - **Description**: Utility functions for image URLs and formatting
  - **Acceptance Criteria**:
    - `getImageUrl(path: string, size: string)` for poster/backdrop URLs
    - `formatRating(rating: number)` for display formatting
    - Type-safe image size options ('w500' | 'original' | etc.)
  - **Dependencies**: `lib/tmdb.ts` basic client complete
  - **Files**: `lib/tmdb.ts` (update)
  - **Notes**: Image base URL: `https://image.tmdb.org/t/p/`

### Hardcoded Demo Data
- [ ] **Create `lib/hardcoded-movies.ts` with AI-themed movies**
  - **Description**: Curated movie data for Example 2 (reliable demo content)
  - **Acceptance Criteria**:
    - Array of 8-10 AI/sci-fi themed movies
    - Data structure matches `Movie` interface from tmdb-types.ts
    - Includes: The Matrix, Terminator, Blade Runner, Inception, Interstellar
    - Real TMDB IDs and poster paths
    - Export as named constant `DEMO_MOVIES`
  - **Dependencies**: `lib/tmdb-types.ts` complete
  - **Files**: `lib/hardcoded-movies.ts` (create)
  - **Notes**: Use real TMDB data copied from API responses for accuracy

### API Routes - Search
- [ ] **Create `app/api/movies/search/route.ts` - search endpoint**
  - **Description**: Server-side API route to proxy TMDB search requests
  - **Acceptance Criteria**:
    - GET handler accepts `query` parameter
    - Validates query is non-empty string
    - Calls TMDB search API using client from `lib/tmdb.ts`
    - Returns JSON with proper TypeScript typing
    - Returns 400 for invalid queries, 500 for API errors
    - Sets appropriate CORS headers if needed
  - **Dependencies**: `lib/tmdb.ts` complete
  - **Files**: `app/api/movies/search/route.ts` (create)
  - **Notes**: This keeps API key server-side for security

### API Routes - Movie Details
- [ ] **Create `app/api/movies/[id]/route.ts` - details endpoint**
  - **Description**: Server-side API route to get movie details by ID
  - **Acceptance Criteria**:
    - GET handler accepts dynamic `id` parameter
    - Validates ID is numeric
    - Calls TMDB details API using client from `lib/tmdb.ts`
    - Returns JSON with MovieDetails type
    - Returns 400 for invalid ID, 404 if movie not found, 500 for API errors
  - **Dependencies**: `lib/tmdb.ts` complete
  - **Files**: `app/api/movies/[id]/route.ts` (create)
  - **Notes**: Use Next.js dynamic route params

## Phase 2: Sandbox Structure

### Routing and Layout
- [ ] **Create `app/sandbox/page.tsx` - landing page**
  - **Description**: Overview page listing all 5 examples with descriptions
  - **Acceptance Criteria**:
    - Grid or list of 5 example cards
    - Each card shows: title, brief description, learning objectives
    - Links to each example route
    - Brief introduction to sandbox purpose
    - Responsive layout with Tailwind CSS
  - **Dependencies**: None (can use placeholder content initially)
  - **Files**: `app/sandbox/page.tsx` (create)
  - **Notes**: This is the entry point at `/sandbox`

- [ ] **Create `app/sandbox/layout.tsx` - shared layout**
  - **Description**: Common layout wrapper for all sandbox pages
  - **Acceptance Criteria**:
    - Breadcrumb navigation (Sandbox > Example N)
    - Navigation links between examples
    - Consistent header/footer styling
    - Children prop for page content
    - Uses Tailwind for styling
  - **Dependencies**: None
  - **Files**: `app/sandbox/layout.tsx` (create)
  - **Notes**: Wraps all `/sandbox/*` routes automatically

### Example Page Stubs
- [ ] **Create `app/sandbox/example-1/page.tsx` stub**
  - **Description**: Placeholder page for Example 1 (API Search)
  - **Acceptance Criteria**:
    - Page renders without errors
    - Shows title "Example 1: API Search"
    - Placeholder content or "Coming soon" message
    - Uses TypeScript with proper component typing
  - **Dependencies**: None
  - **Files**: `app/sandbox/example-1/page.tsx` (create)
  - **Notes**: Will be filled in Phase 3

- [ ] **Create `app/sandbox/example-2/page.tsx` stub**
  - **Description**: Placeholder page for Example 2 (Component Props)
  - **Acceptance Criteria**: Same as Example 1 stub
  - **Dependencies**: None
  - **Files**: `app/sandbox/example-2/page.tsx` (create)
  - **Notes**: Will be filled in Phase 4

- [ ] **Create `app/sandbox/example-3/page.tsx` stub**
  - **Description**: Placeholder page for Example 3 (Figma to Code)
  - **Acceptance Criteria**: Same as Example 1 stub
  - **Dependencies**: None
  - **Files**: `app/sandbox/example-3/page.tsx` (create)
  - **Notes**: Will be filled in Phase 5

- [ ] **Create `app/sandbox/example-4/page.tsx` stub**
  - **Description**: Placeholder page for Example 4 (State Management)
  - **Acceptance Criteria**: Same as Example 1 stub
  - **Dependencies**: None
  - **Files**: `app/sandbox/example-4/page.tsx` (create)
  - **Notes**: Will be filled in Phase 6

- [ ] **Create `app/sandbox/example-5/page.tsx` stub**
  - **Description**: Placeholder page for Example 5 (Error Handling)
  - **Acceptance Criteria**: Same as Example 1 stub
  - **Dependencies**: None
  - **Files**: `app/sandbox/example-5/page.tsx` (create)
  - **Notes**: Will be filled in Phase 7

## Phase 3: Example 1 - API Search

- [ ] **Implement Example 1 page with basic search**
  - **Description**: Working movie search with intentional gaps for learning
  - **Acceptance Criteria**:
    - "use client" directive for interactivity
    - Search input field (controlled component)
    - Submit button or enter key handler
    - Fetches from `/api/movies/search` endpoint
    - Displays results as simple list
    - Shows loading state during fetch
    - TypeScript types for state and responses
  - **Dependencies**: Phase 1 API routes complete
  - **Files**: `app/sandbox/example-1/page.tsx` (update)
  - **Notes**: This should be working code, not broken

- [ ] **Add TODO scaffolds to Example 1**
  - **Description**: Add intentional learning gaps with clear instructions
  - **Acceptance Criteria**:
    - TODO: Add query parameter validation (check length > 2 characters)
    - TODO: Implement search debouncing (300ms delay)
    - TODO: Add empty state when no results found
    - Each TODO has comment explaining what to implement
    - Each TODO has hint about approach
    - Code compiles and runs with TODOs incomplete
  - **Dependencies**: Example 1 basic implementation complete
  - **Files**: `app/sandbox/example-1/page.tsx` (update)
  - **Notes**: TODOs should enhance, not block functionality

- [ ] **Add learning objective comments to Example 1**
  - **Description**: Inline documentation explaining what this example teaches
  - **Acceptance Criteria**:
    - Comment block at top listing learning objectives
    - Comments explaining async/await usage
    - Comments highlighting TypeScript typing benefits
    - Comments noting API security pattern (server-side proxy)
  - **Dependencies**: Example 1 implementation complete
  - **Files**: `app/sandbox/example-1/page.tsx` (update)
  - **Notes**: These comments guide learners through the code

## Phase 4: Example 2 - Movie Cards

- [ ] **Create `components/sandbox/MovieCard.tsx` component**
  - **Description**: Reusable movie card component for displaying movie data
  - **Acceptance Criteria**:
    - Accepts props: movie data (from Movie type)
    - Displays: poster image, title, release year, rating
    - Uses Next.js Image component with proper sizing
    - Tailwind CSS for styling (card layout, spacing)
    - Handles missing poster with placeholder
    - TypeScript interface for props (partially complete for learning)
  - **Dependencies**: `lib/tmdb-types.ts` complete
  - **Files**: `components/sandbox/MovieCard.tsx` (create)
  - **Notes**: This component will be reused across examples

- [ ] **Implement Example 2 page with hardcoded movies**
  - **Description**: Grid of movie cards using hardcoded data
  - **Acceptance Criteria**:
    - Imports `DEMO_MOVIES` from `lib/hardcoded-movies.ts`
    - Maps over movies to render MovieCard components
    - CSS Grid layout with Tailwind (responsive columns)
    - Server component (no "use client" needed)
    - TypeScript typing for props
  - **Dependencies**: MovieCard component, hardcoded-movies.ts
  - **Files**: `app/sandbox/example-2/page.tsx` (update)
  - **Notes**: Uses static data for demo reliability

- [ ] **Add TODO scaffolds to Example 2**
  - **Description**: Learning gaps focused on component architecture
  - **Acceptance Criteria**:
    - TODO: Complete MovieCardProps interface (add optional fields)
    - TODO: Add responsive grid classes (1 col mobile, 3 cols tablet, 4 cols desktop)
    - TODO: Implement fallback image component for missing posters
    - Each TODO clearly marked and explained
    - Code renders correctly with TODOs incomplete
  - **Dependencies**: Example 2 basic implementation
  - **Files**: `components/sandbox/MovieCard.tsx`, `app/sandbox/example-2/page.tsx` (update)
  - **Notes**: Focus on props, layout, and image handling

- [ ] **Add learning objective comments to Example 2**
  - **Description**: Document component architecture concepts
  - **Acceptance Criteria**:
    - Comments explaining component props pattern
    - Comments highlighting reusability benefits
    - Comments noting Next.js Image optimization
    - Comments explaining responsive design approach
  - **Dependencies**: Example 2 implementation
  - **Files**: `components/sandbox/MovieCard.tsx`, `app/sandbox/example-2/page.tsx` (update)
  - **Notes**: Emphasize composition and reusability

## Phase 5: Example 3 - Figma to Code

- [ ] **Create design specification for Example 3**
  - **Description**: Document or comments showing Figma design specs
  - **Acceptance Criteria**:
    - Spacing values (padding, margin) specified in comments
    - Color palette defined (Tailwind classes or hex values)
    - Typography hierarchy specified (text sizes, weights)
    - Hover state specifications
    - Could be inline comments or separate markdown file
  - **Dependencies**: None
  - **Files**: `app/sandbox/example-3/page.tsx` or `.claude/features/sandbox-demo/example-3-design-spec.md`
  - **Notes**: This simulates a real design handoff

- [ ] **Implement Example 3 with basic styling**
  - **Description**: Movie cards with partial styling matching design
  - **Acceptance Criteria**:
    - Reuses MovieCard component from Example 2
    - Fetches movies from TMDB API (like Example 1)
    - Basic layout implemented (70% of design complete)
    - Tailwind classes for colors, typography, spacing
    - Server component with client component for search if needed
  - **Dependencies**: MovieCard component, API routes
  - **Files**: `app/sandbox/example-3/page.tsx` (update)
  - **Notes**: Intentionally incomplete to leave styling TODOs

- [ ] **Add TODO scaffolds to Example 3**
  - **Description**: Styling and design refinement gaps
  - **Acceptance Criteria**:
    - TODO: Match exact spacing from Figma (values in comments)
    - TODO: Implement hover effects (scale, shadow, or color change)
    - TODO: Add responsive breakpoints for layout adjustments
    - TODO: Apply final color touches (gradients, accents)
    - Each TODO references design spec
  - **Dependencies**: Example 3 basic implementation
  - **Files**: `app/sandbox/example-3/page.tsx` (update)
  - **Notes**: Focus on design-to-code translation skills

- [ ] **Add learning objective comments to Example 3**
  - **Description**: Document design translation workflow
  - **Acceptance Criteria**:
    - Comments explaining how to read design specs
    - Comments noting Tailwind utility-first approach
    - Comments highlighting visual hierarchy principles
    - Comments on responsive design considerations
  - **Dependencies**: Example 3 implementation
  - **Files**: `app/sandbox/example-3/page.tsx` (update)
  - **Notes**: Bridge design and development thinking

## Phase 6: Example 4 - State Management

- [ ] **Create `components/sandbox/FilterControls.tsx` component**
  - **Description**: Filter UI for genre, year range, and rating
  - **Acceptance Criteria**:
    - Genre dropdown (select element)
    - Year range slider or input
    - Rating minimum slider
    - Props for current filter values and onChange handlers
    - TypeScript interfaces for filter state
    - Tailwind styling
  - **Dependencies**: `lib/tmdb-types.ts` for Genre type
  - **Files**: `components/sandbox/FilterControls.tsx` (create)
  - **Notes**: Controlled component pattern demonstration

- [ ] **Implement Example 4 with basic filtering**
  - **Description**: Movie list with state-based filtering
  - **Acceptance Criteria**:
    - "use client" directive for state management
    - useState for filter values (genre, year, rating)
    - Fetches movies from TMDB search
    - Basic filter logic implemented (at least one filter working)
    - Displays filtered results using MovieCard
    - TypeScript types for all state
  - **Dependencies**: FilterControls component, API routes, MovieCard
  - **Files**: `app/sandbox/example-4/page.tsx` (update)
  - **Notes**: Most complex example with multiple state pieces

- [ ] **Add TODO scaffolds to Example 4**
  - **Description**: State management and performance optimization gaps
  - **Acceptance Criteria**:
    - TODO: Implement complete genre filter logic
    - TODO: Add useMemo to optimize filtered results calculation
    - TODO: Create year range filter (currently placeholder)
    - TODO: Add sorting options (by rating, date, title)
    - Each TODO explains performance or state management concept
  - **Dependencies**: Example 4 basic implementation
  - **Files**: `app/sandbox/example-4/page.tsx` (update)
  - **Notes**: Focus on complex state patterns and optimization

- [ ] **Add learning objective comments to Example 4**
  - **Description**: Document state management patterns
  - **Acceptance Criteria**:
    - Comments explaining useState for complex state
    - Comments highlighting useMemo benefits
    - Comments noting controlled component patterns
    - Comments on array method usage (filter, sort)
    - Comments about preventing unnecessary re-renders
  - **Dependencies**: Example 4 implementation
  - **Files**: `app/sandbox/example-4/page.tsx` (update)
  - **Notes**: Emphasize performance and state best practices

## Phase 7: Example 5 - Error Handling

- [ ] **Create `components/sandbox/ErrorBoundary.tsx` component**
  - **Description**: React error boundary for catching component errors
  - **Acceptance Criteria**:
    - Class component with componentDidCatch
    - Fallback UI with error message
    - Optional: Reset button to retry
    - TypeScript types for props and state
    - User-friendly error display
  - **Dependencies**: None
  - **Files**: `components/sandbox/ErrorBoundary.tsx` (create)
  - **Notes**: One of few places to use class component in modern React

- [ ] **Create `components/sandbox/LoadingSpinner.tsx` component**
  - **Description**: Reusable loading indicator
  - **Acceptance Criteria**:
    - Spinner animation (CSS or SVG)
    - Optional loading text
    - Tailwind styling
    - TypeScript props interface
    - Accessible (aria-label for screen readers)
  - **Dependencies**: None
  - **Files**: `components/sandbox/LoadingSpinner.tsx` (create)
  - **Notes**: Can be used across all examples

- [ ] **Implement Example 5 with error handling**
  - **Description**: Movie search with comprehensive error and loading states
  - **Acceptance Criteria**:
    - "use client" directive
    - Wraps content with ErrorBoundary
    - useState for loading and error states
    - Try/catch around API calls with error state updates
    - Shows LoadingSpinner during fetch
    - Displays user-friendly error messages
    - Optional: Retry button functionality
  - **Dependencies**: ErrorBoundary, LoadingSpinner, API routes
  - **Files**: `app/sandbox/example-5/page.tsx` (update)
  - **Notes**: Demonstrates production-ready error handling

- [ ] **Add TODO scaffolds to Example 5**
  - **Description**: Error handling and UX refinement gaps
  - **Acceptance Criteria**:
    - TODO: Implement ErrorBoundary fallback UI customization
    - TODO: Add retry button with exponential backoff
    - TODO: Create skeleton loading states (not just spinner)
    - TODO: Add timeout handling for slow networks
    - Each TODO explains error handling best practice
  - **Dependencies**: Example 5 basic implementation
  - **Files**: `app/sandbox/example-5/page.tsx`, `components/sandbox/ErrorBoundary.tsx` (update)
  - **Notes**: Focus on graceful degradation and UX

- [ ] **Add learning objective comments to Example 5**
  - **Description**: Document error handling patterns
  - **Acceptance Criteria**:
    - Comments explaining error boundary usage
    - Comments noting loading state importance
    - Comments highlighting user feedback principles
    - Comments on accessibility for loading/error states
    - Comments about retry strategies
  - **Dependencies**: Example 5 implementation
  - **Files**: `app/sandbox/example-5/page.tsx` (update)
  - **Notes**: Emphasize production-ready practices

## Phase 8: Shared Components Refinement

- [ ] **Extract SearchBar component if not already done**
  - **Description**: Reusable search input component
  - **Acceptance Criteria**:
    - Controlled component with value and onChange props
    - Optional: onSubmit callback
    - Tailwind styling (can be customized via className prop)
    - TypeScript interface for props
    - Accessible (label, placeholder)
  - **Dependencies**: Examples 1, 3, or 5 using search
  - **Files**: `components/sandbox/SearchBar.tsx` (create)
  - **Notes**: Extract from example code to show DRY principle

- [ ] **Create `components/sandbox/ErrorMessage.tsx` component**
  - **Description**: Consistent error message display component
  - **Acceptance Criteria**:
    - Accepts error message string or Error object
    - Optional retry button callback
    - Tailwind styling (red/error colors)
    - TypeScript props interface
    - Icon or visual indicator of error
  - **Dependencies**: None
  - **Files**: `components/sandbox/ErrorMessage.tsx` (create)
  - **Notes**: Demonstrates component reusability

- [ ] **Refactor examples to use shared components**
  - **Description**: Replace duplicate code with shared components
  - **Acceptance Criteria**:
    - Examples 1, 3, 5 use SearchBar if applicable
    - Examples using error states use ErrorMessage
    - All examples using loading states use LoadingSpinner
    - No functionality broken by refactor
    - Code is cleaner and more maintainable
  - **Dependencies**: Shared components created
  - **Files**: `app/sandbox/example-*/page.tsx` (update as needed)
  - **Notes**: This demonstrates refactoring and composition

## Phase 9: Coloring Book Materials

### Coordination
- [ ] **Create coordination document for Coloring Book agent**
  - **Description**: Summary of completed examples with TODO locations
  - **Acceptance Criteria**:
    - List of all 5 examples with file paths
    - For each example: learning objectives, TODO list with line numbers
    - Common pitfalls discovered during development
    - Suggested extensions for advanced learners
  - **Dependencies**: All examples complete (Phases 3-7)
  - **Files**: `.claude/features/sandbox-demo/coloring-book-handoff.md` (create)
  - **Notes**: This helps Coloring Book agent write accurate guides

### Learning Guides (Coloring Book Agent Tasks)
- [ ] **[Coloring Book Agent] Create learning guide for Example 1**
  - **Description**: Step-by-step guide for API Search example
  - **Acceptance Criteria**:
    - Overview of what example demonstrates
    - Prerequisites (React, TypeScript basics)
    - Key concepts (async/await, API calls, typing)
    - Step-by-step instructions for each TODO
    - Common pitfalls section
    - Link to Example 2
  - **Dependencies**: Example 1 complete
  - **Files**: `.claude/features/sandbox-demo/coloring-book/example-1-api-search.md` (create)
  - **Notes**: Assigned to Coloring Book agent

- [ ] **[Coloring Book Agent] Create learning guide for Example 2**
  - **Description**: Component architecture guide
  - **Acceptance Criteria**: Same structure as Example 1 guide
  - **Dependencies**: Example 2 complete
  - **Files**: `.claude/features/sandbox-demo/coloring-book/example-2-components.md` (create)
  - **Notes**: Assigned to Coloring Book agent

- [ ] **[Coloring Book Agent] Create learning guide for Example 3**
  - **Description**: Figma to code translation guide
  - **Acceptance Criteria**: Same structure as Example 1 guide
  - **Dependencies**: Example 3 complete
  - **Files**: `.claude/features/sandbox-demo/coloring-book/example-3-figma-to-code.md` (create)
  - **Notes**: Assigned to Coloring Book agent

- [ ] **[Coloring Book Agent] Create learning guide for Example 4**
  - **Description**: State management patterns guide
  - **Acceptance Criteria**: Same structure as Example 1 guide
  - **Dependencies**: Example 4 complete
  - **Files**: `.claude/features/sandbox-demo/coloring-book/example-4-state-management.md` (create)
  - **Notes**: Assigned to Coloring Book agent

- [ ] **[Coloring Book Agent] Create learning guide for Example 5**
  - **Description**: Error handling and loading states guide
  - **Acceptance Criteria**: Same structure as Example 1 guide
  - **Dependencies**: Example 5 complete
  - **Files**: `.claude/features/sandbox-demo/coloring-book/example-5-error-handling.md` (create)
  - **Notes**: Assigned to Coloring Book agent

### UI Integration
- [ ] **Add "View Learning Guide" links to example pages**
  - **Description**: Link each example to its learning guide
  - **Acceptance Criteria**:
    - Button or link in each example page
    - Links to learning guide markdown file (or renders inline)
    - Opens in new tab or displays in modal
    - Styled consistently with Tailwind
    - Handles case where guide doesn't exist yet
  - **Dependencies**: Learning guides created (or can show "coming soon")
  - **Files**: `app/sandbox/example-*/page.tsx` (update all 5)
  - **Notes**: Could render markdown or link to GitHub

- [ ] **Update sandbox landing page with guide information**
  - **Description**: Add learning guide links to example cards
  - **Acceptance Criteria**:
    - Each example card has "Learning Guide" link
    - Brief mention of coloring book approach on landing page
    - Links work correctly
  - **Dependencies**: Landing page exists from Phase 2
  - **Files**: `app/sandbox/page.tsx` (update)
  - **Notes**: Makes guides discoverable from entry point

## Phase 10: Documentation and Polish

### Documentation
- [ ] **Add sandbox section to main README**
  - **Description**: Document sandbox feature in project README
  - **Acceptance Criteria**:
    - Section explaining sandbox purpose
    - List of 5 examples with brief descriptions
    - Link to `/sandbox` route
    - Note about TMDB API key requirement
  - **Dependencies**: Sandbox feature complete
  - **Files**: `README.md` (update)
  - **Notes**: High-level overview for project visitors

- [ ] **Create TMDB API setup guide**
  - **Description**: Detailed instructions for obtaining and configuring API key
  - **Acceptance Criteria**:
    - Step-by-step with screenshots
    - Link to TMDB registration
    - Instructions for adding to `.env.local`
    - Testing instructions (how to verify it works)
    - Troubleshooting common issues
  - **Dependencies**: None
  - **Files**: `.claude/features/sandbox-demo/tmdb-setup-guide.md` (create)
  - **Notes**: Essential for students setting up locally

- [ ] **Add inline code comments throughout**
  - **Description**: Ensure all code is well-documented
  - **Acceptance Criteria**:
    - Learning objectives at top of each example file
    - Comments explaining non-obvious code
    - JSDoc comments on exported functions
    - TODO comments are clear and instructive
  - **Dependencies**: All examples complete
  - **Files**: All example and component files (review and update)
  - **Notes**: Code itself should be educational

### Testing and Quality Assurance
- [ ] **Test all API routes with valid and invalid inputs**
  - **Description**: Manual testing of server-side endpoints
  - **Acceptance Criteria**:
    - Search endpoint returns results for valid queries
    - Search endpoint returns 400 for empty/invalid queries
    - Details endpoint returns movie data for valid IDs
    - Details endpoint returns 404 for non-existent IDs
    - Error responses include helpful messages
  - **Dependencies**: API routes complete (Phase 1)
  - **Files**: Test via curl, Postman, or browser
  - **Notes**: Manual testing is sufficient for this demo

- [ ] **Verify all examples compile without TypeScript errors**
  - **Description**: Run `npm run build` to check for type errors
  - **Acceptance Criteria**:
    - Build completes successfully
    - No TypeScript errors in any sandbox files
    - All imports resolve correctly
    - Types are accurate and helpful
  - **Dependencies**: All examples complete
  - **Files**: Run build command
  - **Notes**: TypeScript validation is critical for educational code

- [ ] **Test responsive design on multiple screen sizes**
  - **Description**: Verify layouts work on laptop screens
  - **Acceptance Criteria**:
    - Test at 1366x768 (minimum laptop size)
    - Test at 1920x1080 (HD screens)
    - Grids adjust properly at breakpoints
    - Text remains readable at all sizes
    - Images scale without distortion
    - Navigation is usable on all sizes
  - **Dependencies**: All examples complete
  - **Files**: Use browser dev tools responsive mode
  - **Notes**: Focus on laptop sizes (presentation context)

- [ ] **Accessibility audit of sandbox pages**
  - **Description**: Check basic accessibility standards
  - **Acceptance Criteria**:
    - All images have alt text
    - Semantic HTML elements used
    - Keyboard navigation works (tab through all interactive elements)
    - Focus indicators visible
    - Color contrast passes automated checks (WAVE or Lighthouse)
    - Loading states announced for screen readers
  - **Dependencies**: All examples complete
  - **Files**: Use browser accessibility tools
  - **Notes**: WCAG AA minimum, not full AAA compliance

- [ ] **Browser compatibility testing**
  - **Description**: Test in primary browsers
  - **Acceptance Criteria**:
    - Chrome works (primary browser)
    - Firefox works (secondary)
    - Safari works if presenting on Mac
    - No console errors in any browser
    - All features functional in each browser
  - **Dependencies**: All examples complete
  - **Files**: Test manually in each browser
  - **Notes**: Modern browsers only (no IE11 support needed)

### Pre-Presentation Checklist
- [ ] **Create presentation verification checklist**
  - **Description**: Checklist for day-before and day-of testing
  - **Acceptance Criteria**:
    - Day-before tasks listed (full test, key verification)
    - Morning-of tasks listed (smoke test, backups)
    - Emergency procedures (fallbacks, screenshots)
    - Contact info for help if needed
  - **Dependencies**: None
  - **Files**: `.claude/features/sandbox-demo/presentation-checklist.md` (create)
  - **Notes**: Ensures smooth demo during university talk

- [ ] **Verify TMDB API key is valid and rate limits are sufficient**
  - **Description**: Confirm API access before presentation
  - **Acceptance Criteria**:
    - API key works (test all endpoints)
    - No rate limit issues during practice runs
    - Backup plan if API fails (hardcoded data, screenshots)
  - **Dependencies**: API integration complete
  - **Files**: Manual testing
  - **Notes**: Critical for live demo success

- [ ] **Create screenshots of all working examples**
  - **Description**: Backup visuals in case of technical issues
  - **Acceptance Criteria**:
    - Screenshot of each example in working state
    - Screenshots show key features and interactions
    - Stored in accessible location
    - High enough resolution for projection
  - **Dependencies**: All examples complete and working
  - **Files**: `public/screenshots/sandbox/` (create folder)
  - **Notes**: Insurance against demo fails during presentation

## Implementation Notes

### Development Workflow

**Recommended Order**:
1. Complete Phase 1 entirely before starting Phase 2 (foundation is critical)
2. Complete Phase 2 to set up structure
3. Build examples sequentially (1→2→3→4→5) for logical learning
4. Extract shared components (Phase 8) as you identify duplication
5. Coordinate with Coloring Book agent after examples are working (Phase 9)
6. Polish and document thoroughly (Phase 10)

**Parallel Work Opportunities**:
- Once Phase 1 & 2 are complete, examples 1-5 can be built in parallel if desired
- Shared component extraction (Phase 8) can happen alongside example development
- Documentation can be written incrementally as features complete

### Testing Approach

**Manual Testing Focus**:
- This is a demonstration feature, not production software
- Automated tests are optional (out of scope)
- Focus on manual verification of all user-facing functionality
- Test all TODO scenarios to ensure they're achievable

**Key Testing Moments**:
- After Phase 1: Test API routes work correctly
- After each example: Verify it compiles, runs, and demonstrates objectives
- After Phase 8: Ensure refactoring didn't break functionality
- Before Phase 9 handoff: Complete testing for Coloring Book agent
- Before presentation: Full end-to-end smoke test

### Code Quality Standards

**TypeScript**:
- No `any` types (use `unknown` if truly dynamic)
- All props have interfaces
- All functions have return type annotations
- Enable strict mode in tsconfig.json

**React Patterns**:
- Use functional components throughout
- Server components by default, client components only when needed
- Hooks (useState, useMemo) used appropriately
- Proper dependency arrays for all hooks

**Styling**:
- Tailwind CSS utility classes only (no custom CSS unless necessary)
- Responsive design with Tailwind breakpoints (sm:, md:, lg:)
- Consistent spacing scale (p-4, m-6, etc.)
- Accessible color contrasts

**Error Handling**:
- Try/catch around all async operations
- User-friendly error messages (no raw error objects)
- Graceful degradation when API fails
- Loading states for all async operations

### Common Pitfalls to Avoid

1. **Exposing API Keys**: Always use server-side API routes, never client-side fetch to TMDB
2. **Missing Loading States**: Every async operation should have loading UI
3. **TypeScript any**: Avoid at all costs, defeats educational purpose
4. **Blocking TODOs**: Ensure code runs and looks decent even without completing TODOs
5. **Over-complicated Examples**: Keep each example focused on specific learning objectives
6. **Inaccessible UI**: Don't forget alt text, keyboard navigation, ARIA labels
7. **Hard-coded Values**: Use constants and environment variables appropriately

### Success Metrics

**Feature is ready for presentation when**:
- [ ] All 5 examples compile without errors
- [ ] All 5 examples run and display correctly
- [ ] Each example has 3-5 meaningful TODOs
- [ ] Learning objectives are clear in comments
- [ ] TMDB API integration works reliably
- [ ] Responsive design works on 1366x768 and 1920x1080
- [ ] Learning guides exist for all examples (Coloring Book agent)
- [ ] Documentation is complete and accurate
- [ ] Pre-presentation checklist is ready

---

## Task List Complete

This comprehensive task list provides the Builder agent with clear, actionable steps to implement the Sandbox Demo feature. Each task includes:
- Clear description of what to build
- Acceptance criteria for verification
- Dependencies to respect the proper order
- File paths for clarity
- Notes with helpful context

**Total Tasks**: 60+ tasks across 10 phases

**Estimated Timeline**: 20-28 hours of development work

**Next Step**: Builder agent begins with Phase 1, Foundation tasks.
