import { notFound } from 'next/navigation'
import { SlideViewer } from '@/components/SlideViewer'
import { SlideNavigation } from '@/components/SlideNavigation'
import { PresentationMode } from '@/components/PresentationMode'
import { slides, getSlideNavigation } from '@/lib/slides'
import type { SlideProps } from '@/types/slides'

export async function generateStaticParams() {
  return slides.map((slide) => ({
    slug: slide.slug,
  }))
}

export default async function SlidePage({ params }: SlideProps) {
  const { slug } = await params

  // Validate slug exists
  const slideNav = getSlideNavigation(slug)
  if (!slideNav) {
    notFound()
  }

  // Dynamic import of MDX file
  let SlideContent
  try {
    SlideContent = (await import(`@/slides/${slug}.mdx`)).default
  } catch (error) {
    console.error(`Failed to load slide: ${slug}`, error)
    notFound()
  }

  return (
    <>
      <PresentationMode />
      <SlideViewer>
        <SlideContent />
      </SlideViewer>
      <SlideNavigation
        previousSlug={slideNav.previous?.slug || null}
        nextSlug={slideNav.next?.slug || null}
        currentIndex={slideNav.index}
        totalSlides={slideNav.total}
        firstSlug={slides[0].slug}
      />
    </>
  )
}
