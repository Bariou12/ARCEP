import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";

interface OnlineRequestCardProps {
    title: string;
    validity?: string;
    href: string;
    category?: 'telecom' | 'postal';
}

export default function OnlineRequestCard({
    title,
    validity = "Validité : 10 ans",
    href,
    category = 'telecom'
}: OnlineRequestCardProps) {
    return (
        <div className="bg-[#E0F7FA] rounded-xl p-6 flex flex-col h-full hover:shadow-md transition-shadow">
            <div className="mb-4">
                <div className="w-10 h-10 rounded-full bg-[#FF7300] flex items-center justify-center text-white">
                    <BadgeCheck className="w-5 h-5" />
                </div>
            </div>

            <h3 className="text-[#004E5F] font-bold text-lg mb-2 flex-grow">
                {title}
            </h3>

            <div className="text-sm text-[#00667E] mb-6">
                {validity}
            </div>

            <Link
                href={href}
                className="inline-flex items-center justify-center px-4 py-2 bg-[#00667E] text-white rounded-md text-sm font-medium hover:bg-[#004E5F] transition-colors self-start"
            >
                Faire une demande
            </Link>
        </div>
    );
}
