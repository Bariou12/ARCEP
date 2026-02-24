import Image from 'next/image'
import Link from 'next/link'

type BreadcrumbItem = {
    label: string
    href?: string
}

interface RegulatorEyeBannerProps {
    breadcrumb?: BreadcrumbItem[]
    imageSrc: string
    imageAlt: string
    backgroundColorClass?: string
}

export function RegulatorEyeBanner({
                                       breadcrumb,
                                       imageSrc,
                                       imageAlt,
                                       backgroundColorClass = 'bg-[#E9F8FB]',
                                   }: RegulatorEyeBannerProps) {
    return (
        <section className={`${backgroundColorClass} py-10 md:py-16`}>
            <div className="container mx-auto px-4">
                {breadcrumb && breadcrumb.length > 0 && (
                    <nav
                        aria-label="Fil d'Ariane"
                        className="font-medium mb-6 text-[18px] md:text-[18px] text-black"
                    >
                        {breadcrumb.map((item, index) => (
                            <span key={`${item.label}-${index}`}>
                                {item.href ? (
                                    <Link
                                        href={item.href}
                                        className="hover:underline hover:text-[#046F86]"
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

                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="w-full md:w-3/5">
                        <h1 className="text-[32px] md:text-[42px] lg:text-[64px] font-bold leading-tight mb-4">
                            <span className="text-[#FF7300]">L&#39;OEil du Regulateur</span>
                            <span className="text-[#084F60]"> : La Transparence des Reseaux au Service de Votre Experience.</span>
                        </h1>
                        <p className="text-sm md:text-base lg:text-[18px] text-black leading-relaxed">
                            Decouvrez a travers L&#39;OEil du Regulateur des analyses, actualites et decryptages cles
                            sur la regulation des communications electroniques et des services postaux. Chaque edition
                            met en lumiere les actions, enjeux et perspectives du secteur, afin d&#39;informer
                            durablement
                            les consommateurs, les professionnels et les partenaires institutionnels.
                        </p>
                    </div>

                    <div className="w-full md:w-2/5 flex items-center justify-center py-[100px]">
                        <div className="relative w-94 h-94 md:w-94 md:h-94 flex items-center justify-center">
                            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                                <div
                                    className="absolute top-0 left-0 w-full h-1/2 rounded-t-full border-t-[20px] border-l-[20px] border-r-[20px] border-[#FF7300E5]">
                                </div>
                            </div>
                            <div
                                className="absolute inset-3 md:inset-4 rounded-full bg-white overflow-hidden flex items-center justify-center">
                                <div className="relative w-full h-full">

                                    <div className="absolute left-0 right-0 h-1/2 z-10 pointer-events-none">
                                        <div
                                            className="absolute top-0 left-0 w-full h-full rounded-t-full border-t-[20px] border-l-[20px] border-r-[20px] border-b-0 border-[#FF730080]"
                                        />
                                    </div>

                                    <Image
                                        src={imageSrc}
                                        alt={imageAlt}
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
