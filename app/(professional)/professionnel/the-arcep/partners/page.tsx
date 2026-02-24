import { Banner } from "@/components/banners/Banner";
import PartenairesListSection from "@/components/pages/the-arcep/partners/PartenairesListSection";


export default function PartnersPage(){
    return (
        <main>
            <Banner
             title="Partenaires"
             description="L'ARCEP s'appuie sur un large reseau de partenaires institutionnels, techniques et strategiques pour renforcer l'efficacite de ses missions de regulation. Ces collaborations, etablies aux niveaux national, regional et international, permettent de partager les meilleures pratiques, d'harmoniser les cadres reglementaires, d'accompagner l'innovation et de soutenir le developpement du secteur numerique au Togo."
             imageSrc="/images/eclipse20.png"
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
                    label: "Partenaires"
                }
            ]} />

            <PartenairesListSection />
        </main>
    )
}
