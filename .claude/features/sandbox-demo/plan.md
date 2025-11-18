# Plan: Sandbox Demo Feature with TMDB API

## Research Summary

The research identifies a progressive learning sandbox feature consisting of 5 example pages that teach Next.js and React concepts through hands-on movie database interactions. Key findings:

- **Educational Purpose**: Live demonstration for university talk on AI-assisted learning
- **Target Audience**: University students with intermediate programming knowledge
- **API Integration**: TMDB API for real movie data, with server-side proxy for security
- **Coloring Book Style**: Intentional gaps in working code for students to fill
- **Progressive Complexity**: Each example builds on previous concepts

The research recommends:
1. Custom TypeScript TMDB client (educational transparency)
2. Next.js API routes for server-side calls (security, best practices)
3. Hardcoded AI-themed movie data for Example 2 (reliability)
4. Five distinct examples with clear learning objectives
5. Companion learning guides created by Coloring Book agent

## Implementation Strategy

### Overall Approach

Build a standalone `/sandbox` feature with 5 progressively complex examples, each demonstrating specific Next.js/React patterns. The implementation prioritizes:

1. **Educational Value**: Code should be transparent and instructive
2. **Working Foundation**: All examples compile and run from the start
3. **Meaningful Gaps**: TODOs that enhance understanding, not block functionality
4. **Real-World Patterns**: Demonstrate actual Next.js/React best practices
5. **Meta-Learning**: The sandbox itself exemplifies AI-assisted development

### Architecture Decisions

**Server-Side API Proxy**
- Use Next.js API routes (`app/api/movies/*`) to proxy TMDB requests
- Keeps API keys secure (never exposed to client)
- Demonstrates Next.js server-side capabilities
- Allows request throttling and basic caching if needed

**Custom TypeScript Client**
- Build typed client in `lib/tmdb.ts` instead of using npm package
- Educational transparency (students see implementation)
- Full control over error handling
- Demonstrates TypeScript best practices

**Hardcoded Data Strategy**
- Example 2 uses hardcoded AI-themed movies (`lib/hardcoded-movies.ts`)
- Ensures reliability during live demo
- Other examples use real TMDB API calls
- Demonstrates both static and dynamic data patterns

**Component Strategy**
- Shared components in `components/sandbox/` for reusability
- Example-specific components co-located in example folders
- Balance between DRY principles and pedagogical clarity

## Phase Overview

### Phase 1: Foundation (Complexity: Medium)
**Goal**: Set up TMDB API integration infrastructure
**Prerequisites**: TMDB API key, Next.js project running
**Key Deliverables**:
- TypeScript type definitions for TMDB responses
- TMDB client library with search/details methods
- Server-side API routes for movie search and details
- Hardcoded movie data file with AI-themed films
- Environment variable configuration

**Why This First**: Establishes the data layer that all examples depend on. API routes and typed client are core infrastructure.

### Phase 2: Sandbox Structure (Complexity: Low)
**Goal**: Create navigation framework for 5 examples
**Prerequisites**: Phase 1 complete
**Key Deliverables**:
- Sandbox landing page (`/sandbox`) with example cards
- Shared layout with breadcrumb navigation
- Route structure for all 5 examples
- Placeholder pages for each example

**Why This Second**: Provides structure for iterative development. Can build examples independently once structure exists.

### Phase 3: Example 1 - API Search (Complexity: Simple)
**Goal**: Teach basic async API calls and data rendering
**Prerequisites**: Phase 1 & 2 complete
**Key Deliverables**:
- Search input with basic functionality
- API call to TMDB search endpoint
- List rendering of movie results
- TypeScript typing demonstration
- TODOs for query validation, debouncing, empty state

**Learning Objectives**: Async/await, API authentication, TypeScript response typing, basic error handling

### Phase 4: Example 2 - Movie Cards (Complexity: Simple)
**Goal**: Teach component architecture and props
**Prerequisites**: Phase 1 & 2 complete
**Key Deliverables**:
- MovieCard component with TypeScript interface
- Grid layout using Tailwind CSS
- Next.js Image component integration
- Responsive design patterns
- TODOs for props interface, responsive classes, fallback images

**Learning Objectives**: Component props, layout systems, image optimization, responsive design

