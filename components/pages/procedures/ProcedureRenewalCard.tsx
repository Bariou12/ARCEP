import Image from "next/image";

interface ProcedureRenewalCardProps {
    title: string;
    description: string;
    imageSrc: string;
}

export default function ProcedureRenewalCard({
    title,
    description,
    imageSrc
}: ProcedureRenewalCardProps) {
    return (
        <div className="bg-[#EBF7FB] rounded-2xl p-10 flex flex-col items-center text-center shadow-sm h-full group transition-all hover:bg-[#E3F2F6]">
            <h3 className="text-[#004E5F] text-xl font-black mb-8">
                {title}
            </h3>
            <div className="relative w-full max-w-[240px] aspect-square mb-10 transform transition-transform group-hover:scale-105">
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className="object-contain"
                />
            </div>
            <div className="text-[#004E5F]/90 text-[14px] leading-relaxed font-semibold max-w-[320px]">
                {description}
            </div>
        </div>
    );
}
