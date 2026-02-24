import RegulatorEyeHero from "@/components/pages/information/regulator-eye/RegulatorEyeHero";
import TransparencySection from "@/components/pages/information/regulator-eye/TransparencySection";
import AnalysisSection from "@/components/pages/information/regulator-eye/AnalysisSection";
import BenefitsSection from "@/components/pages/information/regulator-eye/BenefitsSection";
import EditionsGrid from "@/components/pages/information/regulator-eye/EditionsGrid";
import NewsletterSection from "@/components/pages/information/regulator-eye/NewsletterSection";

export default function RegulatorEyePage() {
    return (
        <main>
            <RegulatorEyeHero />
            <TransparencySection />
            <AnalysisSection />
            <BenefitsSection />
            <EditionsGrid />
            <NewsletterSection />
        </main>
    );
}
