---
title: API Search - Building Your First Movie Search
difficulty: beginner
concepts: [async/await, API calls, TypeScript, loading states, error handling]
estimated_time: 25-30 minutes
---

# Example 1: API Search - Interactive Learning Guide

## Before You Start

**Required Setup:**
- Dev server running: `npm run dev`
- Browser open at: `http://localhost:3000/sandbox/example-1`
- Code editor with `app/sandbox/example-1/page.tsx` open
- Browser console open (press F12)

**You'll Learn:**
- How async/await makes API calls clean and readable
- TypeScript typing for API responses
- Loading states and user feedback
- Error handling patterns
- Input validation

## What You're Starting With

Right now, you have a working movie search! Try searching for "matrix" or "inception" in your browser. It works, but we're going to make it even better through 3 hands-on improvements.

The search currently:
- ✅ Calls the TMDB API through our secure server
- ✅ Shows loading spinners
- ✅ Displays results with posters and ratings
- ⚠️ Needs input validation (can you find the bug? Try searching for "a")
- ⚠️ Could use auto-search as you type
- ⚠️ Has a basic empty state that could be prettier

## Interactive Learning Tasks

### Task 1: Add Input Validation (See It Work!) ⭐

**What you'll see change:** The search button will become smarter about when it's enabled, and you'll prevent unnecessary API calls.

**Step-by-step:**

1. **First, let's find where to add validation:**
   - Open `app/sandbox/example-1/page.tsx`
   - Find line 36 (inside the `handleSearch` function)
   - You'll see a TODO comment about query validation

2. **Add this validation code right after line 35:**

```typescript
// Add query validation - check that query.length >= 2
if (query.trim().length < 2) {
  setError('Please enter at least 2 characters to search');
  setSearched(true);
  return;
}
```

3. **Save the file and watch your browser!**

**What you should see:**
- Try typing just "a" in the search box and hit Search
- Instead of calling the API, you should see a red error message: "Please enter at least 2 characters to search"
- Now try "ab" - it should search successfully!

**Why this works:**
- `query.trim()` removes extra spaces (try " a " to see why this matters)
- `.length < 2` checks if the query is too short
- We set an error message and return early, preventing the API call
- This saves bandwidth and improves UX!

**Experiment time! Try this:**
- Change the validation to require 3 characters instead of 2
- What happens? Is that better or worse for users?
- Change it back to 2 when you're done experimenting

---

### Task 2: Make the Empty State Beautiful ⭐

**What you'll see change:** When no results are found, the page will look more polished and helpful.

**Step-by-step:**

1. **Find the empty state section:**
   - Scroll down to around line 174
   - Look for the comment "Empty State" and the TODO
   - You'll see a basic gray box with text

2. **Replace the entire empty state div (lines 181-188) with this enhanced version:**

```typescript
<div className="text-center py-16 bg-slate-800/30 rounded-lg border border-slate-700">
  {/* Icon */}
  <svg
    className="w-20 h-20 text-slate-600 mx-auto mb-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>

  {/* Message */}
  <p className="text-slate-300 text-xl mb-2">
    No movies found for "{query}"
  </p>
  <p className="text-slate-500 text-sm mb-6">
    Try searching for something else
  </p>

  {/* Suggestions */}
  <div className="inline-flex flex-wrap gap-2 justify-center">
    <button
      onClick={() => { setQuery('matrix'); handleSearch({ preventDefault: () => {} } as React.FormEvent); }}
      className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm rounded-full transition-colors"
    >
      Try "matrix"
    </button>
    <button
      onClick={() => { setQuery('inception'); handleSearch({ preventDefault: () => {} } as React.FormEvent); }}
      className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm rounded-full transition-colors"
    >
      Try "inception"
    </button>
    <button
      onClick={() => { setQuery('avatar'); handleSearch({ preventDefault: () => {} } as React.FormEvent); }}
      className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm rounded-full transition-colors"
    >
      Try "avatar"
    </button>
  </div>
</div>
```

3. **Save and watch the magic happen!**

**How to test it:**
- Search for something that won't return results, like "zzzzzzzzzz"
- You should see:
  - A friendly sad face icon
  - A clearer message
  - Three clickable suggestion buttons
- Click one of the suggestion buttons - it auto-searches for you!

**What just happened?**
- We added an SVG icon (that sad face) for visual appeal
- Increased padding (`py-16`) for more breathing room
- Added suggestion buttons that pre-fill and search
- Used Tailwind classes for colors and hover effects

**Customize it!**
Try changing:
- The icon color: change `text-slate-600` to `text-purple-500`
- The suggestions: add your favorite movie titles
- The spacing: change `py-16` to `py-12` or `py-20`

---

### Task 3: Add Auto-Search with Debouncing ⭐⭐

**What you'll see change:** As you type, the search will happen automatically after you pause for a moment. No more clicking the Search button!

**Step-by-step:**

1. **First, import useEffect at the top:**
   - Go to line 18 where you see `import { useState } from 'react';`
   - Change it to:

```typescript
import { useState, useEffect } from 'react';
```

2. **Find the debouncing TODO (around line 65-70)**
   - Look for the comment about implementing search debouncing

3. **Add this code right after the `handleSearch` function (after line 63):**

