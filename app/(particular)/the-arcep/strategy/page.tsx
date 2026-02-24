import { Banner } from "@/components/banners/Banner";
import GrandsChantiersSection from "@/components/pages/the-arcep/strategy/GrandsChantiersSection";
import PlanStrategiqueSection from "@/components/pages/the-arcep/strategy/PlanStrategiqueSection";
import PolitiqueQualiteSection from "@/components/pages/the-arcep/strategy/PolitiqueQualiteSection";


export default function StrategyPage() {
    return (
        <main>
            <Banner
                title="Strategie de l'ARCEP"
                description="Explorez la maniere dont l'ARCEP prepare l'avenir du secteur numerique. Notre plan strategique, les grands chantiers sur trois ans et notre politique qualite posent les bases d'une action coherente, transparente et tournee vers l'impact."
                imageSrc="/images/eclipse1.png"
                imageAlt=""
                breadcrumb={[
                    {
                        label: "Accueil",
                        href: "/"
                    },
                    {
                        label: "l'Arcep"
                    },
                    {
                        label: "Strategie"
                    }
                ]} />

            <PlanStrategiqueSection />
            <GrandsChantiersSection />
            <PolitiqueQualiteSection />
        </main>
    )
}