### Phase 5: Example 3 - Figma to Code (Complexity: Moderate)
**Goal**: Demonstrate design-to-code translation workflow
**Prerequisites**: Phase 2 & 4 complete (reuses MovieCard)
**Key Deliverables**:
- Design specification (as comments or companion doc)
- Styled movie card matching Figma mockup
- Tailwind utility class demonstration
- Hover states and transitions
- TODOs for exact spacing, hover effects, responsive breakpoints

**Learning Objectives**: Design interpretation, Tailwind CSS utilities, visual hierarchy, interactive states

### Phase 6: Example 4 - State Management (Complexity: Complex)
**Goal**: Teach complex state patterns and performance optimization
**Prerequisites**: Phase 2 & 3 complete (uses live search)
**Key Deliverables**:
- Multiple filter controls (genre, year range, rating)
- useState for filter state management
- useMemo for computed filtered results
- Array filtering and sorting logic
- TODOs for filter logic, useMemo optimization, additional filters

**Learning Objectives**: Complex state, useMemo, controlled inputs, array methods, performance considerations

### Phase 7: Example 5 - Error Handling (Complexity: Moderate)
**Goal**: Teach production-ready error and loading patterns
**Prerequisites**: Phase 2 & 3 complete (extends search)
**Key Deliverables**:
- Error boundary component
- Loading spinner/skeleton states
- Retry logic for failed requests
- User-friendly error messages
- TODOs for error boundary fallback, retry button, skeleton screens

**Learning Objectives**: Error boundaries, loading states, async error handling, graceful degradation, accessibility

### Phase 8: Shared Components (Complexity: Simple)
**Goal**: Extract reusable UI components
**Prerequisites**: Phases 3-7 in progress
**Key Deliverables**:
- LoadingSpinner component
- ErrorMessage component
- MovieCard component (refined from Example 2)
- SearchBar component
- FilterControls component

**Why This Phase**: Can be built incrementally as examples are developed. Demonstrates component reusability.

### Phase 9: Coloring Book Materials (Complexity: Medium)
**Goal**: Create learning guides for each example
**Prerequisites**: Examples 1-5 complete
**Key Deliverables**:
- Coordination with Coloring Book agent
- Learning guide for each example (5 total)
- "View Learning Guide" links in sandbox UI
- Documentation for setup and usage
- Code snippet viewers (optional enhancement)

**Why This Last**: Requires completed examples to write accurate guides. Coloring Book agent needs working code to reference.

## Technical Approach

### Route Structure
```
/sandbox                    # Landing page
/sandbox/example-1          # API Search
/sandbox/example-2          # Component Props
/sandbox/example-3          # Figma to Code
/sandbox/example-4          # State Management
/sandbox/example-5          # Error Handling
```

### API Layer
```
/api/movies/search?query={term}           # Search movies
/api/movies/[id]                          # Get movie details
```

**Rate Limiting Strategy**: Basic in-memory throttling if needed (TMDB allows 50 req/sec)
**Error Handling**: Consistent error response format across all routes
**Caching**: Simple in-memory cache for repeated searches (optional enhancement)

### File Structure
```
app/
  sandbox/
    page.tsx                        # Landing page
    layout.tsx                      # Shared layout
    example-1/page.tsx              # API Search
    example-2/page.tsx              # Component Props
    example-3/page.tsx              # Figma to Code
    example-4/page.tsx              # State Management
    example-5/page.tsx              # Error Handling
  api/
    movies/
      search/route.ts               # Search endpoint
      [id]/route.ts                 # Details endpoint

lib/
  tmdb.ts                           # TMDB client
  tmdb-types.ts                     # TypeScript interfaces
  hardcoded-movies.ts               # Demo data

components/
  sandbox/
    MovieCard.tsx                   # Reusable card
    SearchBar.tsx                   # Search input
    FilterControls.tsx              # Filter UI
    LoadingSpinner.tsx              # Loading state
    ErrorBoundary.tsx               # Error handling
```

### TypeScript Strategy

**Complete Types Provided**: TMDB response types are complex scaffolding, not the lesson
**Student Focus Areas**:
- Component prop interfaces (Example 2)
- Filter state types (Example 4)
- Error handling types (Example 5)

