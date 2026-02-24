import {Banner} from "@/components/banners/Banner";
import MissionsSection from "@/components/pages/the-arcep/presentation/MissionsSection";
import HistoriqueVisionSection from "@/components/pages/the-arcep/presentation/HistoriqueVisionSection";
import OrganigrammeSection from "@/components/pages/the-arcep/presentation/OrganigrammeSection";
import OrganigrammeGraphSection from "@/components/pages/the-arcep/presentation/OrganigrammeGraphSection";


export default function AboutPage() {
    return (
        <main>
            <Banner
                title="Presentation de l'Arcep"
                description="Plonger au coeur de l'ARCEP et de la philosophie qui guide son action, decouvrez ce qui le structure et donne sens a son engagement public"
                imageSrc="/images/eclipse.png"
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
                        label: "Presentation"
                    }
                ]}/>

            {/* Missions Section */}
            <MissionsSection/>

            {/* Historique & Vision Section */}
            <HistoriqueVisionSection/>

            {/* Organigramme Section */}
            <OrganigrammeSection/>

            {/*Organigramme Graph Section*/}
            <OrganigrammeGraphSection/>
        </main>
    )
}
