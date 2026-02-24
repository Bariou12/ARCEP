import { ReactNode } from 'react';

interface PresentationSectionHeaderProps {
    title: string;
    icon?: ReactNode;
    iconBgColor?: string;
}

export default function PresentationSectionHeader({
    title,
    icon,
    iconBgColor = "#046F86"
}: PresentationSectionHeaderProps) {
    return (
        <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
                <div
                    className="w-12 h-12 md:w-20 md:h-20 rounded-lg flex items-center justify-center text-white text-xl font-bold p-[15px]"
                    style={{ backgroundColor: iconBgColor }}
                >
                    {icon}
                </div>
                <h2 className="text-xl md:text-4xl font-bold text-[#046F86]">{title}</h2>
            </div>
        </div>
    );
}
