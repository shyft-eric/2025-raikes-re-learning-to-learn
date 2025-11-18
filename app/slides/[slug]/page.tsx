import { notFound } from 'next/navigation'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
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

  // Read frontmatter from MDX file
  let slideImage: string | undefined
  try {
    const slidesDirectory = path.join(process.cwd(), 'slides')
    const fullPath = path.join(slidesDirectory, `${slug}.mdx`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data } = matter(fileContents)

    // If image is specified in frontmatter, prefix with /images/
    if (data.image) {
      slideImage = `/images/${data.image}`
    }
  } catch (error) {
    console.error(`Failed to read frontmatter for slide: ${slug}`, error)
  }

  // Dynamic import of MDX file (from cleaned directory)
  let SlideContent
  try {
    const module = await import(`@/slides-clean/${slug}.mdx`)
    SlideContent = module.default
  } catch (error) {
    console.error(`Failed to load slide: ${slug}`, error)
    notFound()
  }

  return (
    <>
      <PresentationMode />
      <SlideViewer imageSrc={slideImage}>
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
