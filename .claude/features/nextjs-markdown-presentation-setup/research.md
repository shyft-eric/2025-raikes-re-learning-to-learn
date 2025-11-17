# Research: Next.js Markdown Presentation Setup

## Summary

This research covers best practices for building a modern presentation application using Next.js 14/15 with the App Router, TypeScript, Tailwind CSS, and a markdown-based slide system. The key findings recommend using MDX with rehype-pretty-code for syntax highlighting, URL-based navigation for slide routing, and the Fullscreen API for presentation mode. This approach provides a clean, performant, and maintainable presentation platform suitable for teaching and live demonstrations.

## Feature Understanding

### Core Requirements
- Next.js 14/15 application with TypeScript and Tailwind CSS
- Markdown-based slide system where slides are authored in `.md` or `.mdx` files
- Syntax highlighting for code blocks (critical for programming presentation)
- Navigation between slides with keyboard shortcuts
- Full-screen presentation mode
- Support for both static content and interactive demonstrations
- Professional presentation aesthetics with smooth transitions

### User Goals
- Create a slide-based presentation interface for a 50-minute talk
- Support live coding demonstrations with pre-staged examples
- Enable spontaneous demos based on audience requests
- Demonstrate AI-assisted development through the app's own creation
- Maintain markdown files that are readable standalone in the repository

### Scope Boundaries
- Focus on presentation delivery, not authoring tools
- 10-12 slides total (manageable without complex slide management)
- Web-based only (no native desktop app requirements)
- Single presentation focus (not a multi-presentation platform)

## Recommendations

### 1. Use MDX over react-markdown

**Recommendation:** Use `@next/mdx` with the App Router for maximum flexibility and performance.

**Justification:**
- MDX allows embedding React components directly in markdown (essential for interactive demos)
- Server-side rendering with App Router means zero client-side JS for syntax highlighting
- Better integration with Next.js ecosystem and TypeScript
- More powerful for the "live demo" requirements (Part 4 of presentation)
- Supports importing custom React components for interactive examples

**Trade-offs:**
- Slightly more complex initial setup than react-markdown
- Requires compilation step (but Next.js handles this automatically)
- Less forgiving of markdown syntax errors

### 2. Syntax Highlighting: rehype-pretty-code

**Recommendation:** Use `rehype-pretty-code` (powered by Shiki) for syntax highlighting.

**Justification:**
- Uses VS Code's syntax highlighting engine (extremely accurate)
- Supports any VS Code theme (consistent with developer expectations)
- Build-time highlighting (zero runtime JS cost)
- Works seamlessly with MDX and Next.js App Router
- Better performance than Prism-based solutions
- More modern and actively maintained than older alternatives

**Version:** `rehype-pretty-code` v0.13+ (supports Shiki v1.0+)

**Alternative considered:** `rehype-prism-plus` - Good option if you need Prism-specific features, but Shiki is recommended for modern projects.

### 3. URL-Based Navigation

**Recommendation:** Use file-based routing with dynamic segments: `/slides/[slug]/page.tsx`

**Justification:**
- Shareable URLs for specific slides (useful for reference after presentation)
- Browser history integration (back/forward buttons work)
- Deep linking support (can start at any slide)
- SEO-friendly (if presentation is published publicly)
- Better accessibility (proper navigation landmarks)
- Follows Next.js conventions and best practices

**Implementation pattern:**
```
/app/slides/[slug]/page.tsx  → Dynamic slide viewer
/slides/*.mdx                → Markdown slide content files
```

### 4. Keyboard Navigation Library

**Recommendation:** Use `react-hotkeys-hook` for keyboard shortcuts.

**Version:** Latest stable (v4.5+)

**Justification:**
- TypeScript support out of the box
- Scoped shortcuts (different keys for different contexts)
- Simple API for common patterns
- Works well with Next.js App Router and client components
- Active maintenance and community support

**Key shortcuts to implement:**
- Arrow keys: Next/previous slide
- Space/Shift+Space: Next/previous slide (PowerPoint-style)
- Home/End: First/last slide
- F11 or F: Toggle fullscreen
- Esc: Exit fullscreen
- Number keys: Jump to slide number (optional)

