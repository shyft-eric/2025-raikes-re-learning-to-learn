---
title: Error Handling - Production-Ready Patterns
difficulty: intermediate
concepts: [error boundaries, loading states, retry logic, timeout handling, user feedback]
estimated_time: 30-35 minutes
---

# Example 5: Error Handling & Loading States - Interactive Learning Guide

## Before You Start

**Required Setup:**
- Dev server running: `npm run dev`
- Browser open at: `http://localhost:3000/sandbox/example-5`
- Code editor with `app/sandbox/example-5/page.tsx` open
- Browser console open (F12) - we'll monitor network requests!
- Network tab open in dev tools (to see requests/errors)

**You'll Learn:**
- Error boundaries for catching React errors
- Loading state machines (idle → loading → success → error)
- Timeout handling for slow requests
- Retry logic with exponential backoff
- Skeleton screens vs spinners
- User-friendly error messages

## What You're Starting With

Look at your browser! You should see:
- A search box
- An "idle" state message: "Search for Movies"
- Simple, clean interface

**Try a search:**
- Search for "matrix"
- Watch the loading spinner appear
- See the results grid with movie cards
- It works! But what happens when things go wrong?

Let's make this production-ready by handling all the edge cases!

## Interactive Learning Tasks

### Task 1: Add Timeout Handling ⭐⭐

**What you'll see change:** Slow network requests will fail gracefully after 10 seconds instead of hanging forever!

**Step-by-step:**

1. **Find the `handleSearch` function (around line 39)**
   - Look for the TODO about timeout handling (line 48-61)
   - The current code has no timeout protection

2. **Add timeout handling with AbortController:**

Replace the fetch call (around line 63) with this version:

```typescript
/**
 * Create an AbortController to cancel the request if needed
 */
const controller = new AbortController();

/**
 * Set up a timeout - if request takes > 10 seconds, abort it
 */
const timeoutId = setTimeout(() => {
  controller.abort();
  console.log('⏱️ Request timeout - taking too long!');
}, 10000); // 10 second timeout

try {
  const response = await fetch(
    `/api/movies/search?query=${encodeURIComponent(searchQuery)}`,
    { signal: controller.signal } // Pass abort signal to fetch
  );

  // Clear timeout if request succeeds before 10 seconds
  clearTimeout(timeoutId);

  if (!response.ok) {
    throw new Error(`Search failed: ${response.status} ${response.statusText}`);
  }

  const data: SearchResponse = await response.json();
  setMovies(data.results);
  setLoadingState('success');
} catch (err) {
```

3. **Save the file!**

