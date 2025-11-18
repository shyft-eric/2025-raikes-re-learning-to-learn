---
title: Movie Cards - Building Reusable Components
difficulty: beginner
concepts: [component props, TypeScript interfaces, responsive design, CSS Grid, Tailwind]
estimated_time: 20-25 minutes
---

# Example 2: Movie Cards - Interactive Learning Guide

## Before You Start

**Required Setup:**
- Dev server running: `npm run dev`
- Browser open at: `http://localhost:3000/sandbox/example-2`
- Code editor with these files open:
  - `app/sandbox/example-2/page.tsx`
  - `components/sandbox/MovieCard.tsx`

**You'll Learn:**
- How to create reusable components with props
- TypeScript interfaces for type-safe props
- Responsive grid layouts with Tailwind
- Conditional rendering for fallback content
- Component composition patterns

## What You're Starting With

Look at your browser! You should see 8 AI-themed movie cards in a single column. Each card shows:
- Movie poster
- Title
- Release year
- Rating (yellow star)

The cards work perfectly, but we're going to make them even better with 3 improvements that you'll see change immediately!

## Interactive Learning Tasks

### Task 1: Make the Grid Responsive ⭐

**What you'll see change:** The cards will automatically arrange themselves based on your screen size!

**Step-by-step:**

1. **First, see the current behavior:**
   - Look at your browser - all cards are in a single column
   - Try resizing your browser window (make it wider or narrower)
   - Notice: The layout doesn't change at all

2. **Open `app/sandbox/example-2/page.tsx`**
   - Find line 45 (look for the grid div)
   - You'll see: `<div className="grid grid-cols-1 gap-6">`

3. **Replace that line with responsive grid classes:**

```typescript
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
```

4. **Save and watch your browser transform!**

**What you should see:**
- **On your full screen:** 4 cards across (if your screen is wide enough)
- **Resize your browser narrower:** Cards drop to 3, then 2, then 1 column
- **The magic breakpoints:**
  - `grid-cols-1` - Mobile (1 card across)
  - `sm:grid-cols-2` - Small tablets (~640px+): 2 cards
  - `md:grid-cols-3` - Tablets (~768px+): 3 cards
  - `lg:grid-cols-4` - Desktops (~1024px+): 4 cards

**Try this experiment:**
1. Open browser dev tools (F12)
2. Click the device toolbar icon (or press Ctrl+Shift+M)
3. Switch between "iPhone 12" and "iPad Pro"
4. Watch the cards rearrange automatically!

**Customize it:**
Try changing the breakpoint values:
- Want 5 columns on huge screens? Add `xl:grid-cols-5`
- Want 2 cards on mobile? Change `grid-cols-1` to `grid-cols-2`
- Try `gap-8` instead of `gap-6` for more spacing

**Why this matters:**
- Your site looks great on any device (phone, tablet, desktop)
- No media queries needed - Tailwind does it for you
- Users get the best experience on their screen size

---

### Task 2: Enhance the MovieCard Props Interface ⭐

**What you'll see change:** We'll make the MovieCard component more flexible for future use!

**Step-by-step:**

1. **Open `components/sandbox/MovieCard.tsx`**
   - Go to line 18 (the `MovieCardProps` interface)
   - You'll see it only accepts `movie: Movie`
   - The TODO suggests adding optional props

2. **Replace the interface (lines 28-30) with this enhanced version:**

```typescript
interface MovieCardProps {
  movie: Movie;
  showOverview?: boolean;  // Optional: show movie description
  size?: 'small' | 'medium' | 'large';  // Optional: card size
  onClick?: () => void;  // Optional: handle clicks
  className?: string;  // Optional: custom styling
}
```

3. **Update the component function signature (line 32):**

```typescript
export function MovieCard({
  movie,
  showOverview = false,
  size = 'medium',
  onClick,
  className = ''
}: MovieCardProps) {
```

4. **Save the file.**

**What just happened?**
Right now, nothing visible changes - but we've made the component future-proof! The `?` makes props optional, and we set default values with `=`.

**Let's see it in action! Go back to `app/sandbox/example-2/page.tsx`:**

5. **Add the overview to one movie (around line 46):**

Replace:
```typescript
{DEMO_MOVIES.map((movie) => (
  <MovieCard key={movie.id} movie={movie} />
))}
```

With:
```typescript
{DEMO_MOVIES.map((movie, index) => (
  <MovieCard
    key={movie.id}
    movie={movie}
    showOverview={index === 0}  // Show overview only for first movie
  />
))}
```

6. **Now update MovieCard to actually use `showOverview` (in MovieCard.tsx, after line 97):**

```typescript
{/* Movie Overview - only shown if showOverview is true */}
{showOverview && movie.overview && (
  <p className="text-slate-400 text-sm mt-2 line-clamp-3">
    {movie.overview}
  </p>
)}
```

7. **Save and look at your browser!**

**What you should see:**
- The first movie card now shows its description
- The other 7 cards don't show descriptions
- This demonstrates how props make components flexible!

**Experiment more:**
- Show overview for all movies: `showOverview={true}`
- Add a click handler: `onClick={() => alert(movie.title)}`
- Try clicking a card - see the alert!

---

### Task 3: Create a Better Fallback Image ⭐⭐

