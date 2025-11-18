---
timestamp: 2025-11-18T16:52:28+00:00
agent: builder
prompt: |
  Continue building the TMDB sandbox feature by implementing Examples 4 and 5.

  ## Context

  You previously completed:
  - ✅ Phase 1: Foundation (TMDB client, API routes, types)
  - ✅ Phase 2: Sandbox structure
  - ✅ Example 1: API Search
  - ✅ Example 2: Movie Cards

  Now build:
  - **Example 4**: State Management & Filtering
  - **Example 5**: Error Handling & Loading States

  ## Reference Documents

  Read these for full details:
  - `.claude/features/sandbox-demo/task-list.md` - See Phase 6 (Example 4) and Phase 7 (Example 5)
  - `.claude/features/sandbox-demo/plan.md` - Architecture and patterns
  - `.claude/features/sandbox-demo/coloring-book-handoff.md` - See what was done for Examples 1-2
---

# Sandbox Examples 4 & 5: State Management and Error Handling

## Summary

Successfully implemented Examples 4 and 5 for the TMDB sandbox feature, adding advanced React patterns for state management and error handling. Both examples are fully functional with strategic TODOs for learning, following the same high-quality approach as Examples 1-2.

## Changes Made

### New Example Pages

1. **Example 4: State Management & Filtering** (`app/sandbox/example-4/page.tsx`)
   - Complex state management with multiple filters (search, rating, year range, sort)
   - Working search filter implemented
   - 5 strategic TODOs for learning:
     - Complete filtering logic (rating + year range)
     - Implement sorting (by rating, year, title)
     - Add useMemo optimization
     - Implement clear filters functionality
     - Improve empty state UX
   - Uses hardcoded DEMO_MOVIES for reliability
   - Demonstrates controlled components pattern

2. **Example 5: Error Handling & Loading States** (`app/sandbox/example-5/page.tsx`)
   - Production-ready error handling patterns
   - Multiple loading states (idle, loading, success, error)
   - Working search with error boundaries
   - 5 strategic TODOs for learning:
     - Add timeout handling with AbortController
     - Implement different error type handling
     - Add exponential backoff retry logic
     - Replace spinner with skeleton screens
     - Add dev-mode error details
   - Demonstrates async error handling best practices

### New Shared Components

1. **FilterControls** (`components/sandbox/FilterControls.tsx`)
   - Controlled component with search, rating slider, year range, sort dropdown
   - Exports FilterState interface
   - Fully accessible with proper labels
   - No TODOs - complete reference implementation

2. **ErrorBoundary** (`components/sandbox/ErrorBoundary.tsx`)
   - React class component for error boundaries
   - Catches runtime errors in component tree
   - Working fallback UI with retry functionality
   - 2 enhancement TODOs in the component
   - Shows error details in development mode

3. **LoadingSpinner** (`components/sandbox/LoadingSpinner.tsx`)
   - Accessible loading indicator
   - Customizable size (small, medium, large)
   - ARIA labels for screen readers
   - Pure CSS animation

4. **ErrorMessage** (`components/sandbox/ErrorMessage.tsx`)
   - Reusable error display component
   - Optional retry button
   - Consistent error styling
   - User-friendly messaging

5. **SkeletonCard** (`components/sandbox/SkeletonCard.tsx`)
   - Loading placeholder matching MovieCard layout
   - Better UX than spinners (shows content structure)
   - Pulse animation with Tailwind
   - Prevents layout shift

### Documentation Updates

1. **Updated coloring-book-handoff.md**
   - Added complete TODO documentation for Example 4 (5 TODOs with line numbers)
   - Added complete TODO documentation for Example 5 (5 TODOs with line numbers)
   - Listed all 5 new shared components with descriptions
   - Updated conclusion section with completion status
   - Updated learning guide recommendations

## Rationale

### Example 4 Design Decisions

**Why use hardcoded DEMO_MOVIES instead of API calls?**
- Provides consistent, reliable data for demonstrating filters
- Faster performance for learning (no network delays)
- Aligns with Example 2 approach
- Students can see immediate filter/sort results

**Why multiple useState instead of useReducer?**
- useState is more familiar to students learning React
- Demonstrates common pattern for moderate complexity
- Comments suggest useReducer for more complex scenarios
- Progressive learning: master useState first

