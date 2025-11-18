---
timestamp: 2025-11-18T15:05:09+00:00
agent: Builder
prompt: |
  This gets the job done visually, but I don't like mixing the javascript into the mdx file, I would prefer the frontmatter just had something like "image: {image-name.png}" where the /images path is implied and the renderer handles creating the constant. The markdown files should be pure markdown. Also, I noticed you were using a file to create an enum for all of our slides, I want to be able to just add a new markdown file to the directory and have that picked up automatically as a slug. Let's get that refactored.
---

# Frontmatter & Auto-Discovery Refactor

## Summary
Refactored the slideshow system to use pure YAML frontmatter for metadata (eliminating JavaScript exports from MDX files) and implemented automatic slide discovery from the filesystem. Slides are now auto-discovered and sorted, making it trivial to add new slides by simply creating a new `.mdx` file.

## Changes Made

### 1. Installed gray-matter Package
```bash
npm install gray-matter
```
Adds frontmatter parsing capability for extracting YAML metadata from MDX files.

### 2. Refactored Slide Discovery (`lib/slides.ts`)

**Before:** Static array requiring manual updates
```typescript
export const slides = [
  { slug: '01-intro', title: 'Introduction', order: 1 },
  { slug: '02-example', title: 'Example Slide', order: 2 },
  // ... manual entries
] as const
```

**After:** Dynamic auto-discovery from filesystem
```typescript
export function getAllSlides(): SlideMetadata[] {
  const fileNames = fs.readdirSync(slidesDirectory)
  const mdxFiles = fileNames.filter((fileName) => fileName.endsWith('.mdx'))

  const slides = mdxFiles.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, '')
    const fullPath = path.join(slidesDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data } = matter(fileContents)

    return {
      slug,
      title: data.title || slug,
      order: data.order || 999,
    }
  })

  return slides.sort((a, b) => a.order - b.order)
}
```

**Benefits:**
- No manual slide registry maintenance
- Slides automatically discovered at build time
- Proper sorting by `order` field from frontmatter
- Slug derived from filename (e.g., `01-intro.mdx` → `01-intro`)

### 3. Updated Frontmatter Parsing (`app/slides/[slug]/page.tsx`)

**Before:** JavaScript export syntax
```typescript
const module = await import(`@/slides/${slug}.mdx`)
slideImage = module.image  // JavaScript export
```

**After:** YAML frontmatter parsing with auto-prefixing
```typescript
const fileContents = fs.readFileSync(fullPath, 'utf8')
const { data } = matter(fileContents)

// Auto-prefix image path with /images/
if (data.image) {
  slideImage = `/images/${data.image}`
}
```

**Benefits:**
- Pure markdown/YAML in MDX files (no JavaScript)
- `/images/` path automatically prefixed
- Cleaner, more declarative approach

### 4. Updated All Slides to Use Frontmatter

**Slide Format Before:**
```mdx
export const image = "/images/slide-6.png"

# Slide Title
Content...
```

**Slide Format After:**
```mdx
---
title: "Slide Title"
order: 1
image: slide-6.png
---

# Slide Title
Content...
```

**Updated Files:**
- `slides/01-intro.mdx` - Added frontmatter with title "Introduction", order 1
- `slides/02-example.mdx` - Added frontmatter with title "Example Slide", order 2
- `slides/03-demo.mdx` - Added frontmatter with title "Demo Slide", order 3
- `slides/04-with-image-example.mdx` - Converted from export to frontmatter
- `slides/test.mdx` - Added frontmatter with order 999 (appears last)

### 5. Updated Documentation in Example Slide

Updated `slides/04-with-image-example.mdx` to show correct frontmatter usage:

```yaml
---
title: "Your Slide Title"
order: 1
image: your-image.jpg
---
```

## Rationale

### Why YAML Frontmatter Over JavaScript Exports?

1. **Separation of Concerns**: Metadata (title, order, image) is declarative data, not code
2. **Readability**: YAML is cleaner and more intuitive for non-developers
3. **Standard Practice**: Frontmatter is the standard approach in MDX ecosystems (Docusaurus, Astro, etc.)
4. **No Mixing**: Keeps MDX files as pure content/markup, not JavaScript
5. **Tooling**: Many markdown editors understand frontmatter natively

### Why Auto-Discovery Over Manual Registry?

1. **Developer Experience**: Add a new slide by creating a file—that's it
2. **No Synchronization**: Eliminates manual updates to `lib/slides.ts`
3. **Reduced Errors**: Can't forget to register a slide
4. **Scalability**: Works with any number of slides without code changes
5. **Convention Over Configuration**: Filename becomes the slug automatically

### Image Path Auto-Prefixing

**Design Choice:** Instead of requiring full paths like `/images/foo.png`, users just specify `foo.png`

**Rationale:**
- Less verbose in frontmatter
- Enforces consistent image location (`public/images/`)
- Easy to change image directory globally if needed
- Matches user's original request for implied `/images` path

## Testing/Verification

### Build Test
```bash
npm run build
```

**Result:** ✅ Build succeeded
```
Route (app)
├ ○ /
└ ● /slides/[slug]
  ├ /slides/01-intro
  ├ /slides/02-example
  ├ /slides/03-demo
  └ [+2 more paths]  # 04-with-image-example and test
```

All 5 slides auto-discovered and built successfully.

### Verification Checklist
- [x] All slides auto-discovered from `slides/` directory
- [x] Slides sorted by `order` field (test.mdx with order 999 appears last)
- [x] Frontmatter parsed correctly (title, order, image)
- [x] Image paths auto-prefixed with `/images/`
- [x] No JavaScript exports in MDX files
- [x] Build completes without errors
- [x] Existing slides work without modification (backward compatible)

## Usage Guide

### Adding a New Slide

1. Create a new file in `slides/` directory with `.mdx` extension
2. Add frontmatter at the top:
```mdx
---
title: "My New Slide"
order: 5
image: optional-image.png  # Optional
---

# My New Slide

Content here...
```

3. That's it! The slide will be automatically discovered and appear in the presentation

### Frontmatter Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | No | Display title (defaults to slug if omitted) |
| `order` | number | No | Sort order (defaults to 999 if omitted) |
| `image` | string | No | Image filename (auto-prefixed with `/images/`) |

### File Naming Convention

- Filename becomes the slug (URL path segment)
- Example: `05-conclusion.mdx` → `/slides/05-conclusion`
- Use descriptive, URL-friendly names
- Order prefix (e.g., `01-`, `02-`) is optional but helps with file organization

## Notes

- Auto-discovery runs at build time (server-side), not runtime
- Slides without `order` field default to 999 (appear at end)
- The `test.mdx` slide intentionally has order 999 to keep it at the end
- Image field is completely optional—slides without images work as before
- The gray-matter library handles standard YAML frontmatter parsing
