import { 
    LicenceConditions, 
} from "@/components/pages/telecommunications/LicenceConditions";
import { ReferenceDocuments } from "@/components/pages/telecommunications/ReferenceDocuments";
import { RegulatedServices } from "@/components/pages/telecommunications/RegulatedServices";
import { RegulatoryObligations } from "@/components/pages/telecommunications/RegulatoryObligations";
import { SecondBanner } from "@/components/banners/SecondBanner";

export default function TelecommunicationsPage() {
    return (
        <main>
            <SecondBanner
                title="Télécommunications"
                description="Les informations réglementaires sont essentielles pour les acteurs des télécommunications au Togo. Elles garantissent la conformité aux lois et assurent un marché équitable. Il est crucial que les entreprises soient informées des exigences légales et des normes nécessaires pour fonctionner efficacement."
                imageSrc="/images/axe1.jpg"
            />

            <LicenceConditions />

            <RegulatoryObligations />

            <RegulatedServices />

            <ReferenceDocuments />
        </main>
    );
}
