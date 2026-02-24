"use client";

import ComplaintsStats from "@/components/pages/procedures/ComplaintsStats";
import ComplaintsSubjects from "@/components/pages/procedures/ComplaintsSubjects";
import MyPerfBanner from "@/components/pages/procedures/MyPerfBanner";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function ComplaintsReportPage() {
    return (
        <main className="bg-white">
            {/* Custom Header Section matching mockup */}
            <section className="bg-[#E0F7FA] pt-30 pb-20 px-4 relative">
                <div className="container mx-auto">

                    {/* Breadcrumb small */}
                    <div className="text-xs text-[#004E5F] mb-8 font-bold mt-12 md:mt-0">
                        Accueil &gt; Plaintes & Alerte
                    </div>

                    <h1 className="text-2xl md:text-6xl font-black text-[#004E5F] mb-6 max-w-4xl">
                        Le Bilan des Plaintes<br />
                        Consommateurs
                    </h1>
                    <p className="text-xs max-w-2xl text-[#004E5F]">
                        Découvrez une analyse détaillée des remontées d&apos;usagers et la réponse de l&apos;Autorité face aux dysfonctionnements signalés. La régulation par la donnée au service de tous.
                    </p>
                </div>
            </section>

            <ComplaintsStats />
            <ComplaintsSubjects />
            <MyPerfBanner />
            <FooterWaveColor color="#ffffff" />
        </main>
    );
}
