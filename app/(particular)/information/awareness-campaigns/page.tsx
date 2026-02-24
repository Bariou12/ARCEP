import { SecondBanner } from "@/components/banners/SecondBanner";
import CampaignsListSection from "@/components/pages/information/awareness-campaigns/CampaignsListSection";
import ResourcesSection from "@/components/pages/information/awareness-campaigns/ResourcesSection";
import PastCampaignsSection from "@/components/pages/information/awareness-campaigns/PastCampaignsSection";
import ParticipateSection from "@/components/pages/information/awareness-campaigns/ParticipateSection";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function AwarenessCampaignsPage() {
    return (
        <main>
            <SecondBanner
                title="Campagnes de Sensibilisation"
                description="Nos initiatives pour protéger les consommateurs sont essentielles. Nous mettons en place des actions pour garantir leur sécurité."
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

            <CampaignsListSection />
            <ResourcesSection />
            <PastCampaignsSection />
            <ParticipateSection />
            <FooterWaveColor color="#005E77" />
        </main>
    );
}
