import {Banner} from "@/components/banners/Banner";
import ComplaintFormSection from "@/components/pages/report/ComplaintFormSection";
import CanauxSection from "@/components/pages/report/ContactChannelsSection";
import TrackComplaintSection from "@/components/pages/report/TrackComplaintSection";

export default function ContactChannelsPage() {
    return (
        <main>
            <Banner
                className="md:py-26 py-26 md:pb-46 pb-36"
                extraText="Besoin de nous alerter ? Nous sommes là."
                imageSrc="/images/customer-service.png"
                imageAlt="Service client ARCEP"
                breadcrumb={[
                    {
                        label: "Accueil",
                        href: "/"
                    },
                    {
                        label: "l'Arcep"
                    },
                    {
                        label: "Alerte"
                    }
                ]}
            />
            <CanauxSection/>
            <ComplaintFormSection/>
            <TrackComplaintSection/>
        </main>
    )
}
