// Types pour les sections de la landing page

export interface Article {
  id: string
  title: string
  excerpt: string
  image: string
  category: string
  date: string
  slug: string
}

export interface QuickAccessItem {
  id: string
  title: string
  description: string
  icon: string
  href: string
}

export interface Statistic {
  id: string
  value: string
  label: string
  suffix?: string
}

export interface Resource {
  id: string
  title: string
  description: string
  icon: string
  color: string
  href: string
}

export interface NewsItem {
  id: string
  title: string
  excerpt: string
  date: string
  category: string
  slug: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  avatar?: string
  rating?: number
}

export interface NetworkTestResult {
  download: number
  upload: number
  ping: number
  provider: string
}
