import Image from "next/image";
import Link from "next/link";

interface BreadcrumbItem {
    label: string;
    href: string;
}

interface ProcedureDetailHeaderProps {
    breadcrumb: BreadcrumbItem[];
    title: string;
    subtitle?: string;
    description: string;
    imageSrc: string;
}

export default function ProcedureDetailHeader({
    breadcrumb,
    title,
    subtitle,
    description,
    imageSrc
}: ProcedureDetailHeaderProps) {
    return (
        <section className="bg-[#E0F7FA] pt-8 md:pt-12 pb-20 px-4 relative overflow-hidden px-6">
            <div className="container mx-auto">
                {/* Breadcrumb */}
                <nav className="flex items-center space-x-2 text-xs font-bold text-[#004E5F] mb-12 uppercase tracking-wider">
                    {breadcrumb.map((item, index) => (
                        <div key={index} className="flex items-center">
                            {index > 0 && <span className="mx-2">&gt;</span>}
                            <Link href={item.href} className="hover:underline">
                                {item.label}
                            </Link>
                        </div>
                    ))}
                </nav>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black text-[#004E5F] mb-4 leading-tight">
                            {title}
                            {subtitle && (
                                <>
                                    <br />
                                    <span className="text-[#FF7300]">{subtitle}</span>
                                </>
                            )}
                        </h1>
                        <p className="mt-8 text-[#004E5F] max-w-xl text-sm md:text-base font-medium leading-relaxed">
                            {description}
                        </p>
                    </div>

                    <div className="relative flex justify-center lg:justify-end">
                        {/* The Orange Arc */}
                        <div className="relative w-42 h-42 md:w-94 md:h-94 flex items-center justify-center">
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
    );
}
