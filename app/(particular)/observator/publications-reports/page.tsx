import { SecondBanner } from "@/components/banners/SecondBanner";
import {
    PublicationsTabsSection,
    GuidesSection,
    RegulateurSection
} from "@/components/pages/observator/publications-reports";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function PublicationReportPage() {

    return (
        <main>
            <SecondBanner
                title="Publications & Rapports"
                description="Accédez aux rapports officiels, études sectorielles et documents de référence publiés par l'ARCEP Togo."
                imageSrc="/images/observator.png"
                breadcrumb={[
                    {
                        label: "Accueil",
                        href: "/"
                    },
                    {
                        label: "Observatoire"
                    },
                    {
                        label: "Publications & Rapports"
                    }
                ]}
            />
            <PublicationsTabsSection />

            <GuidesSection />

            <RegulateurSection />
            <FooterWaveColor color="#D6F1F3" />
        </main>
    );
}