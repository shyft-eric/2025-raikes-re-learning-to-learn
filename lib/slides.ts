import type { SlideMetadata, SlideNavigation } from '@/types/slides'

export const slides = [
  { slug: '01-intro', title: 'Introduction', order: 1 },
  { slug: '02-example', title: 'Example Slide', order: 2 },
  { slug: '03-demo', title: 'Demo Slide', order: 3 },
] as const satisfies readonly SlideMetadata[]

export type SlideSlug = (typeof slides)[number]['slug']

export function getSlideNavigation(currentSlug: string): SlideNavigation | null {
  const currentIndex = slides.findIndex((s) => s.slug === currentSlug)

  if (currentIndex === -1) {
    return null
  }

  return {
    current: slides[currentIndex],
    previous: currentIndex > 0 ? slides[currentIndex - 1] : null,
    next: currentIndex < slides.length - 1 ? slides[currentIndex + 1] : null,
    index: currentIndex,
    total: slides.length,
  }
}

export function getAllSlideSlugs(): string[] {
  return slides.map((slide) => slide.slug)
}
