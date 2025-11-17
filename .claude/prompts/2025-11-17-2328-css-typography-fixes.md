---
timestamp: "Mon Nov 17 11:28:38 PM UTC 2025"
prompt_type: "bug_fix_planning"
issue: "white_on_white_text_no_typography_hierarchy"
parent_prompt: "2025-11-17-builder-execution.md"
status: "planned_ready_for_builder"
---

# CSS Typography and Readability Fixes

## User Request

> okay, this is a pretty successful start. My only major concern right now is we have some pretty hard to read white-on-white text going on in our slides and the button in the top right and our markdown styling doesn't seem to be doing anything on the slide, e.g. a "#" h1 tag is the same size as all other content, see this screenshot and come up with a @.claude/features/nextjs-markdown-presentation-setup/plan-2.0-css-updates.md plan file to update the styling so it's more readable.

**Screenshot provided**: `/workspaces/2025-raikes-re-learning-to-learn/.claude/temp/ui.png`

## Problem Analysis

### Issues Identified from Screenshot

1. **White-on-white text**: All slide content appears as very faint white/light gray text on white background - completely illegible
2. **No typography hierarchy**: H1 headings (`# Re-Learning to Learn`) are the same size as body text
3. **No visual distinction**: H2 (`## Programming in the Age of AI`), H3 (`### Today's Topics`), and paragraph text all appear identical
4. **Missing list styling**: Bullet points in the list are not visible or styled
5. **Invisible button**: The fullscreen toggle button in the top-right corner is white-on-white
6. **No markdown rendering**: The markdown is being converted to HTML, but CSS styles are not being applied

### Root Cause Analysis

**File**: `components/SlideViewer.tsx` (line 18)
```tsx
<div className="prose prose-lg max-w-none p-16 h-full overflow-auto">
  {children}
</div>
```

The component uses `prose prose-lg` classes from the `@tailwindcss/typography` plugin. However:

1. This plugin was **removed** during Phase 2 implementation due to incompatibility with Tailwind CSS v4
2. Without the plugin, these classes are **undefined** and do nothing
3. The content inherits default browser styles with no color or sizing
4. Default text color appears to be white or very light (browser default for the color scheme)

**Evidence**:
- `app/globals.css` has no custom typography styles for markdown elements
- The only prose-related styles are for code blocks (lines 32-58)
- No heading (`h1`, `h2`, `h3`), paragraph (`p`), or list (`ul`, `ol`, `li`) styles defined

## Solution Overview

Create a custom `.slide-content` CSS class that provides:
- Dark text color for readability on white background
- Clear typographic hierarchy (H1: 48px → H2: 36px → H3: 30px → Body: 20px)
- Proper list styling with bullets and spacing
- Emphasis styling (bold, italic, inline code)
- Professional presentation-quality formatting

## Work Completed

### Planning Document Created

**File**: `.claude/features/nextjs-markdown-presentation-setup/plan-2.0-css-updates.md`

This comprehensive plan includes:

