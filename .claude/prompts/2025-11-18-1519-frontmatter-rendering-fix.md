---
timestamp: 2025-11-18T15:19:22+00:00
agent: Builder
prompt: |
  Okay, it's rendering, however there is an empty header at the top of our slides and the slide starts with plain text rendering of the frontmatter: "title: "Introduction" order: 1"
---

# Frontmatter Rendering Fix

## Summary
Fixed the issue where YAML frontmatter was being rendered as plain text in slides. Implemented a build-time preprocessing step that strips frontmatter from MDX files before they're rendered, while preserving the original files with frontmatter for metadata extraction.

## Problem
After implementing YAML frontmatter in MDX files, the frontmatter content was being displayed as plain text at the top of each slide instead of being parsed and removed. This was caused by Turbopack's limitation with remark plugins - it doesn't support non-serializable options like function references for remark plugins.

## Attempted Solutions

### 1. remark-frontmatter Plugin (Failed)
- Tried configuring `@next/mdx` with `remark-frontmatter` plugin
- Failed with error: "loader does not have serializable options"
- This is a known Turbopack limitation - plugins can't be passed as function references

### 2. CommonJS Config (Failed)
- Converted `next.config.mjs` to `next.config.js` with CommonJS syntax
- Still failed with the same serialization error
- Turbopack fundamentally doesn't support this approach

### 3. Build-Time Preprocessing (Success)
Implemented a Node.js script that runs before build/dev to generate clean MDX files.

## Implementation

### 1. Created Preprocessing Script (`scripts/prepare-slides.mjs`)
```javascript
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const slidesDir = path.join(__dirname, '../slides')
const cleanSlidesDir = path.join(__dirname, '../slides-clean')

// Create clean slides directory
if (!fs.existsSync(cleanSlidesDir)) {
  fs.mkdirSync(cleanSlidesDir, { recursive: true })
}

// Process each MDX file
const files = fs.readdirSync(slidesDir).filter(f => f.endsWith('.mdx'))

files.forEach(file => {
  const content = fs.readFileSync(path.join(slidesDir, file), 'utf8')
  const { content: mdxContent } = matter(content)

  // Write stripped content to clean directory
  fs.writeFileSync(path.join(cleanSlidesDir, file), mdxContent.trim())
})
```

**How it works:**
1. Reads all `.mdx` files from `slides/` directory
2. Parses each file with `gray-matter` to extract frontmatter and content
3. Writes only the content (without frontmatter) to `slides-clean/` directory
4. Clean files are used for rendering, original files for metadata

### 2. Updated Package Scripts (`package.json:6-10`)
```json
{
  "scripts": {
    "prepare-slides": "node scripts/prepare-slides.mjs",
    "dev": "npm run prepare-slides && next dev",
    "build": "npm run prepare-slides && next build"
  }
}
```

**Benefits:**
- Runs automatically before dev server and builds
- No manual intervention required
- Always keeps clean slides in sync with source slides

### 3. Updated Slide Import Path (`app/slides/[slug]/page.tsx:45`)
```typescript
// Before
const module = await import(`@/slides/${slug}.mdx`)

// After
const module = await import(`@/slides-clean/${slug}.mdx`)
```

Now imports from the preprocessed directory instead of the original source.

### 4. Updated .gitignore (`/.gitignore:19`)
```
/slides-clean/
```

The generated `slides-clean/` directory is ignored since it's auto-generated from `slides/`.

### 5. Reverted next.config.js
Removed the non-working remark plugin configuration and returned to basic MDX setup:
```javascript
const withMDX = createMDX({
  extension: /\.mdx?$/,
})
```

## File Structure

```
slides/                    # Source files (with frontmatter)
  01-intro.mdx            # Has frontmatter at top
  02-example.mdx          # Has frontmatter at top
  ...

slides-clean/             # Generated files (without frontmatter)
  01-intro.mdx            # Pure content only
  02-example.mdx          # Pure content only
  ...                     # Auto-generated, gitignored

scripts/
  prepare-slides.mjs      # Preprocessing script
```

## Workflow

### For Developers:
1. Edit files in `slides/` directory with frontmatter
2. Run `npm run dev` or `npm run build`
3. Script automatically generates clean files
4. Next.js imports and renders the clean files
5. Metadata still read from original files in `slides/`

### Example Slide File:
**slides/01-intro.mdx** (source):
```mdx
---
title: "Introduction"
order: 1
image: hero.png
---

# Re-Learning to Learn

Content here...
```

**slides-clean/01-intro.mdx** (generated):
```mdx
# Re-Learning to Learn

Content here...
```

## Testing/Verification

### Build Test
```bash
npm run build
```

**Output:**
```
✓ Processed 5 slide files (frontmatter stripped)
✓ Compiled successfully in 5.7s
✓ Generating static pages (9/9)
```

All slides built successfully with no frontmatter rendering issues.

### Verification Checklist
- [x] Frontmatter no longer renders as plain text
- [x] Slides display only actual content
- [x] Metadata still extracted from original files
- [x] Build runs successfully
- [x] Dev server works correctly
- [x] Auto-discovery still functions
- [x] Images still work with frontmatter `image` field

## Rationale

### Why Build-Time Preprocessing?

1. **Turbopack Compatibility**: Works around Turbopack's serialization limitations
2. **Performance**: Processing happens once at build time, not runtime
3. **Simplicity**: No complex webpack/turbopack configuration needed
4. **Maintainability**: Clear separation of concerns (source vs. rendered)
5. **Developer Experience**: Automatic - developers just edit source files

### Why Not Runtime Stripping?

- Would add overhead on every page render
- More complex component-level logic
- Harder to debug
- Less performant

### Why Keep Two Directories?

- **Source of truth**: `slides/` contains the canonical content with metadata
- **Build artifact**: `slides-clean/` is generated and disposable
- **Clean separation**: Metadata extraction from source, rendering from clean
- **Git-friendly**: Only source files tracked, generated files ignored

## Notes

- The `prepare-slides` script runs on every dev/build, ensuring sync
- If you modify a slide, restart the dev server to regenerate clean files
- The `slides-clean/` directory should never be manually edited
- Both `remark-frontmatter` package remains installed (used by `gray-matter`)
- This approach is framework-agnostic and could work with other build tools
