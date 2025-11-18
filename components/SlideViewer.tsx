'use client'

import { cn } from '@/lib/utils'
import Image from 'next/image'
import { useEffect, useState } from 'react'

interface SlideViewerProps {
  children: React.ReactNode
  className?: string
  imageSrc?: string
}

export function SlideViewer({ children, className, imageSrc }: SlideViewerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    // Check initial fullscreen state on mount
    setIsFullscreen(document.fullscreenElement !== null)

    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement !== null)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [])

  return (
    <div className={cn(
      "flex items-center justify-center bg-gray-900",
      isFullscreen ? "h-screen w-screen p-10" : "min-h-screen p-4"
    )}>
      <div
        className={cn(
          'w-full bg-white rounded-lg shadow-2xl overflow-auto',
          'aspect-[16/9]',
          isFullscreen ? 'max-w-none h-full' : 'max-w-7xl',
          className
        )}
      >
        <div className="h-full flex">
          <div
            className={cn(
              'slide-content max-w-none overflow-auto',
              isFullscreen ? 'slide-content-fullscreen p-16' : 'p-16',
              imageSrc ? 'w-[65%]' : 'w-full'
            )}
          >
            {children}
          </div>
          {imageSrc && (
            <div className={cn(
              "p-8 flex items-center justify-center",
              imageSrc ? 'w-[35%]' : 'hidden'
            )}>
              <div className={cn(
                "relative aspect-square w-full",
                isFullscreen ? "max-w-xl" : "max-w-md"
              )}>
                <Image
                  src={imageSrc}
                  alt="Slide visual aid"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
