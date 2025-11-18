---
title: State Management - Mastering Filters and Performance
difficulty: intermediate
concepts: [complex state, useMemo, array methods, performance optimization, controlled components]
estimated_time: 30-35 minutes
---

# Example 4: State Management & Filtering - Interactive Learning Guide

## Before You Start

**Required Setup:**
- Dev server running: `npm run dev`
- Browser open at: `http://localhost:3000/sandbox/example-4`
- Code editor with `app/sandbox/example-4/page.tsx` open
- Browser console open (F12) - we'll use this to see performance!

**You'll Learn:**
- Managing complex state with multiple filters
- Array filtering with multiple criteria
- Sorting arrays with custom comparators
- Performance optimization with useMemo
- Controlled components pattern

## What You're Starting With

Look at your browser! You'll see:
- 8 AI-themed movie cards
- Filter controls at the top (search, rating slider, year range, sort dropdown)
- A count showing "Showing X of 8 movies"

**Try the search box** - type "matrix" and watch the count update!

But there's a problem... try the rating slider or year filters. **They don't work!** Let's fix that and learn about state management!

## Interactive Learning Tasks

### Task 1: Complete the Filtering Logic ⭐⭐

**What you'll see change:** All the filter controls will actually work! Slide the rating filter and watch movies disappear/appear.

**Step-by-step:**

1. **Find the `filterMovies` function (around line 47)**
   - Right now it only filters by search query
   - Lines 54-62 have TODOs for rating and year filters

2. **Add the rating filter (after line 52, before the return):**

```typescript
// Rating filter
const matchesRating = movie.vote_average >= filters.minRating;
```

3. **Add the year filter (right after the rating filter):**

```typescript
// Year range filter
const releaseYear = getYear(movie.release_date);
const matchesYear =
  releaseYear !== null &&
  releaseYear >= filters.yearFrom &&
  releaseYear <= filters.yearTo;
```

4. **Update the return statement to use ALL filters (replace line 62):**

```typescript
// Combine all filters with AND logic
return matchesSearch && matchesRating && matchesYear;
```

5. **Save and watch the magic!**

**Test each filter:**

- **Rating Filter:**
  - Move the slider to 7.0
  - Watch movies with ratings below 7.0 disappear!
  - The count updates instantly: "Showing X of 8 movies"

- **Year Range Filter:**
  - Set "From" to 2010
  - Older movies vanish!
  - Adjust "To" to 2015
  - Movies after 2015 disappear too!

- **Combine filters:**
  - Search "the"
  - Set rating to 8.0
  - Set years 2010-2020
  - Watch the count go down as filters stack!

**What's happening here?**

```typescript
return matchesSearch && matchesRating && matchesYear;
```

This is **AND logic** - a movie must match ALL three conditions:
- Title matches search query AND
- Rating is high enough AND
- Year is in the range

If any condition is false, the movie is filtered out.

**Experiment: Try OR logic instead!**

Change the return to:
```typescript
return matchesSearch || matchesRating || matchesYear;
```

Now save and see what happens! Way more movies show up because a movie only needs to match ONE filter. Change it back to `&&` when you're done experimenting.

---

### Task 2: Implement Sorting ⭐⭐

**What you'll see change:** The sort dropdown will actually rearrange your movies!

**Step-by-step:**

1. **Find the `sortMovies` function (around line 80)**
   - It's currently just returning the array unchanged
   - Lines 84-96 have commented code showing what to do

2. **Replace the entire function (lines 80-97) with this implementation:**

```typescript
const sortMovies = (movies: Movie[]): Movie[] => {
  // Create a copy to avoid mutating the original array
  const sorted = [...movies];

  // Sort based on selected criteria
  switch (filters.sortBy) {
    case 'rating':
      return sorted.sort((a, b) => b.vote_average - a.vote_average);

    case 'year':
      return sorted.sort((a, b) => {
        const yearA = getYear(a.release_date) || 0;
        const yearB = getYear(b.release_date) || 0;
        return yearB - yearA; // Newest first
      });

    case 'title':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));

    default:
      return sorted;
  }
};
```

3. **Save and test the sorting!**

**See it in action:**

- **Sort by Rating (default):**
  - Movies should be ordered by rating (highest first)
  - Look for the yellow stars - they should descend

- **Sort by Year:**
  - Change dropdown to "Release Year"
  - Newest movies jump to the top!
  - Look at the years under titles

- **Sort by Title:**
  - Change dropdown to "Title (A-Z)"
  - Movies arrange alphabetically
  - Avatar → Blade Runner → Ex Machina → etc.

