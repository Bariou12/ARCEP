import { SecondBanner } from "@/components/banners/SecondBanner";
import {
    PlanFilters,
    OperatorSection
} from "@/components/pages/observator/rates-and-offers";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function RatesAndOffersPage() {

    return (
        <main>
            <SecondBanner
                title="Tarifs & Offres"
                description="Comparez les tarifs appliqués par les opérateurs et suivez leur évolution."
                imageSrc="/images/market.png"
                breadcrumb={[
                    {
                        label: "Accueil",
                        href: "/"
                    },
                    {
                        label: "Observatoire"
                    },
                    {
                        label: "Tarifs & Offres"
                    }
                ]}
            />

            <section id="tarifs-offres" className="container mx-auto px-4 py-16">
                {/* Filters */}
                <PlanFilters />

                {/* Togo Togo Section */}
                <OperatorSection
                    name="Togo Togo"
                    logo="/images/yas.png"
                />

                {/* Moov Africa Section */}
                <OperatorSection
                    name="Moov Africa"
                    logo="/images/moov.png"
                />
            </section>
            <FooterWaveColor color="#ffff" />
        </main>
    );
}