### 5. Fullscreen API for Presentation Mode

**Recommendation:** Use native Fullscreen API (no library needed).

**Justification:**
- Widely supported across modern browsers (2025)
- Native browser capability (no dependencies)
- Simple API: `element.requestFullscreen()` and `document.exitFullscreen()`
- Provides true presentation experience
- Works with keyboard navigation

**Security note:** Must be triggered by user interaction (button click or keyboard event).

## Best Practices

### Next.js 14/15 App Router (2025)

1. **Project Structure:**
   ```
   /app                      → App Router pages and layouts
     /slides/[slug]/page.tsx → Dynamic slide viewer
     layout.tsx              → Root layout
     page.tsx                → Home/index page
   /components               → Reusable React components
     /SlideViewer.tsx
     /SlideNavigation.tsx
     /CodeBlock.tsx
   /lib                      → Utility functions
     /markdown.ts            → MDX processing utilities
     /slides.ts              → Slide metadata and loading
   /hooks                    → Custom React hooks
     /useKeyboardNav.ts
     /useFullscreen.ts
   /types                    → TypeScript type definitions
   /slides                   → Markdown/MDX slide files
     01-intro.mdx
     02-tools.mdx
     ...
   /public                   → Static assets
   /styles                   → Global CSS and Tailwind
   ```

2. **Separate Content from Application Code:**
   - Keep `.mdx` files in `/slides` directory at project root
   - Makes slides readable in GitHub/repository viewers
   - Easier to manage content separately from application logic

3. **Use Server Components by Default:**
   - Slide content rendering should be Server Components
   - Only use Client Components for interactive features (navigation, fullscreen)
   - Reduces JavaScript bundle size significantly

4. **TypeScript Strictness:**
   - Enable strict mode in `tsconfig.json`
   - Type all component props and function parameters
   - Use `satisfies` operator for configuration objects

### MDX Configuration

1. **Install Dependencies:**
   ```bash
   npm install @next/mdx @mdx-js/loader @mdx-js/react
   npm install rehype-pretty-code shiki
   npm install @types/mdx
   ```

2. **Configure next.config.mjs:**
   ```typescript
   import createMDX from '@next/mdx'
   import rehypePrettyCode from 'rehype-pretty-code'

   const nextConfig = {
     pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
   }

   const withMDX = createMDX({
     extension: /\.mdx?$/,
     options: {
       rehypePlugins: [
         [rehypePrettyCode, {
           theme: 'github-dark',
           keepBackground: false,
         }],
       ],
     },
   })

   export default withMDX(nextConfig)
   ```

3. **mdx-components.tsx for Custom Components:**
   Create a root-level `mdx-components.tsx` for custom component mappings:
   ```typescript
   import type { MDXComponents } from 'mdx/types'

   export function useMDXComponents(components: MDXComponents): MDXComponents {
     return {
       ...components,
       // Custom component overrides
     }
   }
   ```

### Markdown Styling for Slides

1. **Consistent Slide Dimensions:**
   - Use aspect ratio constraints (16:9 standard)
   - CSS: `aspect-ratio: 16 / 9`
   - Max width constraints for readability

2. **Typography Scale:**
   - Use Tailwind's typography plugin or custom scales
   - Headings should be significantly larger for visibility
   - Code blocks need sufficient contrast and size

3. **Content Constraints:**
   - Limit content per slide (readability in presentation mode)
   - Use Tailwind container utilities
   - Padding/margins for screen edges

4. **Dark Mode Considerations:**
   - Presentation apps often default to dark themes
   - Ensure sufficient contrast for code and text
   - Consider offering theme toggle

### Performance Optimization

1. **Static Generation:**
   - Pre-render all slides at build time using `generateStaticParams`
   - No runtime markdown processing needed
   - Fast navigation between slides

2. **Code Splitting:**
   - Split navigation components from slide content
   - Lazy load interactive demo components
   - Minimize client-side JavaScript