**Understanding the code:**

**For numbers (rating, year):**
```typescript
(a, b) => b.vote_average - a.vote_average
```
- If result is negative: `a` comes before `b`
- If result is positive: `b` comes before `a`
- We do `b - a` (not `a - b`) for descending order

**For strings (title):**
```typescript
(a, b) => a.title.localeCompare(b.title)
```
- `localeCompare` properly handles alphabetical sorting
- Works with special characters and different languages

**Experiment: Reverse the sort order!**

Change rating sort to ascending (lowest first):
```typescript
case 'rating':
  return sorted.sort((a, b) => a.vote_average - b.vote_average);
  // Note: a - b instead of b - a
```

Save and switch to "Rating" - now worst movies are first!

---

### Task 3: Add Performance Optimization with useMemo ⭐⭐

**What you'll see change:** The filtering won't recalculate on every render, making your app faster!

**Step-by-step:**

1. **First, let's see the performance problem:**

Add a console.log to see how often filtering runs:

```typescript
// Around line 117, BEFORE the filtering code
console.log('🔄 Filtering movies...');
const filtered = filterMovies(DEMO_MOVIES);
const filteredAndSorted = sortMovies(filtered);
```

2. **Save and open your browser console**
   - Try typing in any input field (even unrelated ones)
   - Watch the console spam "🔄 Filtering movies..."
   - This is wasteful! Filtering happens on EVERY render, even when filters haven't changed!

3. **Now let's fix it with useMemo!**

First, import useMemo at the top (around line 17):

```typescript
import { useState, useMemo } from 'react';
```

4. **Replace the filtering code (lines 117-120) with the optimized version:**

```typescript
// Optimized: Only recalculate when filters change
const filteredAndSorted = useMemo(() => {
  console.log('🔄 Filtering movies... (with useMemo)');
  const filtered = filterMovies(DEMO_MOVIES);
  return sortMovies(filtered);
}, [filters]); // Only recalculate when filters object changes
```

5. **Save and watch the console!**

**Test the performance improvement:**

- Clear console
- Type in the search box
- You should see "🔄 Filtering movies..." only when you actually change a filter!
- Try typing in... wait, try clicking around
- No unnecessary filtering!

**What useMemo does:**

```typescript
useMemo(() => {
  // Expensive calculation here
}, [dependencies])
```

- **Memoizes** (caches) the result
- Only recalculates when dependencies change
- In our case: only when `filters` object changes
- Skips recalculation on unrelated re-renders

**See the difference:**

1. Remove the useMemo (go back to the old way)
2. Open console and clear it
3. Click the browser window multiple times
4. Watch console spam

5. Add useMemo back
6. Clear console
7. Click the browser window
8. Console stays quiet!

**Real-world impact:**
- With 8 movies: barely noticeable
- With 1,000 movies: huge performance improvement!
- With 10,000 movies: prevents UI lag and jank

---

### Task 4: Implement Clear Filters ⭐

**What you'll see change:** The "Clear All" button will actually reset all your filters!

**Step-by-step:**

1. **Find the `handleClearFilters` function (around line 138)**
   - It's currently empty
   - The TODO tells you what to do

2. **Add this code inside the function:**

```typescript
const handleClearFilters = () => {
  setFilters({
    searchQuery: '',
    minRating: 0,
    yearFrom: 1900,
    yearTo: new Date().getFullYear(),
    sortBy: 'rating',
  });
};
```

3. **Save and test it!**

**How to test:**
- Set some filters:
  - Search for "matrix"
  - Set rating to 7.0
  - Set years 2010-2020
  - Change sort to "Title"
- Click "Clear All" button
- **BOOM!** Everything resets instantly!

