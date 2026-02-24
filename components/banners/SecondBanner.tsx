import Image from 'next/image'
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

interface SecondBannerProps {
    title: string
    description: string
    breadcrumb?: BreadcrumbItem[]
    imageSrc: string
    bgColor?: string
}

export function SecondBanner({
    title,
    description,
    imageSrc,
}: SecondBannerProps) {
    return (
        <section
            className="bg-[url('/images/bannier_template.png')] bg-cover bg-center bg-no-repeat"
        >
            <div className="container mx-auto px-4 relative z-10 py-16 md:py-24">
                {/* {breadcrumb && breadcrumb.length > 0 && (
                    <nav
                        aria-label="Fil d'Ariane"
                        className="font-medium mb-6 text-[16px] text-white/90"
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
                )} */}

                <div className="flex flex-col text-center items-center justify-center md:flex-row md:items-center gap-8">
                    <div className="flex-1 text-start">
                        <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
                            {title}
                        </h1>
                        <p className="text-lg md:text-xl text-white/95 leading-relaxed">
                            {description}
                        </p>
                    </div>
                    <div className="md:w-2/5 flex items-center justify-center">
                        <div className="relative w-64 h-64 md:w-94 md:h-94 flex items-center justify-center">
                            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                                <div
                                    className="absolute top-0 left-0 w-full h-1/2 rounded-t-full border-t-[24px] border-l-[24px] border-r-[24px] border-[#00A5D4]">
                                </div>
                            </div>
                            <div
                                className="absolute inset-4 md:inset-6 rounded-full bg-white overflow-hidden ">
                                <div className="relative w-full h-full">

                                    <Image
                                        src={imageSrc}
                                        alt=""
                                        fill
                                        className="object-cover rounded-full z-0"
                                        sizes="(min-width: 768px) 18rem, 15rem"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
