# Re-Learning to Learn: Programming in the Age of AI

A Next.js markdown-based presentation application for delivering a 50-minute talk on using AI tools effectively for learning programming.

## Overview

This presentation explores how to leverage AI tools like Claude, ChatGPT, and GitHub Copilot as learning aids while building fundamental programming skills. The application itself demonstrates AI-assisted development practices.

### Presentation Structure (50 minutes)

1. **Part 1** – Framing the New Learning Landscape (5–7 min)
2. **Part 2** – Understanding the Tools (8–10 min)
3. **Part 3** – Applied Learning Patterns (10–12 min)
4. **Part 4** – Live Demo Segment (15–18 min)
5. **Part 5** – Reflection & Best Practices (5–7 min)
6. **Part 6** – Open Q&A + Spontaneous Demos (5–8 min)

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Styling framework
- **MDX** - Markdown slides with React component support
- **react-syntax-highlighter** - Code syntax highlighting
- **react-hotkeys-hook** - Keyboard navigation

## Getting Started

### Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page and start the presentation.

### Production Build

```bash
# Create an optimized production build
npm run build

# Run the production server
npm start
```

## Features

### Presentation Controls

- **Keyboard Navigation**:
  - `→` or `Space` - Next slide
  - `←` or `Shift+Space` - Previous slide
  - `Home` - First slide
  - `End` - Last slide
  - `F11` or `F` - Toggle fullscreen
  - `Esc` - Exit fullscreen

- **On-screen Controls**:
  - Previous/Next buttons
  - Slide counter (e.g., "2 / 10")
  - Fullscreen toggle button

### Slide System

Slides are MDX files in the `/slides` directory. They support:
- Full markdown syntax
- Syntax-highlighted code blocks
- React components (for interactive demos)

## Adding New Slides

1. Create a new `.mdx` file in the `slides/` directory:

```markdown
# Your Slide Title

Your slide content here with **markdown** formatting.

## Code Example

\`\`\`javascript
function example() {
  console.log('Hello from your slide!')
}
\`\`\`
```

2. Update the slide manifest in `lib/slides.ts`:

```typescript
export const slides = [
  { slug: '01-intro', title: 'Introduction', order: 1 },
  { slug: '02-your-new-slide', title: 'Your Slide Title', order: 2 },
  // ... more slides
] as const satisfies readonly SlideMetadata[]
```

3. The slide will be automatically included in the build and navigation.

## Project Structure

```
/
├── app/                      # Next.js app router
│   ├── slides/[slug]/        # Dynamic slide viewer
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Landing page
│   └── globals.css           # Global styles
├── components/               # React components
│   ├── SlideViewer.tsx       # Main slide display
│   ├── SlideNavigation.tsx   # Navigation controls
│   ├── PresentationMode.tsx  # Fullscreen toggle
│   └── CodeBlock.tsx         # Syntax highlighting
├── hooks/                    # Custom React hooks
│   ├── useKeyboardNav.ts     # Keyboard shortcuts
│   └── useFullscreen.ts      # Fullscreen API
├── lib/                      # Utility functions
│   ├── slides.ts             # Slide manifest & helpers
│   └── utils.ts              # General utilities
├── slides/                   # MDX slide content
│   ├── 01-intro.mdx
│   ├── 02-example.mdx
│   └── 03-demo.mdx
├── types/                    # TypeScript definitions
│   └── slides.ts
└── mdx-components.tsx        # MDX component overrides
```

## Development Notes

### Server vs Client Components

- Slide content is rendered as Server Components (zero client JS for content)
- Navigation and interactive features use Client Components
- Clear boundaries maintained with `'use client'` directive

### URL-based Navigation

Each slide has a unique URL (`/slides/[slug]`) for:
- Deep linking to specific slides
- Browser history integration
- Shareable slide references

### Pre-rendering

All slides are pre-rendered at build time using `generateStaticParams` for:
- Fast page loads
- No runtime markdown processing
- Optimal performance

## Accessibility

- Keyboard-only navigation fully supported
- ARIA labels on interactive controls
- Semantic HTML structure
- High contrast code blocks
- Focus indicators visible

## Resources
 
- YT Video [Advanced Context Engineering for Agents](https://www.youtube.com/watch?v=IS_y40zY-hc)
- YT Video [Stop Wasting Tokens: The Art of Context Engineering](https://www.youtube.com/watch?v=zMM5zqesL1g&t=478s)
- Article [The defense against slop and brainrot](https://pauljun.substack.com/p/anti-slop-and-anti-brainrot)
## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [MDX Documentation](https://mdxjs.com/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Project Instructions](./CLAUDE.md)

## License

This project was built as an educational demonstration of AI-assisted development.
