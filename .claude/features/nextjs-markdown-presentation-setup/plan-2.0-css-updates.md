# Plan 2.0 - CSS Typography and Readability Updates

## Problem Analysis

Based on the screenshot at `.claude/temp/ui.png`, the current presentation has critical readability issues:

### Issues Identified

1. **White-on-white text**: All content text appears very light (nearly white) on the white slide background, making it illegible
2. **No typography hierarchy**: H1, H2, H3 headings are the same size as body text
3. **Missing typography styles**: The `prose` classes from `@tailwindcss/typography` don't work (plugin removed in Tailwind v4)
4. **Button visibility**: The fullscreen toggle button in the top-right is white-on-white and hard to see
5. **No visual emphasis**: Lists, headings, and paragraphs lack proper spacing and styling

### Root Cause

The `SlideViewer.tsx` component uses `prose prose-lg` classes (line 18):
```tsx
<div className="prose prose-lg max-w-none p-16 h-full overflow-auto">
```

These classes were from `@tailwindcss/typography` plugin, which was removed because it's incompatible with Tailwind CSS v4. Without these styles, the markdown content has:
- No color (defaults to inherit, which is white)
- No font sizing for headings
- No spacing between elements
- No list styling

## Solution Strategy

Implement custom typography styles that replicate professional presentation formatting without relying on the Typography plugin.

### Design Goals

