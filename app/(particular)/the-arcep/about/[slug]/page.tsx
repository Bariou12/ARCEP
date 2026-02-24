import { MEMBRES_DATA } from "@/constants/members";
import { notFound } from "next/navigation";
import MemberProfileLayout from "@/components/pages/the-arcep/presentation/MemberProfileLayout";
import FooterWaveColor from "@/components/ui/FooterWaveColor";
import { FooterProvider } from "@/components/providers/FooterProvider";

interface MemberPageProps {
    params: Promise<{ slug: string }>;
}

export default async function MemberPage({ params }: MemberPageProps) {
    const { slug } = await params;
    const member = MEMBRES_DATA.find((m) => m.slug === slug);

    if (!member) {
        notFound();
    }

    return (
        <>
            <MemberProfileLayout
                member={member}
                basePath="/the-arcep/about"
            />
            <FooterWaveColor color="#E9F4F6"/>
        </>
    );
}

export async function generateStaticParams() {
    return MEMBRES_DATA.map((member) => ({
        slug: member.slug,
    }));
}
