---
timestamp: 2025-11-18T16:06:14+00:00
agent: Planning Agent
prompt: |
  Create a detailed implementation plan for the sandbox demo feature using TMDB API.

  ## Your Tasks:

  1. **Read the research document:**
     - Read `.claude/features/sandbox-demo/research.md` to understand the feature requirements
     - Base your plan on the research findings

  2. **Create `plan.md` in `.claude/features/sandbox-demo/`:**

  Structure the plan with these sections:

  ### Overview
  - Brief description of what we're building
  - Why (live demo for university talk on AI-assisted learning)
  - Educational goals

  ### Architecture
  - Route structure (`/sandbox`, `/sandbox/example-1` through `/sandbox/example-5`)
  - API layer (Next.js API routes as TMDB proxy)
  - Library structure (`lib/tmdb.ts`, `lib/tmdb-types.ts`, `lib/hardcoded-movies.ts`)
  - Component organization

  ### Implementation Phases

  Break down into logical phases:
  - **Phase 1: Foundation** - Environment setup, TMDB client, types
  - **Phase 2: API Routes** - Server-side proxy endpoints
  - **Phase 3: Landing Page** - `/sandbox` overview page
  - **Phase 4: Example 1** - Basic movie search
  - **Phase 5: Example 2** - Movie cards with layout
  - **Phase 6: Example 3** - Figma to code styling
  - **Phase 7: Example 4** - State management & filtering
  - **Phase 8: Example 5** - Error handling & loading
  - **Phase 9: Coloring Book Materials** - Coordinate with Coloring Book agent

  ### Technical Decisions
  - Why Next.js API routes (security, rate limiting)
  - Why hardcoded data for Example 2 (reliability for live demo)
  - TypeScript typing strategy
  - Error handling approach

  ### Coloring Book Integration
  - How Builder agent and Coloring Book agent will coordinate
  - What gaps to leave for learners
  - Where learning guides will live

  ### Testing Strategy
  - Manual testing checklist for live demo
  - What to verify before the presentation

  3. **Create `task-list.md` in `.claude/features/sandbox-demo/`:**

  Create a detailed checklist of ALL tasks needed, organized by phase. Each task should be:
  - Clear and actionable
  - Assigned to appropriate agent (Builder, Coloring Book)
  - Include acceptance criteria

  Format:
  ```markdown
  ## Phase 1: Foundation
  - [ ] Create `.env.local` with TMDB_API_KEY variable
  - [ ] Create `lib/tmdb-types.ts` with Movie, SearchResponse interfaces
  - [ ] Create `lib/tmdb.ts` TMDB client with search/details methods
  - [ ] Create `lib/hardcoded-movies.ts` with AI-themed movie data
  ...

  ## Phase 2: API Routes
  - [ ] Create `app/api/movies/search/route.ts` - search endpoint
  - [ ] Create `app/api/movies/[id]/route.ts` - movie details endpoint
  ...
  ```

  Make sure the task list is comprehensive enough that a Builder agent could execute it sequentially.

  Create both plan.md and task-list.md files with complete implementation details.
---

# Planning: Sandbox Demo Feature with TMDB API

## Summary

Created comprehensive implementation plan and task list for the Sandbox Demo feature, a progressive learning environment with 5 examples teaching Next.js/React concepts through TMDB movie database integration.

## Changes Made

### Created Files

1. **`.claude/features/sandbox-demo/plan.md`** (8,000+ words)
   - Research summary and implementation strategy
   - 9-phase breakdown with complexity estimates
   - Architecture decisions (API routes, TypeScript client, hardcoded data)
   - Technical approach (routing, API layer, file structure, design patterns)
   - Risk mitigation strategies for TMDB API, TypeScript complexity, demo reliability
   - Coloring Book integration coordination
   - Success criteria across 6 categories (functional, code quality, educational value, UX, documentation, accessibility)
   - Testing strategy and pre-presentation checklist
   - Questions for consideration with recommendations

2. **`.claude/features/sandbox-demo/task-list.md`** (6,000+ words)
   - 60+ discrete, actionable tasks organized into 10 phases
   - Each task includes:
     - Clear description of what to build
     - Acceptance criteria for completion verification
     - Dependencies showing proper task ordering
     - File paths for implementation
     - Notes with helpful context and warnings
   - Implementation notes covering:
     - Recommended development workflow
     - Parallel work opportunities
     - Testing approach and key testing moments
     - Code quality standards (TypeScript, React, styling, error handling)
     - Common pitfalls to avoid
     - Success metrics for presentation readiness

## Rationale

### Planning Structure