**Type Files**:
- `lib/tmdb-types.ts`: Complete TMDB API types (provided)
- Component prop types: Partially complete with TODOs (learning opportunity)

### Design Patterns

1. **Server Components by Default**: Use client components only for interactivity
2. **Composition Over Configuration**: Build complex UIs from simple components
3. **Progressive Enhancement**: Start with basic functionality, add polish via TODOs
4. **Error Boundaries**: Demonstrate React error handling patterns
5. **Loading States**: Show skeleton screens and spinners appropriately

## Risk Mitigation

### Potential Challenges

**1. TMDB API Key Management**
- **Risk**: Students may struggle to obtain/configure API keys
- **Mitigation**: Clear documentation with screenshots, step-by-step guide
- **Contingency**: Provide demo API endpoint with rate limiting as fallback

**2. TypeScript Complexity**
- **Risk**: TMDB types are complex, may overwhelm students
- **Mitigation**: Provide complete types, focus on usage not definition
- **Strategy**: Types are scaffolding to support learning, not the lesson itself

**3. Example Interdependencies**
- **Risk**: If early examples fail, later examples may be blocked
- **Mitigation**: Each example should work independently when possible
- **Strategy**: Shared components are nice-to-have, not required

**4. Live Demo Reliability**
- **Risk**: Network issues or API downtime during presentation
- **Mitigation**: Hardcoded data for Example 2, cached responses option
- **Contingency**: Screenshot fallbacks for critical demonstrations

**5. Scaffolding Balance**
- **Risk**: TODOs either too easy (boring) or too hard (frustrating)
- **Mitigation**: Provide hints in comments, link to learning guides
- **Strategy**: Test scaffolds with target audience if possible

### Edge Cases to Handle

1. **Missing Poster Images**: Placeholder component with fallback
2. **Empty Search Results**: User-friendly empty state with suggestions
3. **API Errors**: Graceful error messages, retry functionality
4. **Long Text Content**: Truncation with tooltips or expand buttons
5. **Network Timeouts**: Loading state timeouts, error recovery

### Accessibility Considerations

**Minimum Standards** (In Scope):
- Semantic HTML elements
- Alt text for all images
- Keyboard navigation support
- ARIA labels for interactive controls
- Visible focus indicators
- Loading state announcements for screen readers

**Out of Scope** (Not Required):
- Full WCAG AAA compliance
- Comprehensive screen reader testing
- Advanced ARIA patterns (live regions, etc.)

## Coloring Book Integration

### Coordination Strategy

**Builder Agent Responsibilities**:
- Implement working code with intentional gaps (TODOs)
- Add comments indicating learning objectives
- Create clear acceptance criteria for each TODO
- Ensure examples compile and run with gaps present

**Coloring Book Agent Responsibilities**:
- Create learning guides for each example (5 total)
- Explain concepts demonstrated in each example
- Provide step-by-step instructions for completing TODOs
- Include common pitfalls and debugging tips
- Link examples together in progressive narrative

### Learning Guide Structure

Each guide should include:
1. **Overview**: What the example demonstrates
2. **Prerequisites**: Required knowledge
3. **Key Concepts**: Core ideas being taught
4. **Step-by-Step**: Guided implementation of TODOs
5. **Challenge Tasks**: Extensions for advanced learners
6. **Common Pitfalls**: What to watch out for
7. **Next Steps**: Link to next example

### Scaffolding Levels

**Level 1 - Type Signatures** (Highest Scaffolding):
```typescript
interface MovieCardProps {
  // TODO: Define props for title, poster, rating
}
```

**Level 2 - Function Signatures** (Medium Scaffolding):
```typescript
function filterByGenre(movies: Movie[], genre: string): Movie[] {
  // TODO: Filter movies array by genre
  return movies;
}
```

**Level 3 - Implementation Gaps** (Lower Scaffolding):
```typescript
const [query, setQuery] = useState('');
// TODO: Add debouncing with 300ms delay
```

### Example Distribution

- **Example 1**: Level 2-3 scaffolding (simpler concepts)
- **Example 2**: Level 1-2 scaffolding (props and types focus)
- **Example 3**: Level 3 scaffolding (styling details)
- **Example 4**: Level 2-3 scaffolding (state logic)
- **Example 5**: Level 1-2 scaffolding (error handling patterns)

