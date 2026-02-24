"use client"

import SurveyFormSection from "@/components/pages/information/survey-satisfaction/SurveyFormSection";
import PreviousResultsSection from "@/components/pages/information/survey-satisfaction/PreviousResultsSection";
import ImpactSection from "@/components/pages/information/survey-satisfaction/ImpactSection";
import { SecondBanner } from "@/components/banners/SecondBanner";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function SurveySatisfactionPage() {
    return (
        <main>
            <SecondBanner
                title="Enquêtes & Satisfaction"
                description="Votre avis compte pour améliorer la qualité des services"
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
            <SurveyFormSection />
            <PreviousResultsSection />
            <ImpactSection />
            <FooterWaveColor color="#D3E9EE" />
        </main>
    );
}