```typescript
// Auto-search with debouncing
useEffect(() => {
  // Don't search if query is too short
  if (query.trim().length < 2) {
    return;
  }

  // Set up a timer - wait 500ms after user stops typing
  const timeoutId = setTimeout(() => {
    // Simulate form submission
    handleSearch({ preventDefault: () => {} } as React.FormEvent);
  }, 500);

  // Cleanup: if user types again before 500ms, cancel the previous timer
  return () => clearTimeout(timeoutId);
}, [query]); // Run this effect whenever query changes
```

4. **Save and watch it work in real-time!**

**How to test it:**
- Clear the search box
- Start typing "matrix" slowly: m... a... t... r... i... x...
- Notice: The search doesn't happen immediately!
- Stop typing and wait half a second
- BOOM! The search automatically triggers!

**What's happening here?**
- `useEffect` runs whenever `query` changes (that's the `[query]` part)
- `setTimeout` creates a 500ms timer
- If you type again before 500ms, the cleanup function (`clearTimeout`) cancels the old timer
- This prevents an API call on every keystroke - we only search when you pause!

**Experiment: See the debouncing in action!**

Let's visualize what's happening:

1. Add a console.log to see when the timer is set:

```typescript
const timeoutId = setTimeout(() => {
  console.log('🔍 Searching for:', query);
  handleSearch({ preventDefault: () => {} } as React.FormEvent);
}, 500);
```

2. Open your browser console (F12)
3. Type "matrix" quickly
4. Watch the console - you'll see ONE search instead of 6!

**Try changing the timing:**
- Change `500` to `1000` - searches after 1 second of no typing (slower)
- Change `500` to `200` - searches after 0.2 seconds (faster)
- Which feels better to you? 500ms is a good middle ground!

**Why is this awesome?**
- **Better UX:** Users don't have to click a button
- **Performance:** Prevents excessive API calls (saves bandwidth and server load)
- **Feels responsive:** Still fast enough that users feel it's instant
- **Real-world pattern:** This is used everywhere (Google search, Slack, etc.)

---

## Going Further: Quick Experiments

Once you've completed all 3 tasks, try these fun variations!

### Experiment 1: Add a Loading Skeleton
Instead of just the spinner, show "ghost" movie cards while loading:

```typescript
{loading && (
  <div className="grid grid-cols-1 gap-4">
    {[1, 2, 3].map(i => (
      <div key={i} className="bg-slate-800/50 rounded-lg p-4 flex gap-4 animate-pulse">
        <div className="w-20 h-30 bg-slate-700 rounded"></div>
        <div className="flex-1 space-y-2">
          <div className="h-6 bg-slate-700 rounded w-2/3"></div>
          <div className="h-4 bg-slate-700 rounded w-full"></div>
          <div className="h-4 bg-slate-700 rounded w-5/6"></div>
        </div>
      </div>
    ))}
  </div>
)}
```

### Experiment 2: Add Keyboard Shortcuts
Make "/" focus the search box (like GitHub!):

```typescript
useEffect(() => {
  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
      e.preventDefault();
      document.querySelector('input')?.focus();
    }
  };
  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, []);
```

### Experiment 3: Track Search History
Store recent searches in the browser:

```typescript
// In handleSearch, after successful search:
const recentSearches = JSON.parse(localStorage.getItem('recentSearches') || '[]');
const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
localStorage.setItem('recentSearches', JSON.stringify(updated));
```

## Reflection Questions

Take a moment to think about what you learned:

1. **Why do we validate the query BEFORE making the API call instead of after?**
   - Hint: Think about performance and user experience

2. **What would happen if we removed the cleanup function from useEffect?**
   - Hint: Try it! You'll make a LOT of API calls

3. **Why do we call our Next.js API route (`/api/movies/search`) instead of calling TMDB directly?**
   - Hint: Check the browser Network tab - can you see the API key?

4. **How does TypeScript help us with the API response?**
   - Hint: Try typing `data.` and see what autocomplete suggests

## Troubleshooting

**If changes aren't showing:**
- Make sure you saved the file (Ctrl+S or Cmd+S)
- Check the terminal for any TypeScript errors
- Try a hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

**If you get TypeScript errors:**
- Make sure you imported `useEffect` at the top
- Check that all curly braces `{}` match up
- Look at the error message - it often tells you exactly what's wrong!

**If the search isn't working:**
- Check the browser console (F12) for error messages
- Make sure your TMDB API key is configured in `.env.local`
- Try a simple search term like "matrix"

## Key Takeaways

🎉 **Congratulations!** You've learned:

- ✅ **Input validation** - Always validate user input before expensive operations
- ✅ **Debouncing** - Wait for user to stop typing before searching
- ✅ **useEffect cleanup** - How to prevent memory leaks and unnecessary calls
- ✅ **User feedback** - Loading states, errors, and empty states matter!
- ✅ **TypeScript** - Typed API responses catch errors at compile time

## Next Steps

Ready for more? Check out:
- **Example 2: Movie Cards** - Learn about component props and reusability
- **Example 4: State Management** - Handle complex filters and optimization
- **Example 5: Error Handling** - Production-ready error patterns

---

**Remember:** The best way to learn is by experimenting! Try breaking things, then fix them. That's how developers grow! 🚀