1. **High Contrast**: Dark text (#1a1a1a or similar) on white background for maximum readability
2. **Clear Hierarchy**: Distinct heading sizes (H1: 3rem, H2: 2.25rem, H3: 1.875rem, etc.)
3. **Professional Spacing**: Generous margins between elements for presentation clarity
4. **List Styling**: Proper bullet points and numbering with indentation
5. **Emphasis Support**: Bold, italic, and inline code styling
6. **Horizontal Rules**: Visual separation with styled `<hr>` elements

## Implementation Plan

### Phase 1: Custom Typography Styles in globals.css

**File to modify**: `app/globals.css`

Add a `.slide-content` class with comprehensive markdown element styling:

```css
/* Slide Content Typography */
.slide-content {
  color: #1a1a1a; /* Dark text for readability */
  line-height: 1.6;
}

/* Headings - Clear hierarchy */
.slide-content h1 {
  font-size: 3rem; /* 48px */
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  margin-top: 0;
  color: #0a0a0a;
}

.slide-content h2 {
  font-size: 2.25rem; /* 36px */
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 1.25rem;
  margin-top: 2rem;
  color: #171717;
}

.slide-content h3 {
  font-size: 1.875rem; /* 30px */
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: 1rem;
  margin-top: 1.75rem;
  color: #262626;
}

/* Paragraphs */
.slide-content p {
  font-size: 1.25rem; /* 20px */
  margin-bottom: 1.25rem;
  color: #404040;
}

/* Lists */
.slide-content ul,
.slide-content ol {
  font-size: 1.25rem; /* 20px */
  margin-bottom: 1.5rem;
  padding-left: 2rem;
  color: #404040;
}

.slide-content li {
  margin-bottom: 0.75rem;
  line-height: 1.6;
}

.slide-content ul {
  list-style-type: disc;
}

.slide-content ol {
  list-style-type: decimal;
}

.slide-content ul ul,
.slide-content ol ul {
  list-style-type: circle;
  margin-top: 0.5rem;
}

/* Emphasis */
.slide-content strong {
  font-weight: 700;
  color: #0a0a0a;
}

.slide-content em {
  font-style: italic;
}

/* Inline code */
.slide-content code:not(pre code) {
  background-color: #f3f4f6;
  color: #dc2626;
  padding: 0.2rem 0.4rem;
  border-radius: 0.25rem;
  font-size: 0.875em;
  font-family: 'Courier New', monospace;
}

/* Horizontal rules */
.slide-content hr {
  border: 0;
  border-top: 2px solid #e5e7eb;
  margin: 2rem 0;
}

/* Links */
.slide-content a {
  color: #2563eb;
  text-decoration: underline;
  transition: color 0.2s;
}

.slide-content a:hover {
  color: #1d4ed8;
}

/* Blockquotes */
.slide-content blockquote {
  border-left: 4px solid #3b82f6;
  padding-left: 1.5rem;
  margin: 1.5rem 0;
  font-style: italic;
  color: #525252;
}
```

### Phase 2: Update SlideViewer Component

**File to modify**: `components/SlideViewer.tsx`

Replace `prose prose-lg` classes with `slide-content`:

```tsx
// Current (line 18):
<div className="prose prose-lg max-w-none p-16 h-full overflow-auto">

// Updated:
<div className="slide-content max-w-none p-16 h-full overflow-auto">
```

### Phase 3: Fix Fullscreen Button Visibility

**File to modify**: `components/PresentationMode.tsx`

Update button styling for better contrast:

```tsx
// Change button background from white to dark with visible text
className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors"
```

### Phase 4: Improve Navigation Button Contrast

**File to modify**: `components/SlideNavigation.tsx`

Ensure navigation buttons have proper contrast and visibility:

```tsx
// Previous button - use darker text or colored background
// Next button - already blue, should be fine
// Progress indicator - ensure dark text on light background
```

## Testing Checklist

After implementation, verify:

- [ ] H1 headings are large (48px) and bold
- [ ] H2 headings are medium-large (36px) and distinct from H1
- [ ] H3 headings are smaller than H2 but larger than body text (30px)
- [ ] Body text is readable dark gray (#404040) at 20px
- [ ] Lists have proper bullet points/numbers and indentation
- [ ] List items have good spacing (0.75rem margin-bottom)
- [ ] Inline code has gray background and red text
- [ ] Bold text is noticeably darker and heavier
- [ ] Links are blue and underlined
- [ ] Horizontal rules (`---` in markdown) are visible
- [ ] Fullscreen button in top-right is clearly visible
- [ ] Navigation buttons at bottom are readable
- [ ] All text has sufficient contrast ratio (4.5:1 minimum for WCAG AA)

## Typography Hierarchy Reference

```
H1:    48px (3rem)    - weight: 700 - color: #0a0a0a
H2:    36px (2.25rem) - weight: 600 - color: #171717
H3:    30px (1.875rem)- weight: 600 - color: #262626
Body:  20px (1.25rem) - weight: 400 - color: #404040
Code:  Variable       - weight: 400 - color: #dc2626 (inline)
```

## Expected Visual Result

After these changes:
- Slide content will be clearly readable with dark text on white background
- Heading hierarchy will be immediately apparent
- Lists will have proper bullets and spacing
- The presentation will look professional and polished
- Fullscreen button will be visible against all backgrounds
- Overall aesthetic will match PowerPoint-quality presentations

## Files to Modify

1. `app/globals.css` - Add `.slide-content` typography styles
2. `components/SlideViewer.tsx` - Replace `prose` classes with `slide-content`
3. `components/PresentationMode.tsx` - Fix button contrast
4. `components/SlideNavigation.tsx` - Ensure navigation buttons are visible

## Implementation Time Estimate

- Phase 1: 15 minutes (CSS typography)
- Phase 2: 2 minutes (SlideViewer update)
- Phase 3: 3 minutes (Button fixes)
- Phase 4: 5 minutes (Navigation styling)
- Testing: 10 minutes

**Total**: ~35 minutes

## Success Criteria

✅ All text on slides is clearly readable (dark on white)
✅ Headings have distinct sizes creating clear visual hierarchy
✅ Lists are properly formatted with bullets/numbers
✅ Fullscreen button is visible in top-right corner
✅ Navigation controls are readable
✅ Overall presentation looks professional and polished
✅ No white-on-white text issues