3. **Image Optimization:**
   - Use Next.js Image component for any slide images
   - Optimize for presentation dimensions
   - Consider preloading adjacent slides

## Technical Requirements

### Dependencies

**Core Framework:**
```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "typescript": "^5.3.0"
  }
}
```

**MDX and Markdown Processing:**
```json
{
  "dependencies": {
    "@next/mdx": "^15.0.0",
    "@mdx-js/loader": "^3.0.0",
    "@mdx-js/react": "^3.0.0",
    "rehype-pretty-code": "^0.13.0",
    "shiki": "^1.0.0"
  },
  "devDependencies": {
    "@types/mdx": "^2.0.10"
  }
}
```

**UI and Interactions:**
```json
{
  "dependencies": {
    "react-hotkeys-hook": "^4.5.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0"
  }
}
```

**Optional but Recommended:**
```json
{
  "dependencies": {
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.2.0"
  }
}
```

### Configuration Files

**tsconfig.json:**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**tailwind.config.ts:**
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      aspectRatio: {
        'slide': '16 / 9',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            // Custom typography for slides
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
export default config
```

**postcss.config.js:**
```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### File Structure Implementation

```
/workspaces/2025-raikes-re-learning-to-learn/
├── app/
│   ├── layout.tsx                    # Root layout with font, metadata
│   ├── page.tsx                      # Home page (landing/slide index)
│   ├── globals.css                   # Global styles, Tailwind imports
│   └── slides/
│       └── [slug]/
│           └── page.tsx              # Dynamic slide viewer page
├── components/
│   ├── SlideViewer.tsx               # Main slide display component
│   ├── SlideNavigation.tsx           # Navigation UI (arrows, progress)
│   ├── PresentationMode.tsx          # Fullscreen toggle and controls
│   └── ui/                           # Reusable UI components
├── hooks/
│   ├── useKeyboardNav.ts             # Keyboard shortcut handling
│   ├── useFullscreen.ts              # Fullscreen API wrapper
│   └── useSlidePosition.ts           # Current slide state management
├── lib/
│   ├── slides.ts                     # Load and parse slide metadata
│   ├── utils.ts                      # Utility functions (cn, etc.)
│   └── constants.ts                  # App constants (slide list, etc.)
├── types/
│   └── slides.ts                     # TypeScript interfaces for slides
├── slides/
│   ├── 01-intro.mdx                  # Slide content files
│   ├── 02-tools.mdx
│   ├── 03-patterns.mdx
│   ├── 04-demo.mdx
│   └── ...
├── public/
│   └── images/                       # Slide images and assets
├── .claude/
│   └── features/
│       └── nextjs-markdown-presentation-setup/
│           └── research.md           # This file
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Implementation Considerations

### 1. Next.js 15 Async Params

**Important Change:** In Next.js 15, the `params` prop is now a Promise and must be awaited.

```typescript
// app/slides/[slug]/page.tsx
export default async function SlidePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  // Load and render slide content
  return <SlideViewer slug={slug} />
}
```

This is critical for dynamic routing in the slide system.

### 2. Slide Metadata and Discovery

**Challenge:** Need to know what slides exist and their order.

**Solutions:**

**Option A: Manifest File** (Recommended for small number of slides)
```typescript
// lib/slides.ts
export const slides = [
  { slug: '01-intro', title: 'Re-Learning to Learn' },
  { slug: '02-tools', title: 'Understanding the Tools' },
  { slug: '03-patterns', title: 'Applied Learning Patterns' },
  // ...
] as const

export type SlideSlug = typeof slides[number]['slug']
```

**Option B: File System Discovery** (More dynamic)
```typescript
import fs from 'fs'
import path from 'path'