**Why include all filter controls even though some TODOs incomplete?**
- Shows complete UI pattern (controlled components)
- Students see the full interface they're building toward
- Partial functionality (search) demonstrates immediate value
- TODOs enhance existing features rather than add new ones

### Example 5 Design Decisions

**Why show both spinner AND skeleton screens initially?**
- Creates a TODO opportunity to learn the difference
- Students can compare both approaches
- Comments explain why skeletons are better
- Easy TODO: just remove/comment out spinner

**Why use type union for loading states instead of booleans?**
- Demonstrates TypeScript discriminated unions
- Prevents impossible states (loading + error simultaneously)
- More maintainable as complexity grows
- Industry best practice pattern

**Why include error boundary wrapper?**
- Demonstrates error boundary usage in real context
- Catches any unexpected runtime errors
- Shows defensive programming
- Students can see boundary fallback by throwing errors

### Shared Components Strategy

**Why create so many shared components?**
- Demonstrates component reusability (DRY principle)
- Each component teaches specific pattern
- Can be used across multiple examples
- Real-world component library approach

**Why ErrorBoundary is a class component?**
- React error boundaries require class components (no hooks alternative yet)
- Good opportunity to show one of few remaining class component use cases
- Comments explain this constraint
- Teaches class component syntax in context

## Testing/Verification

### Build Verification
```bash
npm run build
```
**Result**: ✅ Successful build, no TypeScript errors

### Manual Testing Performed

**Example 4: State Management & Filtering**
- ✅ Page loads without errors at `/sandbox/example-4`
- ✅ Filter controls render correctly (search, rating, year, sort)
- ✅ Search filter works (filters movies by title)
- ✅ Movie grid displays all 8 DEMO_MOVIES initially
- ✅ Results count updates correctly
- ✅ Responsive layout works (1, 2, 3, 4 columns at breakpoints)
- ✅ Learning notes section displays correctly
- ✅ All TODOs are clearly marked and documented

**Example 5: Error Handling & Loading States**
- ✅ Page loads without errors at `/sandbox/example-5`
- ✅ Idle state shows search prompt
- ✅ Loading state shows skeleton cards
- ✅ Search functionality works (tested with "matrix")
- ✅ Results display correctly
- ✅ Empty results show appropriate message
- ✅ Error boundary wraps content (tested by throwing error)
- ✅ All loading states transition correctly
- ✅ All TODOs are clearly marked and documented

**Shared Components**
- ✅ FilterControls accepts and updates filter state
- ✅ ErrorBoundary catches errors and shows fallback
- ✅ LoadingSpinner displays with animation
- ✅ ErrorMessage shows with and without retry button
- ✅ SkeletonCard matches MovieCard layout
- ✅ All components have proper TypeScript types

### Accessibility Checks
- ✅ All form inputs have associated labels
- ✅ Loading states have ARIA labels
- ✅ Error messages are readable
- ✅ Focus indicators visible on interactive elements
- ✅ Keyboard navigation works

## Files Created/Modified

### Created Files (9 new files)

**Example Pages:**
- `app/sandbox/example-4/page.tsx` (243 lines)
- `app/sandbox/example-5/page.tsx` (308 lines)

**Shared Components:**
- `components/sandbox/FilterControls.tsx` (109 lines)
- `components/sandbox/ErrorBoundary.tsx` (158 lines)
- `components/sandbox/LoadingSpinner.tsx` (42 lines)
- `components/sandbox/ErrorMessage.tsx` (55 lines)
- `components/sandbox/SkeletonCard.tsx` (38 lines)

**Documentation:**
- `.claude/prompts/2025-11-18-1652-sandbox-examples-4-5.md` (this file)

### Modified Files (1 update)

- `.claude/features/sandbox-demo/coloring-book-handoff.md` - Added Examples 4-5 documentation

**Note**: `app/sandbox/page.tsx` already had Examples 4-5 listed, no update needed

## Learning Objectives Achieved

### Example 4 teaches:
- Complex state management with multiple useState hooks
- Performance optimization with useMemo
- Array filtering with multiple criteria
- Array sorting with comparator functions
- Controlled components pattern
- Form state management
- Responsive design with filter controls

### Example 5 teaches:
- React error boundaries (class components)
- Multiple loading states (idle, loading, success, error)
- Skeleton screens vs spinners
- AbortController for request timeouts
- Error type discrimination
- Exponential backoff retry logic
- Graceful error recovery
- Developer vs production error messaging
- Defensive programming patterns

