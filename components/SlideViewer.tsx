import { cn } from '@/lib/utils'

interface SlideViewerProps {
  children: React.ReactNode
  className?: string
}

export function SlideViewer({ children, className }: SlideViewerProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      <div
        className={cn(
          'w-full max-w-7xl bg-white rounded-lg shadow-2xl overflow-auto',
          'aspect-[16/9]',
          className
        )}
      >
        <div className="slide-content max-w-none p-16 h-full overflow-auto">
          {children}
        </div>
      </div>
    </div>
  )
}
