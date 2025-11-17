# Task List: Next.js Markdown Presentation Setup

## Phase 1: Project Initialization

- [x] **Initialize Next.js 15 Project with TypeScript** (Complexity: simple)
  - **Description**: Run `npx create-next-app@latest` with TypeScript, Tailwind CSS, App Router, and recommended settings
  - **Acceptance Criteria**: Project created successfully, package.json shows Next.js 15+, TypeScript configured
  - **Dependencies**: None
  - **Files**: `package.json`, `tsconfig.json`, `next.config.mjs`, `app/layout.tsx`, `app/page.tsx`
  - **Notes**: Use project name as "." to install in current directory; say YES to TypeScript, Tailwind, App Router; NO to src/ directory

- [x] **Verify Tailwind CSS Configuration** (Complexity: simple)
  - **Description**: Check that Tailwind is properly configured with content paths and base styles
  - **Acceptance Criteria**: `tailwind.config.ts` exists with correct content paths, `app/globals.css` has Tailwind directives
  - **Dependencies**: Previous task
  - **Files**: `tailwind.config.ts`, `postcss.config.mjs`, `app/globals.css`
  - **Notes**: Ensure content array includes app/**, components/**, and future MDX files

- [x] **Install Additional Core Dependencies** (Complexity: simple)
  - **Description**: Install utility packages: clsx and tailwind-merge for class name handling
  - **Acceptance Criteria**: Both packages in package.json dependencies, npm install completes successfully
  - **Dependencies**: Previous task
  - **Files**: `package.json`
  - **Notes**: Run `npm install clsx tailwind-merge`

- [x] **Create Utility Functions File** (Complexity: simple)
  - **Description**: Create `lib/utils.ts` with cn() function for merging Tailwind classes
  - **Acceptance Criteria**: File exists, exports cn function using clsx and tailwind-merge
  - **Dependencies**: Previous task
  - **Files**: `lib/utils.ts`
  - **Notes**: Standard pattern: `export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))`

- [x] **Test Development Server** (Complexity: simple)
  - **Description**: Run `npm run dev` and verify the default Next.js page loads at localhost:3000
  - **Acceptance Criteria**: Server starts without errors, page loads in browser, no console errors
  - **Dependencies**: All previous Phase 1 tasks
  - **Files**: None (runtime test)
  - **Notes**: Check terminal output and browser console for any warnings or errors

## Phase 2: MDX Configuration

- [x] **Install MDX Dependencies** (Complexity: simple)
  - **Description**: Install @next/mdx, @mdx-js/loader, @mdx-js/react, and MDX type definitions
  - **Acceptance Criteria**: All packages installed, package.json updated, no installation errors
  - **Dependencies**: Phase 1 complete
  - **Files**: `package.json`
  - **Notes**: Run `npm install @next/mdx @mdx-js/loader @mdx-js/react @types/mdx`

- [x] **Install Syntax Highlighting Dependencies** (Complexity: simple)
  - **Description**: Install rehype-pretty-code and shiki for code syntax highlighting
  - **Acceptance Criteria**: Both packages installed (rehype-pretty-code v0.13+, shiki v1.0+)
  - **Dependencies**: Previous task
  - **Files**: `package.json`
  - **Notes**: Run `npm install rehype-pretty-code shiki`

- [x] **Configure MDX in next.config.mjs** (Complexity: moderate)
  - **Description**: Add MDX configuration with rehype-pretty-code plugin and GitHub Dark theme
  - **Acceptance Criteria**: next.config.mjs imports createMDX, configures rehype-pretty-code, exports withMDX wrapper
  - **Dependencies**: All MDX packages installed
  - **Files**: `next.config.mjs`
  - **Notes**: Use research.md lines 171-191 as reference; set theme to 'github-dark', keepBackground to false

- [x] **Add MDX Page Extensions** (Complexity: simple)
  - **Description**: Update next.config.mjs to include .mdx files in pageExtensions
  - **Acceptance Criteria**: pageExtensions array includes 'js', 'jsx', 'mdx', 'ts', 'tsx'
  - **Dependencies**: Previous task
  - **Files**: `next.config.mjs`
  - **Notes**: This allows .mdx files to be treated as pages/components

- [x] **Create MDX Components Configuration** (Complexity: simple)
  - **Description**: Create root-level `mdx-components.tsx` for custom MDX component mappings
  - **Acceptance Criteria**: File exists at project root, exports useMDXComponents function
  - **Dependencies**: MDX packages installed
  - **Files**: `mdx-components.tsx`
  - **Notes**: Use research.md lines 196-205 as reference; start with minimal implementation

- [x] **Create Test MDX Slide** (Complexity: simple)
  - **Description**: Create `/slides` directory and add `test.mdx` with markdown content and code block
  - **Acceptance Criteria**: Directory and file created, contains heading, paragraph, and JavaScript code block
  - **Dependencies**: MDX configuration complete
  - **Files**: `slides/test.mdx`
  - **Notes**: Include a code fence with ```javascript to test syntax highlighting

- [x] **Verify MDX Build Process** (Complexity: simple)
  - **Description**: Run `npm run build` and verify MDX files compile without errors
  - **Acceptance Criteria**: Build completes successfully, no MDX compilation errors in output
  - **Dependencies**: Test MDX file created
  - **Files**: None (build test)
  - **Notes**: This validates the entire MDX pipeline before proceeding; fix any errors before continuing

## Phase 3: Slide Infrastructure

- [x] **Create TypeScript Types for Slides** (Complexity: simple)
  - **Description**: Create `types/slides.ts` with interfaces for SlideMetadata and SlideNavigation
  - **Acceptance Criteria**: File exists with properly typed interfaces matching research.md lines 723-741
  - **Dependencies**: Phase 2 complete
  - **Files**: `types/slides.ts`
  - **Notes**: Export SlideMetadata, SlideNavigation, SlideProps interfaces

- [x] **Create Slide Manifest** (Complexity: moderate)
  - **Description**: Create `lib/slides.ts` with array of slide metadata (slug, title, order)
  - **Acceptance Criteria**: Exports slides array with at least 3 sample entries, uses 'as const' for type inference
  - **Dependencies**: TypeScript types created
  - **Files**: `lib/slides.ts`
  - **Notes**: Start with 01-intro, 02-example, 03-demo; export SlideSlug type from typeof

- [x] **Implement Slide Navigation Helper** (Complexity: moderate)
  - **Description**: Add getSlideNavigation() function to lib/slides.ts for prev/next/current logic
  - **Acceptance Criteria**: Function accepts slug, returns navigation object with current/previous/next/index/total
  - **Dependencies**: Slide manifest created
  - **Files**: `lib/slides.ts`
  - **Notes**: Reference research.md lines 533-543 for implementation pattern

- [x] **Create Dynamic Slide Route** (Complexity: moderate)
  - **Description**: Create `app/slides/[slug]/page.tsx` for dynamic slide rendering
  - **Acceptance Criteria**: File exists, implements async params pattern for Next.js 15, includes generateStaticParams
  - **Dependencies**: Slide manifest and types exist
  - **Files**: `app/slides/[slug]/page.tsx`
  - **Notes**: CRITICAL: params is Promise<{slug}> in Next.js 15, must await it (research.md lines 434-443)

- [x] **Implement MDX Dynamic Import** (Complexity: complex)
  - **Description**: Add dynamic import logic in [slug]/page.tsx to load MDX files from /slides directory
  - **Acceptance Criteria**: Slide page dynamically imports MDX based on slug, handles not found case
  - **Dependencies**: Dynamic route created
  - **Files**: `app/slides/[slug]/page.tsx`
  - **Notes**: Use pattern from research.md lines 517-524; wrap in try/catch for missing files

- [x] **Create Basic SlideViewer Component** (Complexity: moderate)
  - **Description**: Create `components/SlideViewer.tsx` with aspect ratio container and basic styling
  - **Acceptance Criteria**: Component accepts children, renders with 16:9 aspect ratio, centered layout
  - **Dependencies**: None (can work in parallel)
  - **Files**: `components/SlideViewer.tsx`
  - **Notes**: Use research.md lines 658-668 as reference; include dark background and white slide container

- [x] **Create Sample Slide Files** (Complexity: simple)
  - **Description**: Create 01-intro.mdx, 02-example.mdx, 03-demo.mdx in /slides with varied content
  - **Acceptance Criteria**: Three MDX files exist matching manifest slugs, include headings, text, code blocks
  - **Dependencies**: Slide manifest defines these slugs
  - **Files**: `slides/01-intro.mdx`, `slides/02-example.mdx`, `slides/03-demo.mdx`
  - **Notes**: Test different markdown features: lists, code blocks, emphasis, headings

- [x] **Test Slide Rendering at URLs** (Complexity: simple)
  - **Description**: Start dev server and navigate to /slides/01-intro, /slides/02-example, verify rendering
  - **Acceptance Criteria**: All three slides load successfully, markdown renders correctly, code has syntax highlighting
  - **Dependencies**: All previous Phase 3 tasks
  - **Files**: None (runtime test)
  - **Notes**: Check that GitHub Dark theme is applied to code blocks, no console errors

## Phase 4: Navigation & UX

- [x] **Install Keyboard Navigation Library** (Complexity: simple)
  - **Description**: Install react-hotkeys-hook for keyboard shortcut handling
  - **Acceptance Criteria**: Package installed (v4.5+), in package.json dependencies
  - **Dependencies**: Phase 3 complete
  - **Files**: `package.json`
  - **Notes**: Run `npm install react-hotkeys-hook`

- [x] **Create Keyboard Navigation Hook** (Complexity: moderate)
  - **Description**: Create `hooks/useKeyboardNav.ts` for arrow keys, space, home/end navigation
  - **Acceptance Criteria**: Hook accepts prev/next slugs, uses react-hotkeys-hook, navigates with useRouter
  - **Dependencies**: react-hotkeys-hook installed
  - **Files**: `hooks/useKeyboardNav.ts`
  - **Notes**: Must be client-side; use 'use client' directive; reference research.md lines 552-583

- [x] **Create SlideNavigation Component** (Complexity: moderate)
  - **Description**: Create `components/SlideNavigation.tsx` with prev/next buttons and keyboard nav integration
  - **Acceptance Criteria**: Client component with visual buttons, integrates useKeyboardNav hook, shows current slide number
  - **Dependencies**: Keyboard navigation hook created
  - **Files**: `components/SlideNavigation.tsx`
  - **Notes**: Should accept previousSlug, nextSlug, currentIndex, totalSlides as props

- [x] **Add Navigation to Slide Page** (Complexity: simple)
  - **Description**: Update app/slides/[slug]/page.tsx to include SlideNavigation component
  - **Acceptance Criteria**: Navigation component rendered, receives correct prev/next slugs from getSlideNavigation
  - **Dependencies**: SlideNavigation component exists
  - **Files**: `app/slides/[slug]/page.tsx`
  - **Notes**: Server component passes data to client component (SlideNavigation)

- [x] **Create Fullscreen Hook** (Complexity: moderate)
  - **Description**: Create `hooks/useFullscreen.ts` using native Fullscreen API
  - **Acceptance Criteria**: Hook provides isFullscreen state and toggleFullscreen function
  - **Dependencies**: None (can work in parallel)
  - **Files**: `hooks/useFullscreen.ts`
  - **Notes**: Reference research.md lines 590-617; handle fullscreenchange event for state updates

- [x] **Create PresentationMode Component** (Complexity: moderate)
  - **Description**: Create `components/PresentationMode.tsx` with fullscreen toggle button and F11/F/Esc shortcuts
  - **Acceptance Criteria**: Button toggles fullscreen, keyboard shortcuts work, visual feedback for fullscreen state
  - **Dependencies**: Fullscreen hook created
  - **Files**: `components/PresentationMode.tsx`
  - **Notes**: Use useHotkeys for F11, F, Esc; preventDefault on F11 to avoid browser default

- [x] **Add PresentationMode to Layout or Slide Page** (Complexity: simple)
  - **Description**: Add PresentationMode component to slide viewing interface
  - **Acceptance Criteria**: Fullscreen button visible on slides, clicking toggles fullscreen mode
  - **Dependencies**: PresentationMode component created
  - **Files**: `app/slides/[slug]/page.tsx` or `components/SlideViewer.tsx`
  - **Notes**: Consider placement - corner of screen, fixed position, unobtrusive

- [x] **Create Slide Progress Indicator** (Complexity: simple)
  - **Description**: Add visual indicator showing "N / Total" slide count
  - **Acceptance Criteria**: Indicator displays current and total slide numbers, updates on navigation
  - **Dependencies**: SlideNavigation component exists
  - **Files**: `components/SlideNavigation.tsx` or new component
  - **Notes**: Position in corner, subtle styling, visible but not distracting

- [x] **Test All Keyboard Shortcuts** (Complexity: simple)
  - **Description**: Verify right arrow, left arrow, space, shift+space, home, end, F11, F, Esc all work
  - **Acceptance Criteria**: All shortcuts navigate or toggle fullscreen as expected, no conflicts
  - **Dependencies**: All navigation components integrated
  - **Files**: None (functional test)
  - **Notes**: Test in Chrome, Firefox, Safari if possible; document any browser-specific issues

## Phase 5: Styling & Polish

- [x] **Configure Tailwind Typography Plugin** (Complexity: simple)
  - **Description**: Install @tailwindcss/typography and add to Tailwind config
  - **Acceptance Criteria**: Plugin installed, configured in tailwind.config.ts plugins array
  - **Dependencies**: Phase 4 complete
  - **Files**: `package.json`, `tailwind.config.ts`
  - **Notes**: Run `npm install @tailwindcss/typography`; enables prose classes for markdown

- [x] **Style SlideViewer Component** (Complexity: moderate)
  - **Description**: Apply professional presentation styling to SlideViewer with 16:9 aspect ratio, dark theme, centered layout
  - **Acceptance Criteria**: Slides display with proper dimensions, dark background, white slide canvas, shadows
  - **Dependencies**: Typography plugin installed
  - **Files**: `components/SlideViewer.tsx`
  - **Notes**: Use aspect-slide (16:9), max-width constraints, padding for content, prose classes for typography

- [x] **Create Custom Code Block Styles** (Complexity: moderate)
  - **Description**: Add CSS for code blocks in app/globals.css to enhance rehype-pretty-code output
  - **Acceptance Criteria**: Code blocks have proper padding, rounded corners, scrollbar styling, line highlighting support
  - **Dependencies**: MDX and syntax highlighting working
  - **Files**: `app/globals.css`
  - **Notes**: Reference research.md lines 700-717; style pre, code, .highlighted, .highlighted-chars classes

- [x] **Configure Tailwind Custom Theme Extensions** (Complexity: simple)
  - **Description**: Add custom aspect-ratio and color values to tailwind.config.ts theme.extend
  - **Acceptance Criteria**: Custom slide aspect ratio defined, any custom colors for presentation theme
  - **Dependencies**: None (can work in parallel)
  - **Files**: `tailwind.config.ts`
  - **Notes**: Add aspectRatio: { 'slide': '16 / 9' } for consistent slide dimensions

- [x] **Style Navigation Controls** (Complexity: simple)
  - **Description**: Apply polished styling to SlideNavigation buttons and progress indicator
  - **Acceptance Criteria**: Buttons have hover states, clear icons or text, good contrast, positioned well
  - **Dependencies**: SlideNavigation component exists
  - **Files**: `components/SlideNavigation.tsx`
  - **Notes**: Consider fixed positioning, semi-transparent background, fade in/out on mouse movement

- [x] **Style PresentationMode Component** (Complexity: simple)
  - **Description**: Apply styling to fullscreen toggle button for professional appearance
  - **Acceptance Criteria**: Button is visible but unobtrusive, has hover state, icon indicates fullscreen state
  - **Dependencies**: PresentationMode component exists
  - **Files**: `components/PresentationMode.tsx`
  - **Notes**: Use fullscreen icon, position in corner, match navigation control styling

- [x] **Implement Responsive Design** (Complexity: moderate)
  - **Description**: Ensure slides work on different screen sizes (laptop, large display, projector)
  - **Acceptance Criteria**: Slides maintain aspect ratio, readable at different sizes, no overflow issues
  - **Dependencies**: All components styled
  - **Files**: `components/SlideViewer.tsx`, `app/globals.css`
  - **Notes**: Test at 1920x1080, 1366x768, 2560x1440; use viewport constraints and responsive typography

- [x] **Add Slide Transition Effects** (Complexity: simple)
  - **Description**: Add subtle fade or transition effects between slides (optional, per user preference)
  - **Acceptance Criteria**: If implemented, transitions are smooth and don't delay navigation
  - **Dependencies**: Navigation working
  - **Files**: `components/SlideViewer.tsx`, potentially new CSS
  - **Notes**: User requested fade transitions; keep simple, consider CSS transitions or framer-motion

- [x] **Polish Typography and Spacing** (Complexity: simple)
  - **Description**: Fine-tune font sizes, line heights, heading scales for optimal readability
  - **Acceptance Criteria**: All text readable from distance, proper hierarchy, balanced whitespace
  - **Dependencies**: Content styled with prose classes
  - **Files**: `app/globals.css`, potentially `tailwind.config.ts` for typography overrides
  - **Notes**: Presentation text needs to be larger than typical web content; test legibility

## Phase 6: Testing & Content

- [x] **Test Build Process** (Complexity: simple)
  - **Description**: Run `npm run build` and verify production build completes without errors
  - **Acceptance Criteria**: Build succeeds, all slides pre-rendered, no TypeScript or build errors
  - **Dependencies**: All features implemented
  - **Files**: None (build test)
  - **Notes**: Check .next/server output for generated static pages

- [x] **Test All Keyboard Shortcuts in Build** (Complexity: simple)
  - **Description**: Run production build (`npm start`) and test all keyboard navigation
  - **Acceptance Criteria**: All shortcuts work identically to dev mode
  - **Dependencies**: Build successful
  - **Files**: None (functional test)
  - **Notes**: Sometimes client component behavior differs between dev and production

- [x] **Cross-Browser Fullscreen Testing** (Complexity: simple)
  - **Description**: Test fullscreen mode in Chrome, Firefox, and Safari (if available)
  - **Acceptance Criteria**: Fullscreen API works in all tested browsers, graceful degradation if unsupported
  - **Dependencies**: PresentationMode implemented
  - **Files**: None (compatibility test)
  - **Notes**: Document any browser-specific quirks; consider feature detection

- [x] **Create Initial Presentation Slides** (Complexity: moderate)
  - **Description**: Create 5 real slides matching the presentation outline (intro, tools, patterns, demo, reflection)
  - **Acceptance Criteria**: Five slides with actual content, varied markdown features, code examples
  - **Dependencies**: All styling complete
  - **Files**: `slides/01-framing.mdx`, `slides/02-tools.mdx`, `slides/03-patterns.mdx`, `slides/04-demo.mdx`, `slides/05-reflection.mdx`
  - **Notes**: Content should align with CLAUDE.md presentation structure; update lib/slides.ts manifest

- [x] **Update Home Page** (Complexity: simple)
  - **Description**: Update app/page.tsx with presentation title and link to first slide
  - **Acceptance Criteria**: Home page shows title "Re-Learning to Learn", description, and "Start Presentation" link
  - **Dependencies**: Slides exist
  - **Files**: `app/page.tsx`
  - **Notes**: Add presentation metadata, link to /slides/01-framing or first slide slug

- [x] **Create README Documentation** (Complexity: simple)
  - **Description**: Update README.md with project overview, development instructions, and usage guide
  - **Acceptance Criteria**: README explains project purpose, how to run dev server, how to add slides, how to navigate
  - **Dependencies**: All features complete
  - **Files**: `README.md`
  - **Notes**: Include keyboard shortcuts, how to add new slides to manifest, build/deploy instructions

- [x] **Add Accessibility ARIA Labels** (Complexity: simple)
  - **Description**: Add ARIA labels to navigation buttons, slide container, and fullscreen toggle
  - **Acceptance Criteria**: Screen reader announces navigation controls, current slide position, fullscreen state
  - **Dependencies**: All components exist
  - **Files**: `components/SlideNavigation.tsx`, `components/PresentationMode.tsx`, `components/SlideViewer.tsx`
  - **Notes**: Use aria-label, aria-current, role="navigation", etc.

- [x] **Verify Color Contrast** (Complexity: simple)
  - **Description**: Check that all text has sufficient contrast against backgrounds (WCAG AA: 4.5:1)
  - **Acceptance Criteria**: Text, code, and UI elements pass contrast ratio checks
  - **Dependencies**: All styling complete
  - **Files**: None (accessibility audit)
  - **Notes**: Use browser DevTools or online contrast checker; particularly important for code blocks

- [x] **Final QA Pass** (Complexity: simple)
  - **Description**: Complete end-to-end test of entire presentation flow
  - **Acceptance Criteria**: Can navigate full presentation with keyboard, fullscreen works, no console errors, professional appearance
  - **Dependencies**: All previous tasks complete
  - **Files**: None (final validation)
  - **Notes**: Simulate actual presentation scenario; verify no bugs or glitches

## Implementation Notes

### Key Considerations for the Builder

**1. Next.js 15 Async Params**
- Always await params in dynamic routes: `const { slug } = await params`
- This is a breaking change from Next.js 14 and earlier
- TypeScript types: `params: Promise<{ slug: string }>`

**2. Server vs Client Components**
- Default to Server Components for static content
- Only use 'use client' for interactive features (hooks, event handlers)
- Navigation and fullscreen components MUST be client components
- Slide content rendering should be server components

**3. MDX Import Pattern**
- Dynamic imports of MDX may require special webpack configuration
- If `import(\`@/slides/${slug}.mdx\`)` fails, consider creating an explicit mapping object
- Test imports early in Phase 3

**4. TypeScript Strictness**
- Project should use strict mode (verify tsconfig.json)
- Type all props, functions, and return values
- Use satisfies for configuration objects

**5. Code Block Styling**
- rehype-pretty-code generates specific class names and structure
- GitHub Dark theme is applied at build time (server-side)
- Custom CSS in globals.css enhances but doesn't replace Shiki output

**6. Keyboard Navigation**
- Must test preventDefault() for F11 to avoid browser conflicts
- Consider adding visual keyboard shortcuts guide (optional enhancement)
- Some shortcuts may not work in all browsers (document limitations)

### Suggested Testing Approach

**After Each Phase:**
1. Run `npm run dev` and manually test new features
2. Check browser console for errors or warnings
3. Verify TypeScript compilation (no red squiggles in IDE)
4. Test in fullscreen mode if applicable

**Before Phase Completion:**
1. Run `npm run build` to ensure production build works
2. Test navigation flow with keyboard only
3. Verify all links and routes resolve correctly
4. Check responsive behavior at different viewport sizes

### Performance Optimization Tips

- All slides are pre-rendered at build time (fast page loads)
- Syntax highlighting happens during build (zero runtime cost)
- Minimal client-side JavaScript (only for interactivity)
- Consider adding loading states if navigation feels slow
- Use Next.js Image component for any slide images (if added)

### Accessibility Basics Checklist

- [x] All interactive elements keyboard accessible
- [x] Focus visible on all focusable elements
- [x] Semantic HTML (main, nav, article tags)
- [x] ARIA labels on navigation controls
- [x] Color contrast meets WCAG AA standards
- [x] Screen reader tested (if available)
- [x] Keyboard navigation doesn't create traps
- [x] Fullscreen exit is obvious and accessible

### Common Pitfalls to Avoid

1. Forgetting 'use client' directive on interactive components
2. Not awaiting params in Next.js 15 dynamic routes
3. Importing MDX files incorrectly (path resolution issues)
4. Missing slide files in manifest causing build errors
5. Keyboard shortcuts conflicting with browser defaults
6. Fullscreen API not working due to missing user interaction trigger
7. CSS specificity issues with Tailwind and rehype-pretty-code styles
8. Hydration mismatches from server/client component mixing

### Extension Opportunities

Once core functionality is complete, consider:
- Speaker notes feature (separate view for presenter)
- Slide thumbnail overview/grid view
- Print/PDF export styling
- Dark mode toggle (though presentation already uses dark theme)
- Slide timer or presentation clock
- Remote control via mobile device
- Slide animations or reveals for bullet points
- Interactive code playgrounds in slides (Part 4 demo requirement)

---

**Task List Status**: Ready for builder agent execution
**Estimated Total Time**: 6-10 hours for experienced developer
**Last Updated**: 2025-11-17
