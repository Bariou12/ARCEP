import OverviewSection from "@/components/pages/information/service-quality/OverviewSection";
import ResultsByServiceSection from "@/components/pages/information/service-quality/ResultsByServiceSection";
import MethodologySection from "@/components/pages/information/service-quality/MethodologySection";
import ReportsSection from "@/components/pages/information/service-quality/ReportsSection";
import { SecondBanner } from "@/components/banners/SecondBanner";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function ServiceQualityPage() {
    return (
        <main>
            <SecondBanner
                title="Qualité des Services"
                description="Indicateurs de performance des opérateurs de télécommunications"
                imageSrc="/images/sanction-background.png"
                breadcrumb={[
                    {
                        label: "Accueil",
                        href: "/"
                    },
                    {
                        label: "E-Consommateurs"
                    },
                    {
                        label: "Campagnes de Sensibilisation"
                    }
                ]}
            />

            <OverviewSection />
            <ResultsByServiceSection />
            <MethodologySection />
            <ReportsSection />
            <FooterWaveColor color="white" />
        </main>
    );
}
