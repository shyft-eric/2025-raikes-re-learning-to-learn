'use client'

import { useFullscreen } from '@/hooks/useFullscreen'
import { useHotkeys } from 'react-hotkeys-hook'

export function PresentationMode() {
  const { isFullscreen, toggleFullscreen } = useFullscreen()

  // F11 and F keys toggle fullscreen
  useHotkeys('f11, f', (e) => {
    e.preventDefault()
    toggleFullscreen()
  }, [toggleFullscreen])

  // Escape exits fullscreen
  useHotkeys('escape', () => {
    if (isFullscreen && document.fullscreenElement) {
      document.exitFullscreen()
    }
  }, [isFullscreen])

  return (
    <button
      onClick={toggleFullscreen}
      className="fixed top-8 right-8 px-4 py-2 rounded bg-gray-800 text-white shadow-lg hover:bg-gray-700 transition-colors text-sm font-medium"
      aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      title={isFullscreen ? 'Exit fullscreen (Esc or F11)' : 'Enter fullscreen (F11 or F)'}
    >
      {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
    </button>
  )
}
