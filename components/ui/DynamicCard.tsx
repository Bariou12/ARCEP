'use client'

import Image from 'next/image'
import { useState } from 'react'

interface DynamicCardProps {
  image: string
  backgroundColor: string
  badge: string
  description: string
  descriptionColor: string
}

export default function DynamicCard({
  image,
  backgroundColor,
  badge,
  description,
  descriptionColor,
}: DynamicCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <div
      className="
        flex w-full flex-col items-center
        gap-6 rounded-[32px]
        p-4 md:p-6 h-full
      "
      style={{ backgroundColor }}
    >
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden rounded-[24px] bg-white p-4">
        {!imageError ? (
          <Image
            src={image}
            alt={badge}
            fill
            className="object-contain p-6"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-gray-400">
            Image non disponible
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex w-full flex-col gap-3 px-2 flex-1">
        {/* Badge / Title */}
        <div
          className="w-full text-left font-bold text-sm md:text-lg leading-snug font-['Karla']"
          style={{ color: descriptionColor === '#FFF' ? '#FFF' : '#374151' }}
        >
          {badge}
        </div>

        {/* Description */}
        <p
          className="font-['Karla'] text-[11px] md:text-sm font-normal leading-relaxed opacity-90 flex-1"
          style={{ color: descriptionColor }}
        >
          {description}
        </p>
      </div>
    </div>
  )
}
