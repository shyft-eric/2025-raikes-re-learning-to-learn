---
timestamp: 2025-11-18T20:54:08+00:00
agent: Builder
prompt: |
  For example 3 in our coloring book exercise, I'd like you to load 5 movies and make the screen look like this figma design, but fullscreen, not mobile. [Image #1] The placeholder code is at'/workspaces/2025-raikes-re-learning-to-learn/app/sandbox/example-3/page.tsx'
---

# Example 3: Figma to Code - Movie Browsing App Implementation

## Summary
Implemented a complete movie browsing application based on Figma designs, featuring three main screens (Home, Detail, Watchlist) with navigation, movie data from TMDB, and a dark theme UI optimized for desktop/fullscreen viewing.

## Changes Made

### 1. Main Application File (`app/sandbox/example-3/page.tsx`)
- Created a client-side React component with state management for screen navigation
- Implemented three distinct screens: Home, Detail, and Watchlist
- Added watchlist functionality (add/remove movies)
- Integrated with existing TMDB data structures and hardcoded movie data
- Used first 5 movies from `DEMO_MOVIES` for the demo

### 2. Home Screen Features
- Large heading: "What do you want to watch?"
- Functional search bar with icon (placeholder - search logic can be added later)
- Category filter tabs (Now playing, Upcoming, Top rated, Popular)
- 5-column responsive movie grid showing poster images
- Numbered overlays on posters (1-5)
- Hover effects with scale transform on posters
- Click to navigate to detail screen

### 3. Detail Screen Features
- Back button navigation to home screen
- Bookmark button to add/remove from watchlist (fills when active)
- Large backdrop/poster image with smaller poster overlay
- Movie title and star rating (orange stars)
- Metadata row: year, runtime, and genres with icons
- Tab navigation (About Movie, Reviews, Cast)
- Tab content display (About shows overview, others show placeholder)
- Responsive layout centered on page

### 4. Watchlist Screen Features
- Back button navigation
- Empty state with icon and helpful message
- List view of saved movies with thumbnails
- Movie metadata: rating, genre, year, runtime
- Truncated overview text with `line-clamp-2`
- Click to view full movie details
- Hover effects on movie cards

### 5. UI/UX Features
- Dark theme with slate-950 background
- Blue accent color for active states
- Orange star ratings
- Bottom navigation bar (persistent across all screens)
- Smooth transitions and hover effects
- SVG icons for all UI elements
- Responsive grid layouts
- Proper spacing and typography hierarchy

### 6. Technical Implementation
- TypeScript with proper typing using `Movie` interface
- State management with React hooks
- Genre ID to name mapping using TMDB standard IDs
- Image URL generation for TMDB CDN (multiple size options)
- Mock runtime calculation (would come from API in production)
- Clean component structure with separate screen components
- Accessible semantic HTML

## Rationale

### Design Decisions
- **Client-side rendering**: Used `'use client'` directive for interactive state management
- **Single-page navigation**: Implemented screen switching via state rather than routing for simplicity in demo context
- **Mock data**: Used existing `DEMO_MOVIES` array (first 5 items) for reliable demo performance
- **Desktop-first**: Optimized layout for fullscreen/desktop viewing as requested, while maintaining responsive grid (2-3-5 columns)
- **Dark theme**: Matched Figma design with slate/black backgrounds and white text
- **Blue accents**: Used for active states in navigation and tabs to match modern UI conventions

### Component Structure
- **HomeScreen**: Main browsing interface with grid layout
- **DetailScreen**: Full movie information with tabs
- **WatchlistScreen**: Saved movies list view
- **Shared navigation**: Bottom nav bar persists across all screens for consistent UX

### Data Handling
- **Genre mapping**: Created comprehensive GENRE_MAP for human-readable genre names
- **Image optimization**: Used TMDB CDN with appropriate image sizes (w342, w500, original)
- **Runtime calculation**: Mock calculation for demo (production would use MovieDetails API)
- **Watchlist state**: Simple array-based state management (production might use localStorage or backend)

## Testing/Verification

To verify the implementation:

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Navigate to the example**:
   - Open `http://localhost:3000/sandbox/example-3`

3. **Test Home Screen**:
   - Verify 5 movie posters are displayed in a grid
   - Check search bar is visible and functional (input)
   - Verify category tabs are interactive (Now playing, Upcoming, etc.)
   - Click on any movie poster to navigate to detail screen

4. **Test Detail Screen**:
   - Verify movie backdrop and poster are displayed
   - Check movie title, rating, and metadata appear correctly
   - Test tab navigation (About Movie, Reviews, Cast)
   - Verify "About Movie" tab shows the movie overview
   - Click bookmark icon to add to watchlist (should fill in)
   - Click back button to return to home screen

5. **Test Watchlist Screen**:
   - Click watchlist icon in bottom navigation
   - Verify empty state appears if no movies added
   - Add movies from home screen via detail screen bookmark
   - Return to watchlist to see saved movies
   - Click on a watchlist movie to view its details

6. **Test Navigation**:
   - Verify bottom navigation bar works on all screens
   - Check active state highlighting (blue color)
   - Test back buttons on detail and watchlist screens

7. **Test Responsive Behavior**:
   - Resize browser window to verify grid adapts (2-3-5 columns)
   - Check all text remains readable at different sizes

8. **Visual Verification**:
   - Compare with Figma design to ensure visual accuracy
   - Verify dark theme, spacing, and typography
   - Check hover effects on interactive elements
   - Ensure icons and star ratings display correctly

## Notes

- The search functionality is currently a controlled input but doesn't filter movies (can be enhanced later)
- Category filters change active state but don't filter the movie list (can be connected to API later)
- Reviews and Cast tabs show placeholder content (would be populated from TMDB API in production)
- Runtime is calculated via a mock formula since the basic `Movie` interface doesn't include it (would use `MovieDetails` API endpoint in production)
- Images are loaded from TMDB CDN - requires internet connection to display
- The app demonstrates Figma-to-code translation skills for the presentation's learning objectives
