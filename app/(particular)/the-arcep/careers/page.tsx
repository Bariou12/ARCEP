"use client";

import {Banner} from "@/components/banners/Banner";
import OffresEmploiSection from "@/components/pages/the-arcep/careers/OffresEmploiSection";
import CandidatureSpontaneeSection from "@/components/pages/the-arcep/careers/CandidatureSpontaneeSection";


export default function CareersPage() {
    return (
        <main>
            <Banner
                title="Carrieres"
                description="Envie de vous inserer dans l'elan dynamique de nos equipes? Rejoignez-nous dans les metiers de la regulation des communications electroniques et des postes. Retrouvez ici les offres d'emploi ainsi que les avis de vacance de poste."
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
                        label: "Carrieres"
                    }
                ]}/>

            <OffresEmploiSection />
            <CandidatureSpontaneeSection />
        </main>
    )
}
