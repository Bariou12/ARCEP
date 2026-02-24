import { SecondBanner } from "@/components/banners/SecondBanner";
import LegalFrameworkSection from "@/components/pages/information/sanction-procedures/LegalFrameworkSection";
import RecentSanctionsSection from "@/components/pages/information/sanction-procedures/RecentSanctionsSection";
import SanctionProcessSection from "@/components/pages/information/sanction-procedures/SanctionProcessSection";

export default function SanctionProceduresPage() {
    return (
        <main>
            <SecondBanner
                title="Procédure de sanction"
                description="Decouvrez les mecanismes de controle et les sanctions appliquees aux operateurs pour garantir la conformite reglementaire et la protection des consommateurs."
                imageSrc="/images/sanction-background.png"
                breadcrumb={[
                    {
                        label: "Accueil",
                        href: "/"
                    },
                    {
                        label: "Regulation"
                    },
                    {
                        label: "Procedure de sanction"
                    }
                ]}
            />

            <LegalFrameworkSection/>
            <RecentSanctionsSection/>
            <SanctionProcessSection/>
        </main>
    );
}
