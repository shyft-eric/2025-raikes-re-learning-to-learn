# Plan: Next.js Markdown Presentation Setup

## Research Summary

The research phase identified a modern approach to building a presentation application using:
- **Next.js 15** with App Router and TypeScript
- **MDX** for markdown slides with React component support
- **rehype-pretty-code** (Shiki-based) for build-time syntax highlighting with GitHub Dark theme
- **URL-based navigation** using dynamic routes for shareable slide URLs
- **react-hotkeys-hook** for keyboard shortcuts
- **Native Fullscreen API** for presentation mode

This approach provides a clean, performant, and maintainable presentation platform that supports both static slide content and interactive demonstrations.

## Implementation Strategy

The implementation follows a progressive enhancement approach:

1. Start with a minimal working Next.js application
2. Add MDX support and configure syntax highlighting
3. Build the slide viewing infrastructure with navigation
4. Layer on interactive features (keyboard shortcuts, fullscreen)
5. Polish styling and user experience
6. Create actual presentation content

The architecture uses Next.js Server Components for slide content (zero client JS for rendering) and Client Components only for interactive features (navigation, keyboard handling). All slides are pre-rendered at build time using `generateStaticParams` for fast navigation.

## Phase Overview

The implementation is organized into six logical phases that build upon each other:

**Phase 1: Project Initialization** - Set up the Next.js foundation with TypeScript, Tailwind, and verify the development environment.

**Phase 2: MDX Configuration** - Install and configure MDX with rehype-pretty-code for syntax highlighting, establish the build pipeline for markdown slides.

**Phase 3: Slide Infrastructure** - Create the slide storage system, file-based routing, metadata management, and basic slide viewer component.

**Phase 4: Navigation & UX** - Implement keyboard shortcuts, navigation UI, slide progress indicators, and fullscreen presentation mode.

**Phase 5: Styling & Polish** - Apply Tailwind styling for presentation aesthetics, optimize code block appearance, ensure responsive design.

**Phase 6: Testing & Content** - Verify all features work correctly, create initial presentation slides, document the system for future use.

### Phase 1: Project Initialization

**Goal**: Establish a working Next.js 15 application with TypeScript and Tailwind CSS

**Prerequisites**: Node.js installed, workspace ready

**Key Deliverables**:
- Next.js 15 project initialized with TypeScript
- Tailwind CSS configured and working
- Development server running successfully
- Basic project structure in place

### Phase 2: MDX Configuration

**Goal**: Enable MDX support with syntax highlighting for markdown slides

**Prerequisites**: Phase 1 complete, Next.js project running

**Key Deliverables**:
- MDX packages installed and configured
- rehype-pretty-code set up with GitHub Dark theme
- next.config.mjs configured for MDX compilation
- Sample MDX file rendering successfully
- Code blocks displaying with syntax highlighting

### Phase 3: Slide Infrastructure

**Goal**: Build the core slide system with dynamic routing and navigation logic

**Prerequisites**: Phase 2 complete, MDX rendering working

**Key Deliverables**:
- `/slides` directory with numbered MDX files
- Slide manifest system (`lib/slides.ts`) for metadata and ordering
- Dynamic route `/app/slides/[slug]/page.tsx` for slide viewing
- Slide navigation helpers (previous/next/current logic)
- Basic SlideViewer component
- TypeScript types for slides

### Phase 4: Navigation & UX

**Goal**: Add interactive features for presentation delivery

**Prerequisites**: Phase 3 complete, slides rendering at URLs

**Key Deliverables**:
- Keyboard navigation with react-hotkeys-hook (arrows, space, home/end)
- SlideNavigation component with visual controls
- Slide progress indicator (e.g., "5 / 12")
- Fullscreen mode using native Fullscreen API
- Fullscreen toggle button and F11/F keyboard shortcut

### Phase 5: Styling & Polish

**Goal**: Create professional presentation aesthetics and responsive design

**Prerequisites**: Phase 4 complete, all features functional

**Key Deliverables**:
- Tailwind-based slide styling with 16:9 aspect ratio
- Code block styling integrated with rehype-pretty-code
- Dark theme presentation mode
- Responsive design for different screen sizes
- Typography optimization for readability
- Visual polish (shadows, transitions, spacing)

### Phase 6: Testing & Content

**Goal**: Validate the complete system and create initial presentation slides

**Prerequisites**: Phase 5 complete, fully styled application

**Key Deliverables**:
- All keyboard shortcuts tested and working
- Fullscreen mode verified across browsers
- Build process completes without errors
- At least 3-5 sample slides created with varied content
- README documentation for usage
- Accessibility basics checked

## Technical Approach

### Architecture Decisions

**1. Server vs Client Component Strategy**
- Slide content rendering: Server Components (static, no JS)
- Navigation controls: Client Components (interactive)
- Clear boundaries using 'use client' directive
- Minimizes client-side JavaScript bundle

**2. Routing Pattern**
```
/app/slides/[slug]/page.tsx  → Dynamic slide viewer
/slides/*.mdx                → Markdown slide content files
/lib/slides.ts               → Slide manifest and navigation helpers
```

**3. Slide Discovery Method**
- Use manual slide manifest (not file system discovery)
- Provides explicit ordering and metadata
- Better TypeScript support with `as const`
- Simpler and more predictable for curated presentation

