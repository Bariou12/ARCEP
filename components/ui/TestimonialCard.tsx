import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Quote } from 'lucide-react'

interface TestimonialCardProps {
  name: string
  role: string
  content: string
  avatar?: string
  tags?: string
  rating?: number
}

export default function TestimonialCard({
  name,
  role,
  content,
  avatar,
  tags,
  rating = 5
}: TestimonialCardProps) {
  return (
    <Card className="relative h-full border-none transition-all duration-300 hover:-translate-y-1">
      {/* Icône guillemet */}
      <div className="absolute top-0 left-0 flex h-14 w-14 items-center justify-center rounded-md bg-[#FF6B35] text-white transition-transform duration-300 group-hover:scale-110">
        <Quote className="h-6 w-6" />
      </div>

      <CardContent className="p-6 group">
        <div className="flex gap-4 transition-all duration-300 group-hover:gap-6">
          {/* Avatar */}
          <Avatar className="h-[30vh] w-[16vw] rounded-md transition-all duration-300 group-hover:scale-105">
            <AvatarImage src={avatar} alt={name} className="transition-transform duration-300 group-hover:scale-110" />
            <AvatarFallback className="rounded-md bg-primary/10 text-primary font-medium">
              {name.charAt(0)}
            </AvatarFallback>
          </Avatar>

          {/* Contenu */}
          <div className="flex flex-col items-start justify-center">
            <p className="text-lg md:text-3xl font-medium font-karla text-primary transition-all duration-300 group-hover:text-primary/90">
              {content}
            </p>

            {/* Infos */}
            <div className="mt-4 gap-2 flex flex-row items-center justify-center transition-all duration-300 group-hover:translate-x-2">
              <p className="text-[10px] md:text-lg font-bold text-primary">
                {name}
              </p>
              <p className="text-[8px] md:text-lg text-[#767676]">
                | {role}
              </p>
            </div>
            {/* Tags */}
            {tags && (
              <div className="mt-2 flex flex-wrap gap-1 transition-all duration-300 group-hover:translate-y-1">
                {tags.split(',').map((tag, i) => (
                  <span
                    key={i}
                    className="bg-primary/10 hover:bg-primary/20 text-primary text-xs px-2 py-1 rounded-full transition-colors duration-300"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
