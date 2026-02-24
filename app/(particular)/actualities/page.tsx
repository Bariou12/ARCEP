import { NewsFilters } from "@/components/pages/actualities/NewsFilters";
import { FeaturedSection } from "@/components/pages/actualities/FeaturedSection";
import { PublicTendersSection } from "@/components/pages/actualities/PublicTendersSection";
import { PressReleasesSection } from "@/components/pages/actualities/PressReleasesSection";
import { NewsCategoriesSection } from "@/components/pages/actualities/NewsCategoriesSection";
import { FullBanner } from "@/components/banners/FullBanner";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function ActualitiesPage() {
    return (
        <main>
            <FullBanner
                title="Le Secteur en Mouvement : Le Fil d'Information Officiel de l’ARCEP"
                description="Découvrez une synthèse transparente de ce que vivent les utilisateurs au quotidien sur l’année 2021:  leurs plaintes, les solutions apportées et l’évolution de la qualité des services numériques."
                breadcrumb={[
                    {
                        label: "Accueil",
                        href: "/"
                    },
                    {
                        label: "Actualités"
                    }
                ]}
            />

            <section className="container mx-auto px-4 py-16">

                <NewsFilters />

                <FeaturedSection />

                <PublicTendersSection />

                <PressReleasesSection />

                <NewsCategoriesSection />
                <FooterWaveColor color="white" />
            </section>
        </main>
    );
}

