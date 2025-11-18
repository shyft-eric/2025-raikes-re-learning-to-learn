/**
 * SkeletonCard Component
 *
 * Learning Objectives:
 * - Skeleton loading states (better UX than spinners)
 * - CSS animations for shimmer effects
 * - Layout preservation during loading
 * - Progressive enhancement patterns
 *
 * Displays a placeholder card while actual content loads,
 * maintaining layout and providing visual feedback.
 */

export function SkeletonCard() {
  return (
    <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-lg overflow-hidden animate-pulse">
      {/* Poster skeleton */}
      <div className="relative aspect-[2/3] bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900" />
      </div>

      {/* Info skeleton */}
      <div className="p-4 space-y-3">
        {/* Title skeleton - 2 lines */}
        <div className="space-y-2">
          <div className="h-5 bg-slate-700 rounded w-4/5" />
          <div className="h-5 bg-slate-700 rounded w-3/5" />
        </div>

        {/* Year skeleton */}
        <div className="h-4 bg-slate-700 rounded w-16" />

        {/* Rating skeleton */}
        <div className="h-8 bg-slate-700 rounded w-24" />
      </div>
    </div>
  );
}