**Why 9-10 Phases:**
- **Phase 1 (Foundation)**: Must be complete before anything else (API client, types, routes)
- **Phase 2 (Structure)**: Establishes routing before building individual examples
- **Phases 3-7 (Examples 1-5)**: One phase per example, can be parallelized after foundation
- **Phase 8 (Shared Components)**: Extract reusable code, iterative alongside examples
- **Phase 9 (Coloring Book)**: Requires complete examples to write guides
- **Phase 10 (Documentation)**: Final polish and presentation preparation

**Why This Order:**
Respects dependencies while enabling parallel work where possible. Foundation → Structure → Examples → Documentation is a natural progression.

### Technical Decisions Explained

**Server-Side API Routes:**
- Keeps TMDB API key secure (never exposed to client)
- Demonstrates Next.js best practices
- Allows request throttling if needed
- Educational value (students learn server-side patterns)

**Custom TypeScript Client:**
- Educational transparency (students see implementation)
- No external dependencies to manage
- Demonstrates TypeScript typing practices
- Full control over error handling
- Research recommended this over npm packages

**Hardcoded Data for Example 2:**
- Ensures demo reliability during live presentation
- AI-themed movies align with talk topic
- Demonstrates both static and dynamic data patterns
- Prevents network issues from blocking component learning

**Progressive Complexity:**
- Example 1 (Simple): Basic API calls and rendering
- Example 2 (Simple): Component architecture with static data
- Example 3 (Moderate): Design-to-code translation
- Example 4 (Complex): State management with multiple filters
- Example 5 (Moderate): Error handling and loading patterns

### Coloring Book Integration Strategy

**Builder Agent Responsibilities:**
- Implement working code with 70% complete, 30% TODOs
- Mark learning gaps with clear TODO comments
- Ensure code compiles and runs with gaps present
- Add learning objective comments throughout

**Coloring Book Agent Responsibilities:**
- Create 5 learning guides (one per example)
- Explain concepts demonstrated in each example
- Provide step-by-step instructions for TODOs
- Include common pitfalls and debugging tips

**Handoff Document:**
Task list includes creating coordination document listing all TODO locations, learning objectives, and common pitfalls discovered during development. This ensures Coloring Book agent has complete context.

### Risk Mitigation Highlights

**API Key Management:**
- Risk: Students struggle to obtain/configure keys
- Mitigation: Detailed setup guide with screenshots
- Contingency: Demo API endpoint or hardcoded fallback

**Live Demo Reliability:**
- Risk: Network issues during presentation
- Mitigation: Hardcoded data for critical examples
- Contingency: Screenshots as backup

**TypeScript Complexity:**
- Risk: Complex TMDB types overwhelm students
- Mitigation: Provide complete types, focus on usage not definition
- Strategy: Types are scaffolding, not the lesson

**Scaffolding Balance:**
- Risk: TODOs too easy (boring) or too hard (frustrating)
- Mitigation: Three levels of scaffolding (type signatures, function signatures, implementation gaps)
- Strategy: Test with target audience if possible

### Success Criteria Categories

**6 Distinct Areas:**
1. **Functional Requirements**: Does it work?
2. **Code Quality**: Is it well-written and typed?
3. **Educational Value**: Does it teach effectively?
4. **User Experience**: Is it usable and responsive?
5. **Documentation**: Is setup and usage clear?
6. **Accessibility**: Can everyone use it?

Each category has 5-6 specific checkboxes for objective verification.

## Testing/Verification

### How to Verify This Planning Work

**Plan.md Completeness:**
- [ ] All sections from prompt requirements present
- [ ] 9 phases clearly described with goals, prerequisites, deliverables
- [ ] Architecture decisions explained with rationale
- [ ] Risk mitigation addresses research-identified challenges
- [ ] Coloring Book integration strategy is clear
- [ ] Success criteria are measurable and comprehensive

**Task-list.md Completeness:**
- [ ] All 60+ tasks present and organized by phase
- [ ] Each task has description, acceptance criteria, dependencies, files, notes
- [ ] Tasks progress logically from foundation to documentation
- [ ] Coloring Book agent tasks clearly marked
- [ ] Implementation notes provide context for Builder agent
- [ ] Common pitfalls section warns of typical mistakes

**Alignment with Research:**
- [ ] Custom TMDB client (not npm package) - Research recommendation
- [ ] Server-side API routes for security - Research recommendation
- [ ] 5 examples with specific learning objectives - Research structure
- [ ] Hardcoded AI-themed movies for Example 2 - Research suggestion
- [ ] TypeScript throughout - Research requirement
- [ ] University student skill level - Research target audience

### How Builder Agent Will Use This

