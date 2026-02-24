import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { ReactNode } from 'react'

interface IconCardProps {
  icon: ReactNode
  title: string
  description: string
  href?: string
}

export default function IconCard({ icon, title, description, href }: IconCardProps) {
  const CardWrapper = href ? 'a' : 'div'
  
  return (
    <Card className="hover:shadow-lg transition-shadow h-full">
      <CardHeader>
        <div className="mb-4">{icon}</div>
        <h3 className="text-xl font-semibold text-text">{title}</h3>
      </CardHeader>
      <CardContent>
        <p className="text-text/70">{description}</p>
      </CardContent>
    </Card>
  )
}
