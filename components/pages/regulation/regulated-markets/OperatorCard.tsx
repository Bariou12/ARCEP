import Image from "next/image";

interface OperatorCardProps {
    logo: string;
    name: string;
    description: string;
}

export function OperatorCard({ logo, name, description }: OperatorCardProps) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center">
            <div className="h-24  relative mb-4">
                <img
                    src={logo}
                    alt={name}
                    className="object-cover rounded-lg w-full h-full"
                />
            </div>
            <h3 className="text-xl font-bold text-primary mb-3 uppercase">{name}</h3>
            <p className="text-sm text-tertiary leading-relaxed">
                {description}
            </p>
        </div>
    );
}