**4. MDX Processing Pipeline**
```
.mdx file → @next/mdx → rehype-pretty-code (Shiki) → HTML → React Component
```
- All processing happens at build time
- Zero runtime cost for syntax highlighting
- GitHub Dark theme applied server-side

### Design Patterns to Use

**1. Composition Pattern**
```typescript
<SlideViewer>
  <SlideContent />        {/* Server Component */}
  <SlideNavigation />     {/* Client Component */}
  <PresentationMode />    {/* Client Component */}
</SlideViewer>
```

**2. Custom Hooks for Reusability**
- `useKeyboardNav(previousSlug, nextSlug)` - Keyboard shortcut handling
- `useFullscreen()` - Fullscreen API wrapper
- `useSlidePosition(slug)` - Current slide state

**3. Type-Safe Slide Manifest**
```typescript
export const slides = [
  { slug: '01-intro', title: 'Re-Learning to Learn' },
  // ...
] as const

export type SlideSlug = typeof slides[number]['slug']
```

**4. Next.js 15 Async Params Pattern**
```typescript
export default async function SlidePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  // ...
}
```

### Integration Points with Existing Code

- Project already has `.claude/` directory structure
- Will add standard Next.js structure: `app/`, `components/`, `lib/`, `hooks/`
- Slides in `/slides` directory remain standalone markdown files
- No conflicts with existing CLAUDE.md or project documentation

## Risk Mitigation

### Potential Challenges Identified

**1. MDX Dynamic Import Path Resolution**
- **Risk**: TypeScript and bundler issues with dynamic MDX imports
- **Mitigation**: Use explicit import mapping or switch to static imports with object mapping
- **Contingency**: If dynamic imports fail, create a manual component map

**2. Next.js 15 Async Params**
- **Risk**: New async params API may cause confusion or errors
- **Mitigation**: Use proper TypeScript types and await params consistently
- **Validation**: Test dynamic routes early in Phase 3

**3. Server/Client Component Boundaries**
- **Risk**: Accidental mixing causing hydration errors
- **Mitigation**: Clear 'use client' directives, test composition patterns
- **Monitoring**: Watch for console warnings during development

**4. Keyboard Shortcut Conflicts**
- **Risk**: Browser shortcuts (F11, Ctrl+F) might conflict
- **Mitigation**: Use preventDefault() where appropriate, provide alternative shortcuts
- **Testing**: Test in multiple browsers

**5. Fullscreen API Browser Support**
- **Risk**: Older browsers may not support Fullscreen API
- **Mitigation**: Feature detection and graceful degradation
- **Fallback**: Hide fullscreen button if API unavailable

### Contingency Plans

**If MDX configuration fails:**
- Fall back to react-markdown with remark-gfm
- Lose React component embedding capability but maintain basic functionality

**If rehype-pretty-code has issues:**
- Switch to rehype-prism-plus
- Different syntax highlighter but similar results

**If dynamic routing proves problematic:**
- Use static imports with explicit route mapping
- More boilerplate but more predictable

### Areas Requiring Extra Attention

1. **TypeScript Configuration**: Ensure MDX types are properly recognized
2. **Build Validation**: Verify all slides compile without errors before deployment
3. **Mobile Support**: Touch navigation as alternative to keyboard shortcuts
4. **Performance**: Test with multiple large code blocks in slides
5. **Accessibility**: Keyboard focus management and screen reader support

## Success Criteria

### Functional Requirements

- [ ] All slides render correctly with markdown formatting
- [ ] Code blocks display with GitHub Dark syntax highlighting
- [ ] Keyboard navigation works smoothly (arrows, space, home/end)
- [ ] Fullscreen mode activates and exits properly (F11, F key, Esc)
- [ ] URL navigation allows direct linking to specific slides
- [ ] Browser back/forward buttons work correctly
- [ ] Slide progress indicator shows current position

### Technical Requirements

- [ ] Next.js build completes without errors or warnings
- [ ] TypeScript compiles with no type errors
- [ ] No console errors during runtime
- [ ] All slides pre-rendered at build time (fast page loads)
- [ ] Client bundle size is minimal (most rendering on server)

### User Experience Requirements

- [ ] Professional presentation aesthetics
- [ ] Responsive design works on laptop and projector screens
- [ ] Smooth navigation without janky transitions
- [ ] Code blocks are readable and properly formatted
- [ ] Clear visual feedback for navigation state
- [ ] Intuitive controls for first-time users

### Documentation Requirements

- [ ] README explains how to add new slides
- [ ] Comments in code explain key patterns
- [ ] TypeScript types document expected data structures
- [ ] Development workflow documented (npm run dev, build, etc.)

### Accessibility Requirements

- [ ] Keyboard-only navigation works completely
- [ ] Focus indicators are visible
- [ ] Semantic HTML structure (main, nav, article)
- [ ] ARIA labels on navigation controls
- [ ] Color contrast meets WCAG AA standards (4.5:1)

## Next Steps for Builder Agent

1. Begin with Phase 1: Initialize Next.js project with TypeScript and Tailwind
2. Verify each phase completes successfully before moving to next phase
3. Test keyboard shortcuts and navigation at each stage
4. Refer to research.md for specific code examples and configuration details
5. Create at least one sample slide in each phase to validate the pipeline
6. Report any blockers or issues immediately for plan adjustments

The detailed task breakdown is available in `task-list.md` for step-by-step execution.
