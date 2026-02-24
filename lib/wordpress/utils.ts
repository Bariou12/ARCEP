import type { MediaItem } from '@/types/wordpress'

/**
 * Extrait le domaine de l'URL de l'API WordPress
 */
export function getWordPressDomain(): string {
    const apiUrl = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || ''
    try {
        const url = new URL(apiUrl)
        return url.origin
    } catch {
        return ''
    }
}

/**
 * Convertit une URL relative WordPress en URL absolue
 */
export function getAbsoluteUrl(path: string): string {
    if (!path) return ''
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path
    }
    const domain = getWordPressDomain()
    return `${domain}${path.startsWith('/') ? '' : '/'}${path}`
}

/**
 * Prépare les props d'image pour le composant Next.js Image
 */
export function getImageProps(image: MediaItem | undefined | null) {
    if (!image) {
        return null
    }

    return {
        src: image.sourceUrl,
        alt: image.altText || image.title || '',
        width: image.mediaDetails?.width || 1200,
        height: image.mediaDetails?.height || 630,
    }
}

/**
 * Nettoie le HTML WordPress pour l'affichage
 */
export function sanitizeHtml(html: string): string {
    // Supprime les styles inline WordPress
    return html.replace(/style="[^"]*"/g, '')
}

/**
 * Extrait le texte brut d'un excerpt WordPress
 */
export function stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '').trim()
}

/**
 * Formate une date WordPress
 */
export function formatDate(dateString: string, locale: string = 'fr-FR'): string {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }).format(date)
}

/**
 * Calcule le temps de lecture estimé
 */
export function getReadingTime(content: string): number {
    const wordsPerMinute = 200
    const words = content.split(/\s+/).length
    return Math.ceil(words / wordsPerMinute)
}
