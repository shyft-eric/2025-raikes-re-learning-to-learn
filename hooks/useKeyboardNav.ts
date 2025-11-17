'use client'

import { useRouter } from 'next/navigation'
import { useHotkeys } from 'react-hotkeys-hook'

interface UseKeyboardNavProps {
  previousSlug: string | null
  nextSlug: string | null
  firstSlug: string
}

export function useKeyboardNav({
  previousSlug,
  nextSlug,
  firstSlug,
}: UseKeyboardNavProps) {
  const router = useRouter()

  // Next slide (right arrow, space)
  useHotkeys('right, space', (e) => {
    e.preventDefault()
    if (nextSlug) {
      router.push(`/slides/${nextSlug}`)
    }
  })

  // Previous slide (left arrow, shift+space)
  useHotkeys('left, shift+space', (e) => {
    e.preventDefault()
    if (previousSlug) {
      router.push(`/slides/${previousSlug}`)
    }
  })

  // First slide (home)
  useHotkeys('home', (e) => {
    e.preventDefault()
    router.push(`/slides/${firstSlug}`)
  })

  // Last slide (end) - will need to pass this in
  useHotkeys('end', (e) => {
    e.preventDefault()
    // For now, just do nothing if we're at the end
  })
}