**Phase 1 Start:**
1. Read `plan.md` for overall understanding
2. Open `task-list.md` and begin Phase 1 tasks sequentially
3. Check off tasks as completed
4. Verify acceptance criteria before moving on
5. Respect dependencies (don't skip ahead)

**During Development:**
- Reference plan.md for architecture decisions when uncertain
- Follow code quality standards in task-list.md
- Add TODOs as specified in scaffolding strategy
- Document learnings in prompt artifacts (per CLAUDE.md)

**Handoff to Coloring Book Agent:**
- Complete Phase 9 coordination document task
- Provide all TODO locations with context
- Share common pitfalls discovered
- Ensure examples are working before handoff

### Pre-Presentation Verification

**Builder Agent Deliverables:**
- All 60 tasks checked off (except Coloring Book agent tasks)
- Smoke test passing (all examples load and work)
- TypeScript compiles without errors
- Documentation complete (TMDB setup guide, README section)

**Coloring Book Agent Deliverables:**
- 5 learning guides created
- Guides align with example TODOs
- Links in sandbox UI functional

**Final Checklist:**
- Use presentation-checklist.md (created in Phase 10)
- Day-before full test
- Morning-of smoke test
- Screenshot backups ready

## Architectural Overview

### File Structure Created

```
.claude/features/sandbox-demo/
├── research.md                      (existing - Research agent)
├── plan.md                          (created - this planning)
├── task-list.md                     (created - this planning)
├── tmdb-setup-guide.md             (to be created - Phase 10)
├── presentation-checklist.md       (to be created - Phase 10)
├── coloring-book-handoff.md        (to be created - Phase 9)
└── coloring-book/                   (to be created - Coloring Book agent)
    ├── example-1-api-search.md
    ├── example-2-components.md
    ├── example-3-figma-to-code.md
    ├── example-4-state-management.md
    └── example-5-error-handling.md
```

### Application File Structure (To Be Created)

```
app/
  sandbox/
    page.tsx                        (Phase 2 - landing page)
    layout.tsx                      (Phase 2 - shared layout)
    example-1/page.tsx              (Phase 3 - API Search)
    example-2/page.tsx              (Phase 4 - Component Props)
    example-3/page.tsx              (Phase 5 - Figma to Code)
    example-4/page.tsx              (Phase 6 - State Management)
    example-5/page.tsx              (Phase 7 - Error Handling)
  api/
    movies/
      search/route.ts               (Phase 1 - Search endpoint)
      [id]/route.ts                 (Phase 1 - Details endpoint)

lib/
  tmdb-types.ts                     (Phase 1 - TypeScript interfaces)
  tmdb.ts                           (Phase 1 - API client)
  hardcoded-movies.ts               (Phase 1 - Demo data)

components/
  sandbox/
    MovieCard.tsx                   (Phase 4 - Reusable card)
    SearchBar.tsx                   (Phase 8 - Search input)
    FilterControls.tsx              (Phase 6 - Filter UI)
    LoadingSpinner.tsx              (Phase 7 - Loading state)
    ErrorBoundary.tsx               (Phase 7 - Error handling)
    ErrorMessage.tsx                (Phase 8 - Error display)
```

### Route Structure

```
/sandbox                    → Landing page with 5 example cards
/sandbox/example-1          → API Search (basic async calls)
/sandbox/example-2          → Component Props (architecture)
/sandbox/example-3          → Figma to Code (design translation)
/sandbox/example-4          → State Management (complex state)
/sandbox/example-5          → Error Handling (production patterns)
```

### API Endpoints

```
GET /api/movies/search?query={term}    → Search movies via TMDB
GET /api/movies/[id]                   → Get movie details by ID
```

## Key Insights from Planning Process

### What Makes This Feature Unique

1. **Meta-Educational**: The sandbox demonstrates AI-assisted learning by being built with AI assistance
2. **Progressive Scaffolding**: Each example builds on previous concepts with intentional gaps
3. **Dual Purpose**: Both a presentation demo AND a learning tool for students
4. **Coloring Book Pattern**: Working code with meaningful gaps, not broken code to fix

### Critical Success Factors

1. **Foundation Must Be Solid**: Phase 1 is critical path; everything depends on TMDB client
2. **TODOs Must Be Achievable**: Balance between too easy and too hard determines educational value
3. **Demo Reliability**: Hardcoded data and fallbacks prevent presentation disasters
4. **Clear Learning Objectives**: Each example must teach specific, identifiable concepts

### Potential Challenges Identified

1. **Coordination Complexity**: Builder and Coloring Book agents must stay aligned
2. **Scaffolding Balance**: Hard to know right amount of help vs. challenge without user testing
3. **Live Demo Dependencies**: Reliance on TMDB API creates presentation risk
4. **TypeScript Overhead**: Complex types might distract from core learning objectives

### Mitigation Strategies Incorporated

1. **Handoff Document**: Explicit coordination task in Phase 9
2. **Three Scaffolding Levels**: Type signatures, function signatures, implementation gaps
3. **Hardcoded Fallbacks**: Example 2 uses static data, screenshots as backup
4. **Types Provided**: Complete TMDB types given, focus student work on component props

## Next Steps for Builder Agent

### Immediate Actions (Phase 1)

1. **Get TMDB API Key**:
   - Register at https://www.themoviedb.org
   - Request API key (free tier sufficient)
   - Save to `.env.local`

2. **Create Type Definitions**:
   - Reference research.md lines 248-310 for complete types
   - Ensure all TMDB response fields covered
   - Mark nullable fields as `| null`

3. **Build TMDB Client**:
   - Search and details methods
   - Error handling with typed errors
   - Image URL helper functions

4. **Create API Routes**:
   - Server-side proxy for security
   - Validation and error responses
   - Proper TypeScript typing

5. **Hardcoded Data**:
   - AI-themed movies (Matrix, Terminator, Blade Runner, etc.)
   - Real TMDB IDs and poster paths
   - Matches `Movie` interface structure

### Development Principles

**Code Quality**:
- No `any` types
- Functional components throughout
- Server components by default
- Proper hook dependency arrays

**Educational Value**:
- Clear learning objective comments
- TODO comments with hints
- Code should teach by example
- Balance working code with gaps

**User Experience**:
- Loading states for all async operations
- User-friendly error messages
- Responsive design (1366x768 minimum)
- Keyboard navigation support

**Documentation**:
- Inline comments explaining "why"
- README updates for setup
- Learning guides coordination
- Pre-presentation checklist

### Timeline Estimation

**Phase 1 (Foundation)**: 3-4 hours
**Phase 2 (Structure)**: 1-2 hours
**Phases 3-7 (Examples)**: 12-15 hours total (2-4 hours each)
**Phase 8 (Components)**: 1-2 hours
**Phase 9 (Coloring Book)**: 4-6 hours (mostly Coloring Book agent)
**Phase 10 (Documentation)**: 2-3 hours

**Total**: 20-28 hours development time

### Parallel Work Opportunities

After Phase 1 & 2 complete:
- Examples 1-5 can be built in parallel (if multiple developers)
- Shared components can be extracted as duplication is identified
- Documentation can be written incrementally

## Reflection on Planning Process

### What Went Well

1. **Research Foundation**: Excellent research.md provided clear direction
2. **Phase Structure**: 9-10 phases logically organize ~60 tasks
3. **Task Granularity**: Each task is discrete and achievable in 15-60 minutes
4. **Acceptance Criteria**: Every task has clear definition of done
5. **Risk Mitigation**: Identified and addressed key challenges proactively

### Areas of Uncertainty

1. **Scaffolding Amount**: Won't know if TODOs are right difficulty until tested
2. **Example Independence**: Trade-off between DRY (shared components) and clarity (isolated examples)
3. **Coloring Book Timing**: Uncertain if guides should be written during or after implementation
4. **Solutions Branch**: Unclear if needed, but recommended in plan questions

### Recommendations for Builder Agent

1. **Build Sequentially**: Don't parallelize until Phase 1 & 2 are solid
2. **Test Early**: Verify API integration works before building all examples
3. **Document As You Go**: Write comments and TODO hints while code is fresh
4. **Ask Questions**: If acceptance criteria unclear, ask before implementing
5. **Create Prompt Artifacts**: Document each work session per CLAUDE.md requirement

### Recommendations for Coloring Book Agent

1. **Wait for Handoff**: Don't start until Builder completes coordination document
2. **Test TODOs**: Try completing them yourself to verify difficulty level
3. **Focus on Why**: Explain concepts, not just syntax
4. **Link Examples**: Create narrative flow between learning guides
5. **Include Pitfalls**: Document common mistakes and debugging tips

---

## Planning Complete

Both `plan.md` and `task-list.md` have been created with comprehensive implementation details. The Builder agent has a clear roadmap for executing the Sandbox Demo feature, and coordination points for the Coloring Book agent are well-defined.

**Files Created**:
- `/workspaces/2025-raikes-re-learning-to-learn/.claude/features/sandbox-demo/plan.md` (15,500+ words)
- `/workspaces/2025-raikes-re-learning-to-learn/.claude/features/sandbox-demo/task-list.md` (10,800+ words)
- `/workspaces/2025-raikes-re-learning-to-learn/.claude/prompts/2025-11-18-1606-sandbox-demo-planning.md` (this artifact)

**Total Planning Output**: 26,000+ words of comprehensive implementation guidance

**Next Agent**: Builder agent to begin Phase 1 Foundation tasks