## Success Criteria

### Functional Requirements
- [ ] All 5 examples compile without TypeScript errors
- [ ] All 5 examples run and display content correctly
- [ ] TMDB API integration works with valid API key
- [ ] Server-side API routes proxy requests securely
- [ ] Navigation between examples works smoothly
- [ ] Each example demonstrates stated learning objectives

### Code Quality
- [ ] TypeScript types are complete and accurate
- [ ] Components follow Next.js best practices
- [ ] Code includes meaningful TODO comments
- [ ] Intentional gaps are clearly marked and explained
- [ ] Error handling is consistent across examples

### Educational Value
- [ ] Examples progress logically in complexity
- [ ] Each example has 3-5 meaningful learning gaps
- [ ] TODOs are achievable for university students
- [ ] Code patterns demonstrate real-world practices
- [ ] Comments explain "why" not just "what"

### User Experience
- [ ] Responsive design works on laptop screens (1366x768 minimum)
- [ ] Loading states provide feedback during API calls
- [ ] Error messages are user-friendly and actionable
- [ ] Navigation is intuitive and clear
- [ ] Images load efficiently with proper optimization

### Documentation
- [ ] Clear setup instructions for TMDB API key
- [ ] README section explains sandbox purpose
- [ ] Each example has inline learning objectives
- [ ] Links to learning guides are functional
- [ ] Code comments provide helpful context

### Accessibility
- [ ] Semantic HTML throughout
- [ ] All images have descriptive alt text
- [ ] Keyboard navigation works for all interactive elements
- [ ] Focus indicators are clearly visible
- [ ] Color contrast meets WCAG AA standards

### Integration
- [ ] Coloring Book agent has created all 5 learning guides
- [ ] Examples align with learning guide instructions
- [ ] TODOs match learning guide step-by-step sections
- [ ] Navigation includes links to learning guides
- [ ] Code snippets are accurate in documentation

## Implementation Timeline

### Parallel Work Opportunities

**Can Start Immediately** (No Dependencies):
- Phase 1: Foundation (TMDB client, types, API routes)
- Phase 2: Sandbox structure (routing, layout)

**Can Work in Parallel** (After Phase 1 & 2):
- Example 1, 2, 3, 4, 5 (mostly independent)
- Shared components (extracted as needed)

**Must Be Sequential** (Dependencies):
- Phase 9 (Coloring Book) requires examples complete

### Estimated Complexity by Phase

- **Phase 1 (Foundation)**: 3-4 hours - TypeScript typing requires care
- **Phase 2 (Structure)**: 1-2 hours - Standard Next.js routing
- **Phase 3 (Example 1)**: 2 hours - Simplest example
- **Phase 4 (Example 2)**: 2-3 hours - Component architecture
- **Phase 5 (Example 3)**: 2-3 hours - Design translation takes time
- **Phase 6 (Example 4)**: 3-4 hours - Most complex logic
- **Phase 7 (Example 5)**: 2-3 hours - Error handling patterns
- **Phase 8 (Components)**: 1-2 hours - Extraction and refinement
- **Phase 9 (Coloring Book)**: 4-6 hours - Writing comprehensive guides

**Total Estimated Time**: 20-28 hours of development work

### Critical Path

1. Phase 1 (Foundation) → Required for all API-dependent examples
2. Phase 2 (Structure) → Required for all example pages
3. Examples 3, 4, 5 (Content) → Required for Coloring Book guides
4. Phase 9 (Coloring Book) → Final polish and documentation

## Testing Strategy

### Manual Testing Checklist

**API Integration**:
- [ ] Search returns accurate results from TMDB
- [ ] Movie details load correctly
- [ ] API key errors show helpful messages
- [ ] Rate limiting doesn't interfere with normal use
- [ ] Server-side proxy keeps keys secure (check Network tab)

**Example Functionality**:
- [ ] Example 1: Search works, results render, TODOs are clear
- [ ] Example 2: Cards display, grid responsive, hardcoded data correct
- [ ] Example 3: Styling matches spec, hover states work
- [ ] Example 4: Filters apply correctly, useMemo optimizes
- [ ] Example 5: Errors caught, loading states show, retry works

