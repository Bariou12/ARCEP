import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServiceRequestCardProps {
    title: string;
    downloadUrl?: string;
}

export default function ServiceRequestCard({
    title,
    downloadUrl = "#"
}: ServiceRequestCardProps) {
    return (
        <div className="bg-[#E0F7FA] rounded-xl p-6 flex flex-col h-full relative group hover:bg-[#D1F0F4] transition-colors">
            <div className="flex-grow flex flex-col items-center text-center mb-4">
                {/* Document Icon Placeholder */}
                <div className="rounded-sm mb-4 flex items-center justify-center">
                    <img src="/images/fichier.png" alt="" />
                </div>

                <h3 className="text-[#004E5F] font-bold text-sm leading-tight uppercase">
                    {title}
                </h3>
            </div>

            <div className="flex justify-between items-center mt-auto border-t border-[#00667E]/10 pt-4 w-full">
                <span className="text-[10px] text-[#00667E] font-medium">Télécharger le formulaire</span>
                <Button
                    size="icon"
                    className="w-8 h-8 bg-[#00667E] hover:bg-[#004E5F] text-white rounded-md"
                >
                    <Download className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
}
