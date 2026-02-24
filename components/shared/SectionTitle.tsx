import { cn } from '@/lib/utils'
import { ReactNode, CSSProperties } from 'react'

interface SectionTitleProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  subtitle?: string
  align?: 'left' | 'center' | 'right'
}

export default function SectionTitle({ children, className, style, subtitle, align = 'left' }: SectionTitleProps) {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }

  return (
    <div className={cn('mb-8', alignClass[align], className)}>
      <h2 className="text-3xl md:text-4xl font-bold text-text mb-2" style={style}>{children}</h2>
      {subtitle && <p className="text-lg text-text/70 mt-2">{subtitle}</p>}
    </div>
  )
}
