import { LucideIcon } from "lucide-react";

interface ProcedureConditionCardProps {
    Icon: LucideIcon;
    description: string;
}

export default function ProcedureConditionCard({
    Icon,
    description
}: ProcedureConditionCardProps) {
    return (
        <div className="bg-[#E0F7FA]/40 rounded-xl p-7 flex flex-col items-start shadow-sm border border-[#E0F7FA]/30 h-full transition-all hover:border-[#FF730040]">
            <div className="bg-[#FF7300] p-2 rounded-lg mb-5 flex items-center justify-center shadow-sm">
                <Icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-[#004E5F] text-sm leading-relaxed font-bold">
                {description}
            </p>
        </div>
    );
}
