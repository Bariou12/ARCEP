import Image from 'next/image'
import type { MediaItem } from '@/types/wordpress'
import { getImageProps } from '@/lib/wordpress/utils'

interface WPImageProps {
    image: MediaItem | undefined | null
    priority?: boolean
    className?: string
    sizes?: string
    fill?: boolean
}

export function WPImage({
    image,
    priority = false,
    className = '',
    sizes,
    fill = false
}: WPImageProps) {
    const imageProps = getImageProps(image)

    if (!imageProps) {
        return (
            <div className={`bg-gray-200 ${className}`} aria-label="Image non disponible" />
        )
    }

    if (fill) {
        return (
            <Image
                src={imageProps.src}
                alt={imageProps.alt}
                fill
                className={className}
                sizes={sizes}
                priority={priority}
            />
        )
    }

    return (
        <Image
            src={imageProps.src}
            alt={imageProps.alt}
            width={imageProps.width}
            height={imageProps.height}
            className={className}
            sizes={sizes}
            priority={priority}
        />
    )
}
