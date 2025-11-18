---
timestamp: 2025-11-18T15:56:44+00:00
agent: Research Agent
prompt: |
  Create a new feature research document for a sandbox demo feature using TMDB (The Movie Database) API.

  ## Your Tasks:

  1. **Create the feature directory structure:**
     - Create `.claude/features/sandbox-demo/` directory
     - This will hold all planning and implementation artifacts for this feature

  2. **Create `research.md` with the following sections:**

  ### Feature Overview
  This is for a live demonstration in a university talk about AI-assisted learning. The sandbox will contain 5 example pages that progressively teach Next.js and React concepts:

  - **Example 1**: Basic TMDB API movie search - teaches API calls, async/await, TypeScript typing
  - **Example 2**: Movie card components with hardcoded data - teaches component props, flexbox/grid layout
  - **Example 3**: Figma mockup to code translation - teaches Tailwind CSS styling from designs
  - **Example 4**: State management & filtering - teaches complex state, useMemo, form controls
  - **Example 5**: Error handling & loading states - teaches error patterns, loading UX

  Each example will have companion "coloring book" learning guides created by the Coloring Book agent.

  ### TMDB API Research

  Research and document:
  - What is TMDB (The Movie Database) API?
  - Key endpoints we'll need (search movies, get movie details)
  - Authentication requirements (.env file with API key)
  - Rate limits and best practices
  - TypeScript types needed for API responses (Movie, SearchResponse, etc.)

  ### Technical Requirements

  Document what we need:
  - Next.js API routes for secure server-side API calls
  - TMDB client library (`lib/tmdb.ts`, `lib/tmdb-types.ts`)
  - Environment variable configuration
  - Hardcoded movie data file for Example 2 (Matrix trilogy, Terminator movies, AI-themed films)
  - Route structure: `/sandbox` landing page + `/sandbox/example-1` through `/sandbox/example-5`

  ### Educational Goals

  Document the learning objectives for each example:
  - Example 1: API fundamentals, async patterns, response typing
  - Example 2: Component architecture, props, CSS layout (flex/grid)
  - Example 3: Design-to-code translation, Tailwind utility classes
  - Example 4: Complex state management, computed values, user interactions
  - Example 5: Error boundaries, loading states, UX patterns

  ### Integration with Coloring Book Agent

  Document how this feature will work with the Coloring Book agent:
  - Each example should have intentional gaps for learners to fill
  - Learning guides should be created in `.claude/features/sandbox-demo/coloring-book/`
  - Scaffolds should compile but leave strategic teaching opportunities
  - Focus on university student skill level

  ### Dependencies & Tools

  List what needs to be installed or configured:
  - TMDB API access (requires free account and API key)
  - Any new npm packages needed
  - Environment variable setup

  Create this research.md file with thorough documentation so the Planning agent can create a detailed implementation plan.
---

# Research: Sandbox Demo Feature with TMDB API

## Summary

Created comprehensive research documentation for a progressive learning sandbox feature using The Movie Database (TMDB) API. The research covers API integration, educational structure, technical requirements, and coordination with the Coloring Book agent to create 5 progressive learning examples for university students.

## Changes Made

1. **Created Feature Directory Structure**
   - Directory: `/workspaces/2025-raikes-re-learning-to-learn/.claude/features/sandbox-demo/`
   - This directory will hold all planning, implementation, and coloring book artifacts

2. **Conducted TMDB API Research**
   - Researched authentication methods (Bearer token preferred)
   - Identified key endpoints (search movies, movie details)
   - Documented rate limits (50 requests/second, 20 connections per IP)
   - Explored TypeScript integration patterns
   - Reviewed best practices for server-side API calls

3. **Created Comprehensive Research Document**
   - File: `/workspaces/2025-raikes-re-learning-to-learn/.claude/features/sandbox-demo/research.md`
   - 500+ lines of detailed research and recommendations
   - Complete TypeScript type definitions for TMDB API
   - Educational objectives for all 5 examples
   - Integration strategy with Coloring Book agent

## Research Highlights

### TMDB API Key Findings

- **Authentication:** Bearer token via `TMDB_API_READ_ACCESS_TOKEN` environment variable
- **Base URL:** `https://api.themoviedb.org/3`
- **Key Endpoints:**
  - `GET /search/movie` - Search for movies by title
  - `GET /movie/{id}` - Get detailed movie information
- **Rate Limits:** 50 requests/second, 20 simultaneous connections per IP
- **Best Practice:** Server-side API calls via Next.js API routes

### Technical Recommendations

1. **Custom TMDB Client:** Build our own typed client library for educational transparency
2. **Server-Side Proxying:** Use Next.js API routes to keep API keys secure
3. **Hardcoded Demo Data:** AI-themed movies (Matrix, Terminator, Blade Runner) for Example 2
4. **Progressive Complexity:** Each example builds on previous concepts
5. **No Additional Dependencies:** Use native fetch, existing Next.js/Tailwind setup

### Educational Structure

**Example 1: Basic API Search**
- Learning: Async/await, API authentication, TypeScript typing
- Gaps: Query validation, debouncing, empty states

**Example 2: Component Props**
- Learning: Component architecture, Tailwind layout, image optimization
- Gaps: Props interface, responsive grid, placeholder images

**Example 3: Figma to Code**
- Learning: Design translation, Tailwind utilities, visual hierarchy
- Gaps: Spacing implementation, hover effects, responsive breakpoints

