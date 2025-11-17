'use client'

import { useRouter } from 'next/navigation'
import { useKeyboardNav } from '@/hooks/useKeyboardNav'

interface SlideNavigationProps {
  previousSlug: string | null
  nextSlug: string | null
  currentIndex: number
  totalSlides: number
  firstSlug: string
}

export function SlideNavigation({
  previousSlug,
  nextSlug,
  currentIndex,
  totalSlides,
  firstSlug,
}: SlideNavigationProps) {
  const router = useRouter()

  // Enable keyboard navigation
  useKeyboardNav({ previousSlug, nextSlug, firstSlug })

  return (
    <div className="fixed bottom-8 right-8 flex items-center gap-4 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg px-4 py-3">
      {/* Previous button */}
      <button
        onClick={() => previousSlug && router.push(`/slides/${previousSlug}`)}
        disabled={!previousSlug}
        className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
        aria-label="Previous slide"
      >
        Previous
      </button>

      {/* Slide counter */}
      <div className="px-3 py-1 bg-gray-100 rounded text-sm font-medium text-gray-700">
        {currentIndex + 1} / {totalSlides}
      </div>

      {/* Next button */}
      <button
        onClick={() => nextSlug && router.push(`/slides/${nextSlug}`)}
        disabled={!nextSlug}
        className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
        aria-label="Next slide"
      >
        Next
      </button>
    </div>
  )
}