export function getAllSlides() {
  const slidesDirectory = path.join(process.cwd(), 'slides')
  const filenames = fs.readdirSync(slidesDirectory)

  return filenames
    .filter(name => name.endsWith('.mdx'))
    .sort()
    .map(filename => ({
      slug: filename.replace(/\.mdx$/, ''),
      filename,
    }))
}
```

**Recommendation:** Use Option A (manifest) for a curated presentation with specific order. It's simpler and provides better TypeScript support.

### 3. Loading MDX Content Dynamically

For the App Router with dynamic routes:

```typescript
// app/slides/[slug]/page.tsx
import { slides } from '@/lib/slides'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return slides.map((slide) => ({
    slug: slide.slug,
  }))
}

export default async function SlidePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  // Validate slug exists
  const slideData = slides.find(s => s.slug === slug)
  if (!slideData) {
    notFound()
  }

  // Dynamic import of MDX file
  const SlideContent = (await import(`@/slides/${slug}.mdx`)).default

  return (
    <SlideViewer>
      <SlideContent />
    </SlideViewer>
  )
}
```

### 4. Navigation Between Slides

Need to determine next/previous slides for navigation:

```typescript
// lib/slides.ts
export function getSlideNavigation(currentSlug: string) {
  const currentIndex = slides.findIndex(s => s.slug === currentSlug)

  return {
    current: slides[currentIndex],
    previous: currentIndex > 0 ? slides[currentIndex - 1] : null,
    next: currentIndex < slides.length - 1 ? slides[currentIndex + 1] : null,
    index: currentIndex,
    total: slides.length,
  }
}
```

### 5. Keyboard Navigation Implementation

Client component for keyboard handling:

```typescript
// components/SlideNavigation.tsx
'use client'

import { useRouter } from 'next/navigation'
import { useHotkeys } from 'react-hotkeys-hook'

interface SlideNavigationProps {
  previousSlug: string | null
  nextSlug: string | null
}

export function SlideNavigation({ previousSlug, nextSlug }: SlideNavigationProps) {
  const router = useRouter()

  useHotkeys('right, space', () => {
    if (nextSlug) router.push(`/slides/${nextSlug}`)
  })

  useHotkeys('left, shift+space', () => {
    if (previousSlug) router.push(`/slides/${previousSlug}`)
  })

  useHotkeys('home', () => {
    router.push('/slides/01-intro')
  })

  // Visual navigation buttons (optional)
  return (
    <nav className="fixed bottom-4 right-4 flex gap-2">
      {/* Button components */}
    </nav>
  )
}
```

### 6. Fullscreen Mode Implementation

```typescript
// hooks/useFullscreen.ts
'use client'

import { useEffect, useState } from 'react'

export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement !== null)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [])

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen()
    } else {
      await document.exitFullscreen()
    }
  }

  return { isFullscreen, toggleFullscreen }
}
```

Then use in component:

```typescript
// components/PresentationMode.tsx
'use client'

import { useFullscreen } from '@/hooks/useFullscreen'
import { useHotkeys } from 'react-hotkeys-hook'

