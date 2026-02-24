import { Separator } from "@/components/ui/separator";
import Link from "next/link";

interface NextPageLinkProps {
    href: string;
    label: string;
    prefix?: string;
}

export default function NextPageLink({
    href,
    label,
    prefix = "Suivant"
}: NextPageLinkProps) {
    return (
        <div className="container mx-auto">
            <Separator className="text-gray-200 mt-28" />
            <Link
                href={href}
                className="text-black flex items-center justify-end font-bold p-4 hover:text-[#046F86] transition-colors group"
            >
                <p className="text-end">
                    {prefix} <br /> {label}
                </p>
                <span className="ml-2 group-hover:translate-x-1 transition-transform">
                    →
                </span>
            </Link>
        </div>
    );
}