**Responsive Design**:
- [ ] Test at 1366x768 (common laptop resolution)
- [ ] Test at 1920x1080 (HD screens)
- [ ] Grid layouts adjust appropriately
- [ ] Text remains readable at all sizes
- [ ] Images scale without distortion

**Browser Compatibility**:
- [ ] Chrome (primary)
- [ ] Firefox (secondary)
- [ ] Safari (if presenting on Mac)

**Accessibility**:
- [ ] Tab navigation works through all interactive elements
- [ ] Focus indicators are visible
- [ ] Screen reader announces loading states
- [ ] Images have alt text
- [ ] Color contrast passes automated checks

### Pre-Presentation Verification

**Day Before Presentation**:
- [ ] All examples load successfully
- [ ] TMDB API key is valid and working
- [ ] No console errors in any example
- [ ] Navigation links all functional
- [ ] Learning guide links work (or gracefully indicate "coming soon")

**Morning of Presentation**:
- [ ] Quick smoke test of all 5 examples
- [ ] Verify internet connection for API calls
- [ ] Have hardcoded data ready as fallback
- [ ] Browser cache cleared for clean demo
- [ ] Screenshots of working examples as backup

## Questions for Consideration

### Design Decisions

1. **Component Sharing**: Should examples share components or keep isolated for clarity?
   - **Recommendation**: Share LoadingSpinner, ErrorMessage. Keep example-specific components isolated for pedagogical clarity.

2. **Scaffolding Amount**: How much code should be in initial scaffold vs. TODOs?
   - **Recommendation**: 70% working code, 30% TODOs. Examples should run immediately but be improvable.

3. **Solutions Branch**: Should we include a "solutions" branch for instructors?
   - **Recommendation**: Yes, create `sandbox-solutions` branch with all TODOs completed.

4. **Analytics**: Do we need to track which TODOs students complete?
   - **Recommendation**: Out of scope for initial release. Could be future enhancement.

5. **Learning Objectives**: Should sandbox landing page explain objectives?
   - **Recommendation**: Yes, brief overview of each example's focus on landing page.

### Technical Decisions

1. **Image Placeholder Strategy**: Use placeholder service or custom component?
   - **Recommendation**: Custom placeholder component (more control, no external dependency).

2. **Error Boundary Location**: One for entire sandbox or per example?
   - **Recommendation**: Per example for Example 5, optional boundary around landing page.

3. **Cache Strategy**: In-memory cache for API responses?
   - **Recommendation**: Simple 5-minute cache for search results, no cache for details.

4. **TypeScript Strictness**: How strict should type checking be?
   - **Recommendation**: Standard Next.js strictness, no `any` types.

## Handoff Notes

### For Builder Agent

**Priority Order**:
1. Start with Phase 1 (Foundation) - nothing else can proceed without it
2. Build Phase 2 (Structure) immediately after
3. Implement examples in order (1→2→3→4→5) for logical progression
4. Extract shared components (Phase 8) as you identify duplication
5. Coordinate with Coloring Book agent for Phase 9

**Key Reminders**:
- TODOs should enhance, not block functionality
- Comments should explain learning objectives
- Keep API keys in environment variables
- Test each example independently
- Document setup steps clearly

**Handoff to Coloring Book Agent**:
- Provide completed example code
- List all TODO locations with context
- Specify learning objectives for each example
- Include common pitfalls you encountered during development

### Dependencies

**External**:
- TMDB API account (free)
- API key in `.env.local`
- Next.js project (already exists)
- Tailwind CSS (already configured)

**Internal**:
- No dependencies on other features
- Sandbox is standalone addition to existing presentation app

**Future Enhancements** (Out of Scope):
- Live code editor in browser
- AI chat integration for answering questions
- Progress tracking for completed TODOs
- Video walkthroughs of solutions
- Additional examples (pagination, sorting, etc.)

---

## Plan Complete

This implementation plan transforms the research findings into a concrete development roadmap. The phased approach allows for iterative development while maintaining clear dependencies and success criteria.

**Next Step**: Create detailed `task-list.md` for Builder agent execution.
