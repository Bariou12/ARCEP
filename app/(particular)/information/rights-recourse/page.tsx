import { SecondBanner } from "@/components/banners/SecondBanner";
import FundamentalRightsSection from "@/components/pages/information/rights-recourse/FundamentalRightsSection";
import RecourseProcessSection from "@/components/pages/information/rights-recourse/RecourseProcessSection";
import UsefulDocumentsSection from "@/components/pages/information/rights-recourse/UsefulDocumentsSection";
import ProblemReportSection from "@/components/pages/information/rights-recourse/ProblemReportSection";

export default function RightsRecoursePage() {
    return (
        <main>
            <SecondBanner
                title="Droits & Recours"
                description="Connaître vos droits en tant que consommateur et les recours disponibles"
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
                        label: "Marchés détaillés"
                    }
                ]}
            />

            <FundamentalRightsSection />
            <RecourseProcessSection />
            <UsefulDocumentsSection />
            <ProblemReportSection />
        </main>
    );
}
