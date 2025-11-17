export interface SlideMetadata {
  slug: string
  title: string
  order: number
}

export interface SlideNavigation {
  current: SlideMetadata
  previous: SlideMetadata | null
  next: SlideMetadata | null
  index: number
  total: number
}

export interface SlideProps {
  params: Promise<{ slug: string }>
}
