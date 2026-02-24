import Image from 'next/image'
import Link from 'next/link'

type BreadcrumbItem = {
    label: string
    href?: string
}

interface BannerProps {
    extraText?: string
    title?: string
    description?: string
    breadcrumb?: BreadcrumbItem[]
    imageSrc: string
    imageAlt: string
    backgroundColorClass?: string
    className?: string;
}

export function Banner({
    extraText,
    title,
    description,
    breadcrumb,
    imageSrc,
    imageAlt,
    backgroundColorClass = 'bg-[#D8F4F7]',
    className
}: BannerProps) {
    return (
        <section className={`${backgroundColorClass} py-10 md:py-16 ${className}`}>
            <div className="container mx-auto px-4">
                {breadcrumb && breadcrumb.length > 0 && (
                    <nav
                        aria-label="Fil d’Ariane"
                        className="font-semibold mb-6 text-[18px] md:text-[18px] text-black"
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

                <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="md:w-3/5">
                        {extraText && (
                            //line-height-relaxed
                            <p className="text-[32px] md:text-[42px] lg:text-[70px] font-bold leading-[1.2]">
                                {(() => {
                                    const words = extraText.split(/\s+/).filter(w => w.length > 0);
                                    const part1 = words.slice(0, 2).join(' ');
                                    const part2 = words.slice(2, 5).join(' ');
                                    const part3 = words.slice(5).join(' ');

                                    return (
                                        <>
                                            <span className="text-gray-500 block">{part1}</span>
                                            <span className="text-[#FF7300] block">{part2}</span>
                                            <span className="text-black block">{part3}</span>
                                        </>
                                    );
                                })()}
                            </p>
                        )}
                        <h1 className="text-[32px] md:text-[42px] lg:text-[74px] font-bold text-[#046F86] leading-tight mb-4">
                            {title}
                        </h1>
                        <p className="text-sm md:text-base lg:text-[30px] text-black leading-relaxed">
                            {description}
                        </p>
                    </div>

                    <div className="md:w-2/5 flex items-center justify-center">
                        <div className="relative w-64 h-64 md:w-94 md:h-94 flex items-center justify-center">
                            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                                <div
                                    className="absolute top-0 left-0 w-full h-1/2 rounded-t-full border-t-[20px] border-l-[20px] border-r-[20px] border-[#FF7300E5]">
                                </div>
                            </div>
                            <div
                                className="absolute inset-3 md:inset-4 rounded-full bg-white overflow-hidden flex items-center justify-center">
                                <div className="relative w-full h-full">

                                    <div className="absolute  left-0 right-0 h-1/2 z-10 pointer-events-none">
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


