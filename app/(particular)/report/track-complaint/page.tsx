import {Banner} from "@/components/banners/Banner";
import TrackComplaintSection from "@/components/pages/report/TrackComplaintSection";

export default function TrackComplaintPage() {
    return (
        <main>
            <Banner
                title="Je fais un suivi de mes plaintes"
                description="Permettre au consommateur de faire un suivi a partir d'un numero de plainte suivi du nom et du prenom."
                imageSrc="/images/customer-service.png"
                imageAlt="Suivi de plaintes ARCEP"
                breadcrumb={[
                    {
                        label: "Accueil",
                        href: "/"
                    },
                    {
                        label: "l'Arcep"
                    },
                    {
                        label: "Suivi de mes plaintes"
                    }
                ]}
            />

            {/* TODO: Add TrackComplaintSection component */}
            <TrackComplaintSection/>
        </main>
    )
}