**Example 4: State Management**
- Learning: Complex state, useMemo, form controls, filtering
- Gaps: Filter logic, performance optimization, additional controls

**Example 5: Error Handling**
- Learning: Error boundaries, loading states, retry logic, UX patterns
- Gaps: Fallback UI, retry mechanism, skeleton screens

### File Structure Proposed

```
app/
  sandbox/
    page.tsx                    # Landing page
    layout.tsx                  # Shared layout
    example-1/ through example-5/
  api/
    movies/
      search/route.ts           # Search endpoint
      [id]/route.ts             # Details endpoint
lib/
  tmdb.ts                       # Client functions
  tmdb-types.ts                 # TypeScript interfaces
  hardcoded-movies.ts           # Demo data
components/
  sandbox/
    MovieCard.tsx
    SearchBar.tsx
    FilterControls.tsx
    LoadingSpinner.tsx
    ErrorBoundary.tsx
```

## Rationale

### Why Custom TMDB Client?

Building our own client instead of using npm packages:
1. **Educational Value:** Students see the implementation
2. **Transparency:** No black-box dependencies
3. **Lightweight:** Only what we need
4. **Learning Opportunity:** Demonstrates TypeScript best practices

### Why Server-Side API Calls?

Using Next.js API routes instead of client-side calls:
1. **Security:** API keys never exposed to browser
2. **Best Practice:** Industry-standard pattern for Next.js
3. **Control:** Easy to add caching, throttling, or logging
4. **No CORS Issues:** Avoid cross-origin problems

### Why 5 Examples?

Progressive complexity over 5 examples:
1. **Manageable Scope:** Each example focuses on 1-2 concepts
2. **Build Momentum:** Success in early examples encourages continuation
3. **Real-World Flow:** Mirrors actual development progression
4. **Presentation Time:** 5 examples fits 50-minute talk structure

### Why "Coloring Book" Scaffolding?

Code that compiles but has intentional gaps:
1. **Lower Barrier:** Working code reduces frustration
2. **Focused Learning:** Students work on specific concepts, not debugging
3. **Confidence Building:** Quick wins motivate continued learning
4. **AI-Assisted Pattern:** Mirrors how developers use AI tools (refinement, not generation from scratch)

## Integration Points

### With Planning Agent

The research document provides:
- Clear technical requirements and recommendations
- Suggested file structure and phase breakdown
- Educational objectives for each example
- Potential challenges and edge cases
- Success criteria for implementation

Planning agent can now create detailed implementation plan in:
`/workspaces/2025-raikes-re-learning-to-learn/.claude/features/sandbox-demo/plan.md`

### With Coloring Book Agent

Documentation includes:
- Learning guide directory structure
- Required format for coloring book guides
- Scaffolding strategy (type-level, function-level, implementation-level)
- Skill level targeting (university students)
- Step-by-step teaching approach

Coloring book guides will be created in:
`/workspaces/2025-raikes-re-learning-to-learn/.claude/features/sandbox-demo/coloring-book/`

### With Builder Agent (Future)

Research provides:
- Complete TypeScript type definitions
- Recommended npm packages (none needed!)
- Environment variable requirements
- API endpoint specifications
- Component architecture suggestions

## References Used

1. **TMDB API Official Documentation**
   - https://developer.themoviedb.org/docs/getting-started
   - https://developer.themoviedb.org/docs/authentication-application
   - https://developer.themoviedb.org/docs/rate-limiting

2. **Next.js Documentation**
   - API Routes (App Router)
   - Image Optimization
   - Environment Variables
   - TypeScript Integration

3. **Community Examples**
   - Movie apps with Next.js 13+ and TypeScript
   - TMDB integration patterns
   - Educational coding projects

4. **Web Search Insights**
   - Rate limiting best practices
   - Server-side caching strategies
   - TypeScript typing patterns for external APIs

## Next Steps for Planning Agent

1. Review research document thoroughly
2. Create detailed implementation plan with:
   - Phase breakdown (Foundation, Structure, Examples, Polish)
   - Task list for each phase
   - Dependencies between tasks
   - Estimated complexity per task
3. Coordinate with Coloring Book agent for learning guide creation
4. Define acceptance criteria for each example
5. Plan testing strategy (manual verification for demo purposes)

## Questions for Discussion

1. **Shared vs. Isolated Components:** Should examples share components (DRY) or duplicate them (isolation for teaching)?
2. **Solution Branch:** Should we create a separate branch with all TODOs completed for instructor reference?
3. **Scaffolding Amount:** What percentage of code should be TODOs vs. complete? (Recommendation: 15-20% gaps)
4. **Landing Page Design:** Should `/sandbox` explain learning objectives or just link to examples?
5. **Live Coding:** Should Example 6 be created for spontaneous live coding during Q&A?

## Success Metrics

This research will be successful if:
- Planning agent can create detailed implementation plan without additional research
- All technical questions about TMDB API are answered
- Educational objectives are clear and measurable
- File structure supports maintainability and teaching goals
- Integration with Coloring Book agent is well-defined
- Implementation can proceed without dependency blockers

---

**Status:** Research Complete - Ready for Planning Phase
**Next Agent:** Planning Agent
**Handoff Document:** `/workspaces/2025-raikes-re-learning-to-learn/.claude/features/sandbox-demo/research.md`
