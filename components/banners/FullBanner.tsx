import Link from 'next/link'

type BreadcrumbItem = {
    label: string
    href?: string
}

interface FullBannerProps {
    title: string
    description: string
    breadcrumb?: BreadcrumbItem[]
}

export function FullBanner({
    title,
    description,
    breadcrumb,
}: FullBannerProps) {
    return (
        <section
            className="relative  flex items-center overflow-hidden bg-[#E9F8FB]"
            style={{
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}
        >
            <div className="container mx-auto px-4 relative z-10 py-16 md:pb-42">
                {breadcrumb && breadcrumb.length > 0 && (
                    <nav
                        aria-label="Fil d'Ariane"
                        className="font-medium mb-6 text-[16px] text-black"
                    >
                        {breadcrumb.map((item, index) => (
                            <span key={`${item.label}-${index}`}>
                                {item.href ? (
                                    <Link
                                        href={item.href}
                                        className="hover:underline hover:text-primary"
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

                <div className=" items-center flex flex-col max-w-5xl mx-auto">
                    <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-primary text-center leading-tight mb-8">
                        {title}
                    </h1>
                    <p className="text-sm md:text-lg lg:text-xl text-black leading-relaxed text-center">
                        {description}
                    </p>
                </div>
            </div>
        </section>
    )
}
