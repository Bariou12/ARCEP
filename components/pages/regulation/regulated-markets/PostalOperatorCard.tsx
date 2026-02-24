import { Globe } from "lucide-react";

interface PostalOperatorCardProps {
    name: string;
    description: string;
}

export function PostalOperatorCard({ name, description }: PostalOperatorCardProps) {
    return (
        <div className="relative overflow-hidden rounded-lg shadow-sm border border-gray-100 group h-full">
            
            <div className="relative p-8 flex flex-col items-center text-center h-full bg-white/90 backdrop-blur-sm">
                <div className="bg-[url('/images/ope.jpg')] bg-cover bg-center p-4 rounded-lg mb-6 w-[390.8px] h-64 text-center flex items-center justify-center">
                    <Globe className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-4">{name}</h3>
                <p className="text-sm text-tertiary leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    );
}
