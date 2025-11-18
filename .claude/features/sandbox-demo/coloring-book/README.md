# Sandbox Demo - Interactive Learning Guides

Welcome to the interactive learning guides for the TMDB Movie Sandbox! These guides use a "show-and-tell" approach where you make small changes and immediately see results in your browser.

## Available Guides

### 1. API Search - Your First Movie Search
**File**: `example-1-api-search.md`
**Difficulty**: ⭐ Beginner
**Time**: 25-30 minutes
**Concepts**: async/await, API calls, TypeScript, loading states, error handling

Learn how to:
- Validate user input before API calls
- Implement auto-search with debouncing
- Create beautiful empty states
- Handle loading and error states

**Perfect for**: First-time learners, live demonstrations, understanding async patterns

---

### 2. Movie Cards - Building Reusable Components
**File**: `example-2-components.md`
**Difficulty**: ⭐ Beginner
**Time**: 20-25 minutes
**Concepts**: component props, TypeScript interfaces, responsive design, CSS Grid

Learn how to:
- Make responsive grid layouts
- Create flexible component props
- Build beautiful fallback UIs
- Compose components together

**Perfect for**: Understanding React components, visual design, responsive patterns

---

### 3. State Management - Mastering Filters
**File**: `example-4-state-management.md`
**Difficulty**: ⭐⭐ Intermediate
**Time**: 30-35 minutes
**Concepts**: complex state, useMemo, array methods, performance optimization

Learn how to:
- Combine multiple filter criteria
- Sort arrays with custom logic
- Optimize with useMemo
- Build controlled components

**Perfect for**: Intermediate learners, performance optimization, complex UIs

---

### 4. Error Handling - Production-Ready Patterns
**File**: `example-5-error-handling.md`
**Difficulty**: ⭐⭐⭐ Intermediate
**Time**: 30-35 minutes
**Concepts**: error boundaries, loading states, retry logic, timeout handling

Learn how to:
- Handle timeouts with AbortController
- Show specific error messages
- Implement retry with exponential backoff
- Use skeleton screens for better UX

**Perfect for**: Production patterns, error handling, professional development

---

## How to Use These Guides

### Quick Start

1. **Start your dev server:**
   ```bash
   npm run dev
   ```

2. **Open a guide** (start with Example 1 if you're new!)

3. **Follow along step-by-step:**
   - Read the task
   - Make the code change
   - Save the file
   - Watch your browser update!
   - Experiment with variations

4. **See immediate results** - The dev server auto-refreshes on every save

### Learning Approach

Each guide follows this pattern:

1. **What you'll see change** - Clear expectations
2. **Step-by-step instructions** - Exact lines to modify
3. **Save and test!** - Immediate feedback
4. **What's happening?** - Explanation of concepts
5. **Experiment!** - Variations to try

### Tools You'll Need

- **Code Editor** - VS Code, WebStorm, etc.
- **Browser** - Chrome, Firefox, Safari
- **Browser DevTools** (F12) - Console and Network tabs
- **Working TMDB API key** - See main README for setup

### Recommended Order

1. **Example 1** - API Search (start here!)
2. **Example 2** - Movie Cards (component basics)
3. **Example 4** - State Management (more complex)
4. **Example 5** - Error Handling (production patterns)

But feel free to jump to whichever interests you most!

---

## Features of These Guides

### Interactive Learning
- Every change has immediate visual feedback
- Console logging shows what's happening
- Browser DevTools integration
- Real-time experimentation

### Hands-On Practice
- Copy-paste ready code snippets
- Exact line numbers provided
- Test instructions for verification
- Experiment variations included

### Comprehensive Coverage
- All TODO items from the code
- Common pitfalls and solutions
- Reflection questions
- Advanced challenges

### Student-Friendly
- Encouraging, friendly tone
- Safe to experiment and break things
- Clear troubleshooting sections
- Links to related concepts

---

## What You'll Learn Overall

By completing all 4 guides, you'll master:

### Technical Skills
- Modern React patterns (hooks, components, state)
- TypeScript for type safety
- Next.js API routes and server-side code
- Performance optimization techniques
- Production-ready error handling
- Responsive design with Tailwind CSS

### Professional Practices
- Input validation and edge cases
- Loading states and user feedback
- Error recovery patterns
- Browser DevTools debugging
- Code organization and reusability

### Problem-Solving
- Breaking down complex problems
- Iterative development
- Testing and verification
- Reading documentation
- Experimentation mindset

---

## For Instructors

### Live Demonstration (30-40 minutes)
- Focus on **Example 1** (most interactive)
- Walk through 2-3 TODOs live
- Encourage audience to code along
- Show console and DevTools usage
- Leave time for questions

### Workshop Format (2 hours)
- **10 min**: Intro and setup check
- **30 min**: Example 1 together
- **60 min**: Students work on Examples 2-5 (pairs recommended)
- **20 min**: Share discoveries and Q&A

### Self-Paced Learning
- Students can complete at home
- Guides are fully self-contained
- Encourages independent exploration
- Can revisit sections as needed

---

## Troubleshooting

### Nothing Shows Up in Browser
- Check dev server is running: `npm run dev`
- Verify correct URL: `http://localhost:3000/sandbox/example-[N]`
- Look for errors in terminal
- Try hard refresh: Ctrl+Shift+R or Cmd+Shift+R

### TypeScript Errors
- Check for typos in code snippets
- Make sure all imports are present
- Verify curly braces match up
- Read error messages - they're helpful!

### Changes Not Appearing
- Did you save the file? (Ctrl+S or Cmd+S)
- Check terminal for build errors
- Try stopping and restarting dev server
- Clear browser cache if needed

### API Not Working
- Verify TMDB API key in `.env.local`
- Check internet connection
- Look at Network tab in DevTools
- See if API key is valid/active

---

## Getting Help

If you get stuck:

1. **Read the troubleshooting section** in the guide
2. **Check the browser console** (F12) for error messages
3. **Look at the terminal** for build/TypeScript errors
4. **Try the hints** provided in TODO comments
5. **Experiment!** Sometimes breaking things helps you learn

Remember: Getting stuck is part of learning! Professional developers debug issues constantly.

---

## Contributing

Found an issue or have suggestions?

- Check line numbers are still accurate
- Test code snippets work as written
- Verify browser behavior matches descriptions
- Share feedback on clarity and pacing

---

## Next Steps

After completing these guides:

- Build your own movie app from scratch
- Add new features (favorites, watchlist, etc.)
- Combine patterns from different examples
- Apply these patterns to your own projects
- Share what you learned with others!

---

## License

These learning guides are part of the "Re-Learning to Learn: Programming in the Age of AI" presentation project.

---

## Acknowledgments

- **TMDB API** for movie data
- **Next.js** team for amazing framework
- **Tailwind CSS** for utility-first styling
- **React** team for component patterns

---

**Ready to start?** Open `example-1-api-search.md` and let's build something! 🚀
