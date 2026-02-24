import Link from 'next/link'

type BreadcrumbItem = {
    label: string
    href?: string
}

interface FullWidthBannerProps {
    title: string
    description: string
    breadcrumb?: BreadcrumbItem[]
    backgroundImage: string
    gradientOverlay?: string
}

export function FullWidthBanner({
    title,
    description,
    breadcrumb,
    backgroundImage,
    gradientOverlay = 'linear-gradient(270deg, rgba(0, 102, 126, 0.00) 0%, rgba(0, 102, 126, 0.82) 39.69%, #00667E 62.52%, #00667E 100%)'
}: FullWidthBannerProps) {
    return (
        <section
            className="relative min-h-[55vh] flex items-center overflow-hidden"
            style={{
                backgroundImage: `${gradientOverlay}, url(${backgroundImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}
        >
            <div className="container mx-auto px-4 relative z-10 py-16 md:py-24">
                {breadcrumb && breadcrumb.length > 0 && (
                    <nav
                        aria-label="Fil d'Ariane"
                        className="font-medium mb-6 text-xs md:text-lg text-white/90"
                    >
                        {breadcrumb.map((item, index) => (
                            <span key={`${item.label}-${index}`}>
                                {item.href ? (
                                    <Link
                                        href={item.href}
                                        className="hover:underline hover:text-white"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span>{item.label}</span>
                                )}
                                {index < breadcrumb.length - 1 && (
                                    <span className="mx-1">{'>'}</span>
                                )}
                            </span>
                        ))}
                    </nav>
                )}

                <div className="max-w-3xl">
                    <h1 className="text-2xl md:text-5xl font-bold text-white leading-tight mb-6">
                        {title}
                    </h1>
                    <p className="text-sm md:text-lg text-white/95 leading-relaxed">
                        {description}
                    </p>
                </div>
            </div>
        </section>
    )
}
