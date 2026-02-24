"use client";

import ProceduresHeader from "@/components/pages/procedures/ProceduresHeader";
import OnlineRequestCard from "@/components/pages/procedures/OnlineRequestCard";
import ServiceRequestCard from "@/components/pages/procedures/ServiceRequestCard";
import FAQSection from "@/components/pages/procedures/FAQSection";
import FooterWaveColor from "@/components/ui/FooterWaveColor";
import Link from "next/link";

export default function ProceduresPage() {
    const onlineRequests = [
        { title: "Autorisation pour les réseaux indépendants", validity: "Validité : 10 ans", href: "#" },
        { title: "Agrément d'installateurs privés", validity: "Validité : 5 ans", href: "#" },
        { title: "Autorisation pour les services à valeur ajoutée", validity: "Validité : 5 ans", href: "#" },
        { title: "Agrément des revendeurs", validity: "Validité : 2 ans", href: "#" },
        { title: "Homologation des équipements terminaux", validity: "Validité : Permanente", href: "#" },
        { title: "Licence d'opérateur de réseau ouvert au public", validity: "Validité : 15 ans", href: "#" },
    ];

    const serviceRequests = [
        { title: "DEMANDE D'AUTORISATION D'EXPLOITATION DE RÉSEAU INDÉPENDANT RADIOÉLECTRIQUE" },
        { title: "DEMANDE D'AGRÉMENT POUR L'INSTALLATION D'ÉQUIPEMENTS RADIOÉLECTRIQUES" },
        { title: "DEMANDE D'AUTORISATION DE FOURNITURE DE SERVICES À VALEUR AJOUTÉE" },
    ];

    return (
        <main className="bg-white">
            <ProceduresHeader />

            {/* Online Requests Section */}
            <section id="e-services" className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-[#004E5F] mb-4">
                        Demande en ligne
                    </h2>
                    <p className="text-center text-[#00667E] mb-16">
                        Optez pour des démarches entièrement dématérialisées pour gagner en efficacité.
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {onlineRequests.map((req, index) => (
                            <OnlineRequestCard
                                key={index}
                                title={req.title}
                                validity={req.validity}
                                href={req.href}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Service Requests (Downloads) Section */}
            <section id="fiche-demande-service" className="py-20 bg-[#F8FDFF]">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-[#004E5F] mb-4">
                        Fiches de demande de service
                    </h2>
                    <p className="text-center text-[#00667E] mb-16">
                        Téléchargez les formulaires nécessaires à vos démarches.
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {serviceRequests.map((req, index) => (
                            <ServiceRequestCard
                                key={index}
                                title={req.title}
                            />
                        ))}
                    </div>
                    <div className="text-center mt-22">
                        <p className="font-black text-xl mb-2">+10 autres fiches disponibles</p>
                        <p className="text-sm max-w-md mx-auto mb-4">
                            Retrouvez l'ensemble des formulaires et fiches de demande dans notre centre de ressources documentaires.
                        </p>
                        <Link href="#" className="inline-flex items-center justify-center px-6 py-3 bg-transparent border border-[#004E5F] rounded-md font-medium transition-colors w-fit text-sm">
                            Explorer les fiches de soumission
                        </Link>
                    </div>
                </div>
            </section>

            <FAQSection />

            <FooterWaveColor color="#ffffff" />
        </main>
    );
}
