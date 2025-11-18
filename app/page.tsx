import Link from 'next/link'
import { getAllSlides } from '@/lib/slides'

export default function Home() {
  // Get the first slide dynamically based on order
  const slides = getAllSlides()
  const firstSlide = slides[0]
  const firstSlideHref = firstSlide ? `/slides/${firstSlide.slug}` : '/slides'

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <main className="max-w-2xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Re-Learning to Learn
        </h1>
        <p className="text-2xl text-gray-700 mb-4">
          Programming in the Age of AI
        </p>
        <p className="text-lg text-gray-600 mb-12 max-w-xl mx-auto">
          A short presentation exploring how to use AI tools effectively as learning aids
          while building fundamental programming skills.
        </p>
        <Link
          href={firstSlideHref}
          className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
        >
          Start Presentation
        </Link>
        <div className="mt-12 text-sm text-gray-500">
          <p>Navigate with arrow keys or on-screen buttons</p>
          <p>Press F11 or F for fullscreen mode</p>
        </div>
      </main>
    </div>
  )
}
