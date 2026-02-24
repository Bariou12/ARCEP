import { 
    PostalSectorPresentation, 
} from "@/components/pages/services-postaux/PostalSectorPresentation";
import { AuthorizationProcess } from "@/components/pages/services-postaux/AuthorizationProcess";
import { AuthorizedOperators } from "@/components/pages/services-postaux/AuthorizedOperators";
import { SectorReports } from "@/components/pages/services-postaux/SectorReports";
import { SecondBanner } from "@/components/banners/SecondBanner";

export default function ServicesPostalPage() {
    return (
        <main>
            <SecondBanner
                title="Services Postaux"
                description="Annuaire complet des opérateurs, procédures d'autorisation détaillées et rapports sectoriels approfondis, offrant une vue d'ensemble exhaustive des acteurs clés et des réglementations en vigueur dans le secteur."
                imageSrc="/images/axe2.jpg"
            />

            <PostalSectorPresentation />

            <AuthorizedOperators />

            <AuthorizationProcess />

            <SectorReports />
        </main>
    );
}