**What you'll see change:** Movies without posters will get a beautiful placeholder instead of a boring "No Image" text!

**Step-by-step:**

1. **First, let's see which movie needs a fallback:**
   - Look at your 8 movie cards
   - Most should have posters
   - If they all have images, we'll test it anyway!

2. **Open `components/sandbox/MovieCard.tsx`**
   - Find the fallback div (around line 53-70)
   - It already has a basic film icon, but we can make it better!

3. **Replace the fallback div (lines 53-70) with this enhanced version:**

```typescript
<div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/30 via-slate-900 to-blue-900/30">
  <div className="text-center p-4">
    {/* Large first letter of title */}
    <div className="w-24 h-24 mx-auto mb-3 rounded-full bg-slate-800/80 flex items-center justify-center border-2 border-slate-700">
      <span className="text-5xl font-bold text-slate-500">
        {movie.title.charAt(0)}
      </span>
    </div>

    {/* Film reel icon */}
    <svg
      className="w-12 h-12 text-slate-600 mx-auto mb-2"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
      />
    </svg>

    <p className="text-slate-500 text-xs">No Poster Available</p>
  </div>
</div>
```

4. **Save and see the magic!**

**To test if you can't see it naturally:**

Go to `lib/hardcoded-movies.ts` and temporarily change one movie's `poster_path` to `null`:

```typescript
{
  id: 27205,
  title: "Inception",
  poster_path: null,  // Changed from the real path
  // ... rest of movie
}
```

**What you should see:**
- A beautiful gradient background (purple to blue)
- A large circle with the first letter of the movie title
- A film reel icon
- "No Poster Available" text
- Way better than just "No Image"!

**Customize the design:**

Try these variations:

**Change the colors:**
```typescript
// Green theme
from-green-900/30 via-slate-900 to-emerald-900/30

// Red theme
from-red-900/30 via-slate-900 to-pink-900/30

// Gold theme
from-yellow-900/30 via-slate-900 to-amber-900/30
```

**Make the first letter bigger:**
```typescript
<span className="text-6xl font-bold text-slate-400">
```

**Add a fun emoji instead:**
```typescript
<span className="text-5xl">🎬</span>
```

**Remember to change the poster_path back to its original value when you're done testing!**

---

## Going Further: Component Composition

Want to see the power of reusable components? Let's create a "Featured Movie" section!

**Add this to `app/sandbox/example-2/page.tsx` (before the main grid, around line 35):**

```typescript
{/* Featured Movie Section */}
<div className="mb-12">
  <h2 className="text-2xl font-bold text-white mb-4">Featured This Week</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <MovieCard
      movie={DEMO_MOVIES[0]}
      showOverview={true}
      onClick={() => alert(`You clicked: ${DEMO_MOVIES[0].title}`)}
    />
    <MovieCard
      movie={DEMO_MOVIES[1]}
      showOverview={true}
      onClick={() => alert(`You clicked: ${DEMO_MOVIES[1].title}`)}
    />
  </div>
</div>
```

**Save and see:**
- Two featured movies at the top with descriptions
- Clickable cards that show alerts
- Same component, different usage!
- This is the power of component reusability!

## Reflection Questions

Think about what you learned:

1. **Why do we use responsive grid classes instead of fixed columns?**
   - Try viewing the page on your phone - see the difference!

2. **What's the benefit of making props optional with `?`?**
   - Hint: Imagine using MovieCard in 10 different places

3. **Why do we use `movie.title.charAt(0)` for the fallback?**
   - What makes each movie's fallback unique?

4. **What would happen if we forgot the `key` prop in the .map()?**
   - Try removing it and check the browser console

## Troubleshooting

**If the grid isn't responsive:**
- Make sure you copied all the breakpoint classes (`sm:` `md:` `lg:`)
- Try hard refreshing: Ctrl+Shift+R or Cmd+Shift+R
- Check that there are no typos in the class names

**If TypeScript complains about new props:**
- Make sure you added the props to the interface
- Check that you have the `?` for optional props
- Restart your dev server if errors persist

**If the fallback isn't showing:**
- Check that you set `poster_path: null` for testing
- Make sure you saved both files
- Look in browser console for any errors

## Key Takeaways

🎉 **Congratulations!** You've learned:

- ✅ **Responsive Design** - Layouts that adapt to any screen size
- ✅ **Component Props** - Making components flexible and reusable
- ✅ **TypeScript Interfaces** - Type-safe props prevent bugs
- ✅ **Conditional Rendering** - Show/hide content based on props or state
- ✅ **Tailwind Utilities** - Build beautiful UIs without custom CSS
- ✅ **Component Composition** - Use the same component in different contexts

## Next Steps

Ready for more challenges?

- **Example 1: API Search** - Learn async patterns and API calls
- **Example 4: State Management** - Handle complex filters and data
- **Example 5: Error Handling** - Production-ready error patterns

**Challenge Yourself:**
- Add a "favorite" button to each card
- Create different card sizes (small, medium, large)
- Add animation on hover (try `hover:scale-105 transition-transform`)
- Build a modal that shows full movie details on click

---

**Pro Tip:** Great components are like LEGO blocks - simple, reusable, and you can build anything with them! 🧱
