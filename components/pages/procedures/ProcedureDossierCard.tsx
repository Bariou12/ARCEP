interface ProcedureDossierCardProps {
    number: number;
    title: string;
    items: string[];
}

export default function ProcedureDossierCard({
    number,
    title,
    items
}: ProcedureDossierCardProps) {
    return (
        <div className="bg-white rounded-xl p-8 shadow-sm h-full flex flex-col border border-gray-100/80 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-full bg-[#E0F7FA] text-[#00A5D4] flex items-center justify-center font-black text-lg mb-6">
                {number}
            </div>
            <h3 className="text-base font-black text-[#004E5F] mb-6 uppercase leading-tight min-h-[2.5rem] tracking-tight">
                {title}
            </h3>
            <ul className="space-y-4 flex-grow">
                {items.map((item, index) => (
                    <li key={index} className="text-[#004E5F] text-[13px] leading-relaxed flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#FF7300] shrink-0" />
                        <span className="opacity-90">{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