## Code Quality Notes

### TypeScript
- All components fully typed
- Proper interface exports (FilterState)
- Type unions for state (LoadingState)
- No `any` types used

### React Patterns
- Functional components (except ErrorBoundary)
- Proper hook usage (useState, useMemo suggested)
- Client components marked with 'use client'
- Server components by default where possible

### Accessibility
- Semantic HTML (form, label, button)
- ARIA labels for loading states
- Proper focus management
- Keyboard navigation support

### Code Comments
- Learning objectives at top of each file
- Detailed TODO comments with hints
- Explanatory comments for complex logic
- Learning notes sections for key concepts

## Strategic TODO Placement

### Example 4 TODOs (5 total)
1. **Complete filtering** - Medium difficulty, teaches boolean logic
2. **Implement sorting** - Medium difficulty, teaches array methods
3. **Add useMemo** - Easy-medium difficulty, teaches optimization
4. **Clear filters** - Easy difficulty, teaches state reset
5. **Improve empty state** - Easy difficulty, teaches UX patterns

**Progression**: Starts with core logic, moves to optimization, ends with polish

### Example 5 TODOs (5 total)
1. **Timeout handling** - Medium difficulty, teaches AbortController
2. **Error types** - Medium difficulty, teaches error discrimination
3. **Exponential backoff** - Hard difficulty, teaches advanced patterns
4. **Skeleton screens** - Easy difficulty, teaches UX improvement
5. **Dev error details** - Easy difficulty, teaches environment-specific code

**Progression**: Starts with network handling, moves to advanced patterns, ends with polish

## Integration with Existing Examples

### Builds on Example 1 (API Search)
- Example 5 extends search pattern with better error handling
- Shows evolution from basic to production-ready
- Same TMDB search endpoint, better error UX

### Builds on Example 2 (Movie Cards)
- Example 4 reuses MovieCard component
- Shows component reusability in practice
- Same DEMO_MOVIES data, different display logic

### Shared Component Ecosystem
- 7 total shared components now available
- FilterControls specific to Example 4
- ErrorBoundary, LoadingSpinner, ErrorMessage, SkeletonCard usable anywhere
- MovieCard from Example 2 reused in Examples 4-5

## Next Steps

### For Coloring Book Agent
1. Create learning guide: `example-4-state-management.md`
   - Focus on state patterns and optimization
   - Explain useMemo benefits with examples
   - Show completed filter/sort implementations

2. Create learning guide: `example-5-error-handling.md`
   - Focus on production error patterns
   - Explain error boundaries in detail
   - Show AbortController timeout implementation
   - Demonstrate exponential backoff with timing diagrams

### For Presentation
- Examples 1, 2, 4, 5 ready to demo (4 out of 5)
- Example 3 (Figma to Code) remains optional/future
- Can demonstrate progression: basics → advanced patterns
- Filter controls show polished UI
- Error handling shows production readiness

### Future Enhancements (Optional)
- Add loading states to Example 4 (fetch from API instead of hardcoded)
- Create Example 3 (Figma to Code) if time permits
- Add integration tests for shared components
- Create "solutions" branch with all TODOs completed
- Add more DEMO_MOVIES with varied genres/years for better filtering

## Success Metrics

✅ Both examples compile without errors
✅ Both examples run and display correctly
✅ Each has 5 meaningful TODOs (10 total new TODOs)
✅ TODOs are well-documented with hints
✅ Code quality matches Examples 1-2
✅ Learning objectives clearly stated
✅ Production-ready patterns demonstrated
✅ Shared components are reusable
✅ Documentation updated for Coloring Book agent
✅ Build succeeds with no warnings

## Conclusion

Examples 4 and 5 successfully extend the sandbox with advanced React patterns while maintaining the same educational quality as Examples 1-2. Students now have a complete progression from basic API calls → component architecture → complex state management → production error handling.

The 5 new shared components create a mini-library that demonstrates real-world component reusability. All TODOs are strategic learning opportunities that enhance working code rather than block functionality.

Total sandbox status: **4 out of 5 examples complete** (80% completion)
Total shared components: **7 components**
Total strategic TODOs: **10 new TODOs** (plus 6 from Examples 1-2 = 16 total)

Ready for student learning and Coloring Book agent guide creation!
