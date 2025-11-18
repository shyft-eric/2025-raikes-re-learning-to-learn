import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { SlideMetadata, SlideNavigation } from '@/types/slides'

const slidesDirectory = path.join(process.cwd(), 'slides')

export function getAllSlides(): SlideMetadata[] {
  // Get all .mdx files from slides directory
  const fileNames = fs.readdirSync(slidesDirectory)
  const mdxFiles = fileNames.filter((fileName) => fileName.endsWith('.mdx'))

  const slides = mdxFiles.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, '')
    const fullPath = path.join(slidesDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data } = matter(fileContents)

    return {
      slug,
      title: data.title || slug,
      order: data.order || 999,
    } as SlideMetadata
  })

  // Sort slides by order
  return slides.sort((a, b) => a.order - b.order)
}

export const slides = getAllSlides()

export type SlideSlug = string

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
