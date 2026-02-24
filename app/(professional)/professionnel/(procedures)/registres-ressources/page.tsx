import { SecondBanner } from "@/components/banners/SecondBanner";
import { ElectronicCommunicationsRegistry } from "@/components/pages/registres-ressources/ElectronicCommunicationsRegistry";
import { ReportsStatistics } from "@/components/pages/registres-ressources/ReportsStatistics";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function RegistresRessourcesPage() {
    return (
        <main>
            <SecondBanner
                title="Registres & Ressources"
                description="Accédez en toute clarté aux Registres Officiels des Communications Électroniques et des Services Postaux. Explorez la Richesse de nos Données Ouvertes (Open Data), et Consultez l'intégralité des Rapports Techniques et Statistiques Clés qui éclairent l'évolution et la performance du secteur."
                imageSrc="/images/axe1.jpg"
            />

            <ElectronicCommunicationsRegistry />

            <ReportsStatistics />
            <FooterWaveColor color="#ffffff" />
        </main>
    );
}