#### Phase 1: Custom Typography Styles
Add `.slide-content` class to `app/globals.css` with:
- **Headings**: H1 (48px/700 weight), H2 (36px/600), H3 (30px/600)
- **Body text**: 20px, #404040 color, 1.6 line height
- **Lists**: Proper bullets/numbers, 2rem padding-left, 0.75rem spacing
- **Inline code**: Gray background (#f3f4f6), red text (#dc2626)
- **Links**: Blue (#2563eb) with underline
- **Horizontal rules**: 2px solid border
- **Blockquotes**: Left border, italic styling

**Color Hierarchy**:
- H1: `#0a0a0a` (darkest)
- H2: `#171717`
- H3: `#262626`
- Body: `#404040` (medium gray)
- Code: `#dc2626` (red accent)

#### Phase 2: Update SlideViewer Component
**File**: `components/SlideViewer.tsx`

Change line 18 from:
```tsx
<div className="prose prose-lg max-w-none p-16 h-full overflow-auto">
```

To:
```tsx
<div className="slide-content max-w-none p-16 h-full overflow-auto">
```

#### Phase 3: Fix Fullscreen Button Visibility
**File**: `components/PresentationMode.tsx`

Update button styling for dark background with white text:
```tsx
className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700 transition-colors"
```

#### Phase 4: Ensure Navigation Button Contrast
**File**: `components/SlideNavigation.tsx`

Verify and update navigation buttons for proper visibility.

## Typography Specification

```
Element      Size        Weight  Color      Line Height
-------------------------------------------------------
H1           48px (3rem)    700  #0a0a0a    1.2
H2           36px (2.25rem) 600  #171717    1.3
H3           30px (1.875rem)600  #262626    1.4
Body/P       20px (1.25rem) 400  #404040    1.6
Lists        20px (1.25rem) 400  #404040    1.6
Inline Code  0.875em        400  #dc2626    -
Links        inherit        400  #2563eb    -
```

## Testing Checklist

After Builder agent completes implementation:

- [ ] H1 headings are 48px, bold (700), dark (#0a0a0a)
- [ ] H2 headings are 36px, semi-bold (600), slightly lighter
- [ ] H3 headings are 30px, semi-bold (600)
- [ ] Body text is 20px, medium gray (#404040), clearly readable
- [ ] Unordered lists show disc bullets
- [ ] Ordered lists show decimal numbers
- [ ] List items have 0.75rem spacing between them
- [ ] Inline code has light gray background and red text
- [ ] Bold text is weight 700 and darkest color
- [ ] Horizontal rules (`---`) are visible as 2px gray lines
- [ ] Fullscreen button is visible (dark background, white text)
- [ ] Navigation buttons are clearly visible
- [ ] Overall contrast ratio meets WCAG AA standards (4.5:1 minimum)
- [ ] No white-on-white text anywhere on slides

## Files to Modify

1. **`app/globals.css`**
   - Add complete `.slide-content` class with all markdown element styles
   - ~80 lines of new CSS

2. **`components/SlideViewer.tsx`**
   - Line 18: Replace `prose prose-lg` with `slide-content`
   - 1 line change

3. **`components/PresentationMode.tsx`**
   - Update button className for dark background
   - ~1 line change

4. **`components/SlideNavigation.tsx`**
   - Review and ensure proper contrast
   - Potentially 0-3 lines of changes

## Expected Visual Outcome

**Before** (Current State):
- White/very light gray text on white background
- All text same size
- No visual hierarchy
- Invisible button
- Illegible content

**After** (Fixed State):
- Dark text (#404040, #0a0a0a) on white background
- Clear heading sizes: 48px → 36px → 30px → 20px
- Professional typography with proper spacing
- Visible dark button with white text
- Fully readable, presentation-quality slides
- Professional PowerPoint-like aesthetic

## Implementation Time Estimate

- Phase 1 (CSS): 15 minutes
- Phase 2 (SlideViewer): 2 minutes
- Phase 3 (Button): 3 minutes
- Phase 4 (Navigation): 5 minutes
- Testing: 10 minutes

**Total**: ~35 minutes

## Success Criteria

✅ All slide text is clearly readable with proper contrast
✅ Headings create obvious visual hierarchy
✅ Lists are properly formatted with visible bullets/numbers
✅ Fullscreen button is visible against all backgrounds
✅ Navigation controls are clearly readable
✅ Presentation looks professional and polished
✅ Zero accessibility issues related to contrast

## Next Steps

Ready for Builder agent to:
1. Read the detailed plan at `.claude/features/nextjs-markdown-presentation-setup/plan-2.0-css-updates.md`
2. Implement all 4 phases
3. Test against the checklist
4. Verify the screenshot issue is resolved
5. Report completion

## Related Documentation

- **Plan Document**: `.claude/features/nextjs-markdown-presentation-setup/plan-2.0-css-updates.md`
- **Original Implementation**: `.claude/prompts/2025-11-17-builder-execution.md`
- **Project Setup**: `.claude/prompts/2025-11-17-initial-project-scaffolding.md`
- **Screenshot Reference**: `.claude/temp/ui.png`