**What's happening:**
- `setFilters` replaces the entire state object
- We set all values back to their defaults
- React re-renders with the new state
- All filter controls reset (they're controlled components)

**Try this experiment:**

What if you only want to clear the search query?

```typescript
setFilters({
  ...filters,  // Keep all current values
  searchQuery: ''  // Only reset search
});
```

This uses the **spread operator** (`...`) to keep existing filter values and only change one!

---

### Task 5: Improve the Empty State ⭐

**What you'll see change:** When no movies match, you'll get helpful feedback instead of just a button!

**Step-by-step:**

1. **Find the empty state (around line 207-216)**
   - It's basic right now
   - Let's make it informative and pretty!

2. **Replace the entire empty state div (lines 208-216) with this:**

```typescript
<div className="text-center py-16 bg-slate-800/30 rounded-lg border border-slate-700">
  {/* Sad search icon */}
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

  <p className="text-slate-300 text-xl mb-2">
    No movies match your filters
  </p>

  {/* Show which filters are active */}
  <div className="text-sm text-slate-500 mb-6 space-y-1">
    {filters.searchQuery && (
      <p>Search: "{filters.searchQuery}"</p>
    )}
    {filters.minRating > 0 && (
      <p>Rating: {filters.minRating}+ stars</p>
    )}
    {(filters.yearFrom > 1900 || filters.yearTo < new Date().getFullYear()) && (
      <p>Years: {filters.yearFrom} - {filters.yearTo}</p>
    )}
  </div>

  <button
    onClick={handleClearFilters}
    className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
  >
    Clear All Filters
  </button>
</div>
```

3. **Save and test!**

**How to test:**
- Set impossible filters:
  - Search for "zzzzz"
  - OR set rating to 9.5
  - OR set years to 1990-2000

**You should see:**
- A sad face icon
- Clear message
- List of active filters (so you know what to adjust!)
- Big "Clear All Filters" button

**Why this is better UX:**
- User isn't confused about why nothing is showing
- They can see exactly which filters are active
- One-click fix with the Clear button
- Visual hierarchy guides their eyes

---

## Going Further: Advanced Challenges

### Challenge 1: Add a Favorites Filter

Add a "Show Favorites Only" toggle:

```typescript
// In state
const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
const [favorites, setFavorites] = useState<number[]>([]);

// In filterMovies
const matchesFavorites = !showFavoritesOnly || favorites.includes(movie.id);
```

### Challenge 2: Add Genre Filter

Extract genres from movies and add multi-select:

```typescript
const allGenres = [...new Set(DEMO_MOVIES.flatMap(m => m.genre_ids))];
// Then filter by selected genres
```

### Challenge 3: Persist Filters to URL

Save filters in URL query params:

```typescript
// When filters change
const params = new URLSearchParams();
params.set('search', filters.searchQuery);
params.set('rating', filters.minRating.toString());
window.history.pushState({}, '', `?${params.toString()}`);
```

## Reflection Questions

Think deeply about what you learned:

1. **Why do we use `&&` (AND) instead of `||` (OR) for combining filters?**
   - What would happen with OR logic?
   - When might OR logic be useful?

2. **Why must we create a copy of the array before sorting?**
   - Hint: Try removing `[...movies]` and see what happens
   - What does "mutating" mean?

3. **How does useMemo know when to recalculate?**
   - What happens if we forget the dependency array?
   - What happens if we add too many dependencies?

4. **Why are the FilterControls called "controlled components"?**
   - Who owns the state?
   - What's the alternative (uncontrolled)?

## Troubleshooting

**If filters aren't working:**
- Check that you're returning the `&&` combination of all filters
- Make sure `getYear` is imported at the top
- Look for TypeScript errors in the editor

**If sorting isn't working:**
- Check the switch cases match: 'rating', 'year', 'title'
- Make sure you're returning the sorted array
- Check browser console for errors

**If useMemo optimization isn't working:**
- Make sure you imported useMemo from 'react'
- Check that `filters` is in the dependency array: `[filters]`
- Clear console before testing

**If clear filters button does nothing:**
- Check that handleClearFilters is passed to FilterControls
- Make sure you're calling setFilters, not filters = {...}
- Check for typos in the property names

## Key Takeaways

🎉 **Congratulations!** You've mastered:

- ✅ **Complex State Management** - Multiple related pieces of state
- ✅ **Array Filtering** - Combining multiple filter criteria with AND logic
- ✅ **Array Sorting** - Custom comparators for different data types
- ✅ **Performance Optimization** - useMemo prevents unnecessary recalculations
- ✅ **Controlled Components** - Parent component controls child state
- ✅ **User Feedback** - Clear empty states with helpful information

## Next Steps

Ready for more?

- **Example 5: Error Handling** - Learn production-ready error patterns
- **Example 1: API Search** - See these patterns with live API calls
- **Example 2: Movie Cards** - Build the components we're using here

**Real-world applications:**
- E-commerce product filtering (price, category, rating)
- Data tables with sorting and search
- Dashboard filters and date ranges
- Any complex UI with multiple user controls

---

**Remember:** State management is one of the hardest parts of React. If this felt challenging, that's normal! The patterns you learned here scale to apps with hundreds of filters. 💪