export function PresentationMode() {
  const { isFullscreen, toggleFullscreen } = useFullscreen()

  useHotkeys('f11, f', (e) => {
    e.preventDefault()
    toggleFullscreen()
  })

  useHotkeys('escape', () => {
    if (isFullscreen) {
      document.exitFullscreen()
    }
  })

  return (
    <button onClick={toggleFullscreen}>
      {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Mode'}
    </button>
  )
}
```

### 7. Responsive Design for Slides

**Challenge:** Slides need to work on different screen sizes while maintaining aspect ratio.

**Solution:**
```typescript
// components/SlideViewer.tsx
export function SlideViewer({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-7xl aspect-slide bg-white rounded-lg shadow-2xl overflow-auto">
        <div className="prose prose-lg max-w-none p-16">
          {children}
        </div>
      </div>
    </div>
  )
}
```

### 8. Code Block Styling with rehype-pretty-code

Configure theme and options:

```typescript
// next.config.mjs
const rehypePrettyCodeOptions = {
  theme: {
    dark: 'github-dark',
    light: 'github-light',
  },
  keepBackground: false,
  onVisitLine(node) {
    // Prevent lines from collapsing in `display: grid` mode
    if (node.children.length === 0) {
      node.children = [{ type: 'text', value: ' ' }]
    }
  },
  onVisitHighlightedLine(node) {
    node.properties.className.push('highlighted')
  },
  onVisitHighlightedChars(node) {
    node.properties.className = ['highlighted-chars']
  },
}
```

Then style in CSS:

```css
/* globals.css */
pre {
  @apply rounded-lg p-4 overflow-x-auto;
}

pre code {
  @apply text-sm;
}

.highlighted {
  @apply bg-gray-700 border-l-4 border-blue-500;
}

.highlighted-chars {
  @apply bg-blue-500/20 rounded px-1;
}
```

### 9. TypeScript Types for Slides

```typescript
// types/slides.ts
export interface SlideMetadata {
  slug: string
  title: string
  description?: string
  order: number
}

export interface SlideNavigation {
  current: SlideMetadata
  previous: SlideMetadata | null
  next: SlideMetadata | null
  index: number
  total: number
}

export interface SlideProps {
  params: Promise<{ slug: string }>
}
```

### 10. Edge Cases and Error Handling

**Consider:**
- Invalid slide slugs (404 handling)
- Missing MDX files (build-time errors)
- Browser without Fullscreen API support (graceful degradation)
- Keyboard shortcut conflicts with browser shortcuts
- Mobile/tablet navigation (no keyboard)

**Solutions:**
- Use Next.js `notFound()` for invalid slugs
- Validate all slide files exist at build time
- Feature detection for Fullscreen API
- Provide touch/click navigation alternatives
- Test on multiple devices and browsers

## Potential Challenges

### 1. MDX Import Path Resolution

**Challenge:** Dynamic imports of MDX files can be tricky with TypeScript and bundlers.

**Mitigation:**
- Use explicit imports rather than dynamic string interpolation
- Consider a mapping object of slug to MDX component
- Test build process thoroughly

### 2. Server vs Client Component Boundaries

**Challenge:** Mixing server and client components requires careful planning.

**Strategy:**
- Slide content: Server Component (static rendering)
- Navigation controls: Client Component (interactive)
- Use composition pattern to keep boundaries clear

### 3. Slide Transitions and Animations

**Challenge:** Smooth transitions between slides with URL-based navigation.

**Options:**
- CSS transitions on content changes
- View Transitions API (cutting edge, limited support)
- Accept instant navigation (PowerPoint-style)

**Recommendation:** Start without transitions (simpler), add later if needed.

### 4. Performance with Large Code Blocks

**Challenge:** Syntax highlighting can be expensive for large code samples.

**Mitigation:**
- rehype-pretty-code handles this at build time (no runtime cost)
- Limit code block sizes in slides
- Use code highlighting features (line highlights) to focus attention

### 5. Print/PDF Export

**Potential Need:** May want to export slides as PDF for sharing.

**Consideration:** Browser print functionality should work, but may need print-specific CSS.

**Future Enhancement:** Consider adding print stylesheet or PDF generation.

## Accessibility Requirements

### Keyboard Navigation
- All navigation must work with keyboard only
- Tab order should be logical
- Focus indicators must be visible

### Screen Reader Support
- Semantic HTML for slide structure
- ARIA labels for navigation controls
- Slide progress announcements

### Color Contrast
- Meet WCAG AA standards (4.5:1 for normal text)
- Especially important for code blocks
- Test with color blindness simulators

### Focus Management
- When navigating to new slide, focus should move appropriately
- Escape key should exit fullscreen (standard behavior)
- No keyboard traps

## References

### Official Documentation
- [Next.js 15 Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [MDX Documentation](https://mdxjs.com/)
- [rehype-pretty-code](https://rehype-pretty.pages.dev/)
- [Shiki Documentation](https://shiki.style/)
- [Fullscreen API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API)
- [react-hotkeys-hook](https://github.com/JohannesKlauss/react-hotkeys-hook)

### Relevant Examples
- [next-mdx-deck](https://github.com/whoisryosuke/next-mdx-deck) - MDX-based presentation tool
- [Next.js MDX Example](https://github.com/vercel/next.js/tree/canary/examples/with-mdx)

### Articles and Guides
- [Markdown Syntax Highlighting with Next.js App Router](https://www.colinhemphill.com/blog/markdown-syntax-highlighting-with-the-nextjs-app-router)
- [Creating a Rehype Syntax Highlighting Plugin](https://www.timlrx.com/blog/creating-a-rehype-syntax-highlighting-plugin)
- [Next.js 15 Best Practices (2025)](https://www.augustinfotech.com/blogs/nextjs-best-practices-in-2025/)

### VS Code Themes (for Shiki)
- [Shiki Theme Gallery](https://shiki.style/themes)
- Popular choices: GitHub Dark, Nord, Dracula, One Dark Pro

## Handoff Notes for Planning Agent

### Key Decisions Made

1. **MDX over react-markdown** for flexibility and React component integration
2. **rehype-pretty-code** for syntax highlighting (Shiki-based, build-time)
3. **URL-based navigation** using Next.js dynamic routes
4. **react-hotkeys-hook** for keyboard shortcuts
5. **Native Fullscreen API** (no additional library)
6. **Manual slide manifest** (not file system discovery) for simplicity

### Areas Needing Special Attention

1. **TypeScript Configuration:**
   - Ensure MDX type definitions are properly configured
   - Handle Next.js 15 async params correctly
   - Type safety for slide metadata

2. **Client/Server Component Split:**
   - Clear boundaries between static content (server) and interactive UI (client)
   - Proper use of 'use client' directive

3. **Build-time Validation:**
   - Verify all slide files exist
   - Validate slide manifest matches actual files
   - Catch errors before deployment

4. **Mobile/Touch Support:**
   - Not all users will have keyboards
   - Need touch-friendly navigation UI
   - Test responsive design thoroughly

### Suggested Phase Breakdown

**Phase 1: Foundation**
- Next.js project initialization with TypeScript and Tailwind
- Basic MDX configuration
- Simple slide viewer component
- Home page with slide index

**Phase 2: Core Slide System**
- Dynamic routing for slides ([slug])
- Slide manifest and navigation logic
- Basic navigation UI (buttons)
- Slide styling with Tailwind

**Phase 3: Syntax Highlighting**
- Configure rehype-pretty-code
- Style code blocks for presentation
- Test with various code samples
- Fine-tune themes and colors

**Phase 4: Interactive Features**
- Keyboard navigation implementation
- Fullscreen mode
- Slide progress indicator
- Navigation controls polish

**Phase 5: Content and Polish**
- Create actual presentation slides
- Responsive design refinement
- Accessibility testing and fixes
- Performance optimization

**Phase 6: Demo Features**
- Interactive code examples (if needed)
- Live coding setup components
- Special demo slide layouts

### Dependencies on Other Features

- **Slide Content:** This feature provides the platform; actual slide content is separate
- **Demo Components:** Interactive demo components (Part 4 of presentation) will be built on top of this foundation
- **Deployment:** Standard Next.js deployment considerations apply

### Critical Path Items

1. MDX configuration must work correctly (blocks everything else)
2. Dynamic routing pattern must be established early
3. Slide styling needs to be defined before content creation
4. Keyboard navigation is essential for presentation use case

### Success Criteria

- All slides render correctly with proper styling
- Syntax highlighting works for code blocks
- Keyboard navigation functions smoothly
- Fullscreen mode works in major browsers
- Responsive design works on laptop and projector screens
- Build process completes without errors
- No runtime errors in console

### Open Questions for User

1. **Visual Design:** Do you have specific color scheme or branding preferences?
2. **VS Code Theme:** Which syntax highlighting theme do you prefer? (GitHub Dark, Nord, Dracula, etc.)
3. **Slide Transitions:** Do you want animated transitions between slides, or instant navigation?
4. **Mobile Priority:** How important is mobile/tablet support vs desktop/projector focus?
5. **Speaker Notes:** Do you need speaker notes feature (hidden notes visible to presenter)?

---

**Research completed:** 2025-11-17
**Status:** Ready for planning phase
**Next step:** Planning agent should create implementation plan based on this research