**Testing timeout (we'll simulate a slow response):**

Let's see it in action! Open `app/api/movies/search/route.ts` and temporarily add a delay:

```typescript
// At the start of GET function, add this:
await new Promise(resolve => setTimeout(resolve, 12000)); // 12 second delay
```

Now:
1. Search for "test"
2. Watch your browser console
3. After 10 seconds, you'll see "⏱️ Request timeout"
4. You'll get an error state!

**Remove that delay code when you're done testing!**

**What's happening here?**

```typescript
const controller = new AbortController();
```
- Creates a controller that can cancel fetch requests

```typescript
setTimeout(() => controller.abort(), 10000);
```
- After 10 seconds, calls `abort()` which cancels the fetch
- This throws an error that we catch

```typescript
{ signal: controller.signal }
```
- Connects the controller to fetch
- When abort() is called, fetch immediately fails

**Experiment: Change the timeout!**

Try 5 seconds instead:
```typescript
setTimeout(() => controller.abort(), 5000);
```

Or 20 seconds for very slow connections:
```typescript
setTimeout(() => controller.abort(), 20000);
```

10 seconds is a good default - long enough for slow connections, short enough users won't wait forever.

---

### Task 2: Implement Specific Error Messages ⭐⭐

**What you'll see change:** Different errors will show different, helpful messages to users!

**Step-by-step:**

1. **Find the catch block (around line 85)**
   - Right now, all errors show the same generic message
   - The TODO explains we need to distinguish error types

2. **Replace the error handling (lines 85-87) with this enhanced version:**

```typescript
} catch (err) {
  console.error('Search error:', err);

  // Determine error type and show specific message
  let errorMessage = 'An unknown error occurred';

  if (err instanceof Error) {
    if (err.name === 'AbortError') {
      // Timeout error
      errorMessage = '⏱️ Request timeout. The search took too long. Please try again.';
    } else if (err.message.includes('Failed to fetch')) {
      // Network error
      errorMessage = '🌐 Connection issue. Please check your internet connection.';
    } else if (err.message.includes('Search failed:')) {
      // API error (4xx or 5xx)
      errorMessage = `❌ Search failed: ${err.message}. Try a different query.`;
    } else {
      // Other errors
      errorMessage = `⚠️ Error: ${err.message}`;
    }
  }

  setError(errorMessage);
  setLoadingState('error');
}
```

3. **Save and test different error types!**

**Test each error type:**

**Timeout error:**
1. Add that 12-second delay to the API route again
2. Search for something
3. Wait 10 seconds
4. See: "⏱️ Request timeout. The search took too long."

**Network error:**
1. Open browser DevTools → Network tab
2. Change "Online" to "Offline" (throttling dropdown)
3. Try searching
4. See: "🌐 Connection issue. Please check your internet connection."
5. Change back to "Online"

**API error:**
1. Temporarily break the API (add `throw new Error('test');` to the API route)
2. Try searching
3. See: "❌ Search failed: ..."
4. Remove that test error

**What makes this good UX?**
- **Specific messages** - User knows what went wrong
- **Actionable** - "Check your internet" tells them what to do
- **Icons** - Visual indicators make errors easier to scan
- **Friendly tone** - Not scary developer jargon

**Customize the messages:**

Try different icons:
- Timeout: ⏰ 🐌 ⌛
- Network: 📡 🔌 📶
- Error: ⛔ 🚫 💥

Try different tones:
```typescript
// Friendly
'Oops! The search took too long. Mind trying again?'

// Professional
'Search timeout exceeded. Please retry your request.'

// Playful
'Whoa there! That search is taking forever. Try again?'
```

---

### Task 3: Add Retry with Exponential Backoff ⭐⭐⭐

**What you'll see change:** Failed searches will retry automatically, waiting progressively longer between attempts!

**Step-by-step:**

1. **First, add retry state at the top (around line 34):**

```typescript
const [retryCount, setRetryCount] = useState(0);
const MAX_RETRIES = 3;
```

2. **Find the `handleRetry` function (around line 107)**
   - Currently it just immediately retries
   - We'll make it smarter with exponential backoff

3. **Replace the `handleRetry` function with this implementation:**

```typescript
const handleRetry = async () => {
  // Check if we've exceeded max retries
  if (retryCount >= MAX_RETRIES) {
    setError(
      `❌ Maximum retry attempts (${MAX_RETRIES}) reached. Please try again later.`
    );
    return;
  }

  // Calculate delay: 2^retryCount seconds
  // Retry 0: 1 second (2^0)
  // Retry 1: 2 seconds (2^1)
  // Retry 2: 4 seconds (2^2)
  const delaySeconds = Math.pow(2, retryCount);
  const delayMs = delaySeconds * 1000;

  console.log(`🔄 Retry attempt ${retryCount + 1}/${MAX_RETRIES} in ${delaySeconds}s...`);

  // Show user we're retrying
  setError(`⏳ Retrying in ${delaySeconds} second${delaySeconds > 1 ? 's' : ''}...`);

  // Wait before retrying
  await new Promise(resolve => setTimeout(resolve, delayMs));

  // Increment retry count
  setRetryCount(retryCount + 1);

  // Retry the search
  handleSearch(query);
};
```

4. **Important: Reset retry count on success!**

In the `handleSearch` function, add this after setting success state (around line 70):

```typescript
setMovies(data.results);
setLoadingState('success');
setRetryCount(0); // Reset retry count on success
```

5. **Save and test the retry logic!**

**How to test:**

1. Make the API fail temporarily (add `throw new Error('test');` to API route)
2. Search for something
3. Click the Retry button
4. Watch your browser console:
   - "🔄 Retry attempt 1/3 in 1s..."
   - *waits 1 second*
   - Retries automatically
   - "🔄 Retry attempt 2/3 in 2s..."
   - *waits 2 seconds*
   - "🔄 Retry attempt 3/3 in 4s..."
   - *waits 4 seconds*
   - "❌ Maximum retry attempts reached"

**What's exponential backoff?**

```
Attempt 1: Wait 1 second  (2^0)
Attempt 2: Wait 2 seconds (2^1)
Attempt 3: Wait 4 seconds (2^2)
Attempt 4: Wait 8 seconds (2^3)
```

**Why use exponential backoff?**
- **Prevents overwhelming the server** - If server is struggling, don't hammer it
- **Gives time to recover** - Temporary issues often resolve in seconds
- **Better than immediate retry** - Immediate retry usually fails too
- **Industry standard** - Used by AWS, Google, etc.

**Experiment: Try linear backoff instead!**

Replace:
```typescript
const delaySeconds = Math.pow(2, retryCount);
```

With:
```typescript
const delaySeconds = (retryCount + 1) * 2; // 2s, 4s, 6s
```

Which feels better? Exponential is usually better for server issues, linear for transient network issues.

---

### Task 4: Replace Spinner with Skeleton Screens ⭐

**What you'll see change:** Instead of just a spinner, you'll see "ghost" movie cards that show where content will appear!

**Step-by-step:**

1. **Find the loading state section (around line 195-220)**
   - You'll see both LoadingSpinner AND skeleton cards
   - This is redundant - skeleton is better!

2. **Comment out or remove the LoadingSpinner (lines 197-199):**

```typescript
{/* Loading state - show skeleton cards */}
{loadingState === 'loading' && (
  <div>
    {/* TODO: Remove this spinner - skeleton screens are better! */}
    {/* <div className="mb-6">
      <LoadingSpinner text="Searching movies..." />
    </div> */}

    {/* Skeleton screens show where content will appear */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {[...Array(8)].map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  </div>
)}
```

3. **Save and test!**

**Compare the experiences:**

**With spinner only:**
- Big spinning circle
- No indication of what's coming
- Page feels empty

**With skeleton screens:**
- Shows structure of results
- Less jarring when content loads
- Feels faster (perceived performance)
- Prevents layout shift

**Try it yourself:**
1. Search for "matrix"
2. Watch the skeleton cards appear
3. Watch them transform into real cards
4. Much smoother than spinner disappearing and cards appearing!

**Why skeleton screens are better:**
- **Reduced perceived loading time** - Users see progress
- **Prevent layout shift** - Content appears in expected spots
- **Shows information architecture** - Users know what's coming
- **Modern UX pattern** - Used by Facebook, LinkedIn, YouTube

**Experiment: Adjust skeleton count!**

Show more/fewer skeletons:
```typescript
{[...Array(12)].map((_, i) => (  // More skeletons
```

Or match expected result count based on previous searches!

---

### Task 5: Add Developer Error Details ⭐

**What you'll see change:** In development mode, you'll see detailed error information for debugging!

**Step-by-step:**

1. **Find the error state section (around line 232-244)**
   - After the ErrorMessage component
   - The TODO suggests adding dev-mode details

2. **Add this developer details section (after line 230):**

```typescript
{/**
 * Development-only error details
 * Only shows when NODE_ENV is 'development'
 */}
{process.env.NODE_ENV === 'development' && (
  <div className="mt-6 p-4 bg-slate-900 border border-yellow-600 rounded-lg">
    <h4 className="text-yellow-500 font-semibold mb-2 flex items-center gap-2">
      <span>🐛</span>
      Developer Details
    </h4>
    <div className="space-y-2 text-xs font-mono">
      <div>
        <span className="text-slate-500">Error Type:</span>
        <span className="text-red-400 ml-2">{error}</span>
      </div>
      <div>
        <span className="text-slate-500">Query:</span>
        <span className="text-blue-400 ml-2">"{query}"</span>
      </div>
      <div>
        <span className="text-slate-500">Timestamp:</span>
        <span className="text-slate-300 ml-2">
          {new Date().toLocaleTimeString()}
        </span>
      </div>
      <div>
        <span className="text-slate-500">Loading State:</span>
        <span className="text-purple-400 ml-2">{loadingState}</span>
      </div>
      <div>
        <span className="text-slate-500">Retry Count:</span>
        <span className="text-orange-400 ml-2">
          {retryCount}/{MAX_RETRIES}
        </span>
      </div>
    </div>

    <details className="mt-4">
      <summary className="text-yellow-500 cursor-pointer hover:text-yellow-400">
        Full Error Object
      </summary>
      <pre className="mt-2 p-2 bg-black rounded text-xs overflow-auto">
        {JSON.stringify(
          {
            error,
            query,
            loadingState,
            retryCount,
            timestamp: new Date().toISOString()
          },
          null,
          2
        )}
      </pre>
    </details>
  </div>
)}
```

3. **Save and trigger an error!**

**See it in action:**

1. Force an error (offline mode or API break)
2. Try searching
3. You'll see:
   - Regular user-friendly error (still there)
   - Yellow developer details box (new!)
   - All debugging info at a glance
   - Expandable full error object

**What you get:**
- **Error type** - Quick identification
- **Query** - What the user searched for
- **Timestamp** - When it happened
- **State** - Current loading state
- **Retry count** - How many retries occurred
- **Full object** - Complete error details (expandable)

**Why this is valuable:**
- **Users see friendly message** - No scary dev info
- **Developers see debugging info** - No need to check console
- **Only in development** - Production stays clean
- **Saves time** - All relevant info in one place

**Production check:**

Build for production and verify it's hidden:

```bash
npm run build
npm start
```

The developer details should disappear! The `process.env.NODE_ENV === 'development'` check ensures this.

---

## Going Further: Production Polish

### Challenge 1: Add Loading Progress

Show percentage or number of retries:

```typescript
<div className="text-slate-500 text-sm">
  Attempt {retryCount + 1} of {MAX_RETRIES}
</div>
```

### Challenge 2: Add Error Logging

Send errors to an analytics service:

```typescript
if (process.env.NODE_ENV === 'production') {
  // Log to error tracking service
  console.error('Production error:', {
    error: err,
    query,
    timestamp: new Date().toISOString()
  });
}
```

### Challenge 3: Add Offline Detection

Show a banner when user goes offline:

```typescript
useEffect(() => {
  const handleOnline = () => setIsOnline(true);
  const handleOffline = () => setIsOnline(false);

  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);

  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}, []);
```

## Reflection Questions

Think about production-ready apps:

1. **Why use timeout with AbortController instead of just a longer default timeout?**
   - What's the user experience difference?
   - How does it affect server load?

2. **Why do error messages matter so much?**
   - Compare "Error" vs "Connection issue. Check your internet."
   - Which helps users more?

3. **When would you use a spinner vs skeleton screens?**
   - Quick operations (< 1s)?
   - Long operations?
   - Unknown durations?

4. **Why exponential backoff instead of immediate retry?**
   - What if 1000 users all retry immediately?
   - How does it help the server recover?

5. **Why hide developer details in production?**
   - Security concerns?
   - User confusion?
   - Professional appearance?

## Troubleshooting

**If timeout isn't working:**
- Check that you're passing `{ signal: controller.signal }` to fetch
- Make sure you're clearing the timeout on success
- Verify timeout value is in milliseconds (10000 = 10s)

**If error types aren't detected:**
- Check the error name exactly: `err.name === 'AbortError'`
- Make sure you're checking instanceof Error first
- Look at console.error output to see actual error

**If retry isn't working:**
- Verify you added retry state: `const [retryCount, setRetryCount] = useState(0);`
- Check that you're incrementing: `setRetryCount(retryCount + 1)`
- Make sure you reset on success: `setRetryCount(0)`

**If skeleton screens don't show:**
- Check that loading state is 'loading'
- Verify SkeletonCard component is imported
- Make sure you commented out the spinner correctly

## Key Takeaways

🎉 **Congratulations!** You've built production-ready error handling:

- ✅ **Timeout Handling** - Prevent hanging requests with AbortController
- ✅ **Specific Error Messages** - Help users understand what went wrong
- ✅ **Retry Logic** - Automatic recovery with exponential backoff
- ✅ **Skeleton Screens** - Better perceived performance than spinners
- ✅ **Developer Tools** - Debug-friendly without exposing to users
- ✅ **Loading State Machine** - Clear idle → loading → success/error flow

## Real-World Applications

These patterns are used in:
- **E-commerce** - Product searches, checkout flows
- **Social media** - Feed loading, post submission
- **SaaS apps** - Data fetching, API operations
- **Banking** - Transaction processing
- **Streaming** - Content loading

## Next Steps

You've completed all 4 sandbox examples! 🎉

**Review what you learned:**
- Example 1: API calls and async patterns
- Example 2: Component architecture and props
- Example 4: Complex state and performance
- Example 5: Production error handling

**Keep practicing:**
- Combine patterns from different examples
- Build your own movie app
- Apply these patterns to your projects

**Remember:** Great UX isn't just when things work - it's especially important when things go wrong! 💪

---

**Pro Tip:** Bookmark this guide! These error handling patterns will save you hours of debugging in real projects. Every production app needs timeouts, retries, and good error messages. 🚀
