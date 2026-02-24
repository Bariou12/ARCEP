"use client";

import NextPageLink from "@/components/shared/NextPageLink";

export default function OrganigrammeGraphSection() {
    // Structure de l'organigramme basée sur l'image
    const organigramme = {
        directionGenerale: {
            titre: "Direction Générale",
            sousTitre: "Secrétariat Particulier - SP",
            cellulesGauche: [
                "Cellule Contrôle Couverture et Qualité de Service - CQoS",
                "Cellule Qualité et Audit Interne - CQAI",
                "Cellule Passation des Marchés - CPM"
            ],
            cellulesDroite: [
                "CCGB - Cellule Contrôle de Gestion et Budget",
                "COM - Cellule Communication",
                "CJ - Conseiller Juridique"
            ]
        },
        directions: [
            {
                code: "DJPC",
                titre: "Direction Juridique et Protection des Consommateurs",
                services: [
                    "Service des Affaires Juridiques et Réglementaires",
                    "Service Contentieux, Partenariats et Protection des Consommateurs"
                ]
            },
            {
                code: "DIOS",
                titre: "Direction Infrastructures Opérateurs et Services",
                services: [
                    "Service Numération, adressage et homologation",
                    "Service Supervision Qualité et Couverture des Services"
                ]
            },
            {
                code: "DSR",
                titre: "Direction du Spectre Radiofréquences",
                services: [
                    "Service Gestion du Spectre Radiofréquences",
                    "Service Contrôle du Spectre Radiofréquences et des Rayons non ionisants"
                ]
            },
            {
                code: "DDSI",
                titre: "Direction de la Digitalisation et des Systèmes d'Information",
                services: [
                    "Service Maintenance et Sécurité du Réseau Local",
                    "Service des Systèmes d'Information et Support utilisateurs",
                    "Service Développement et Digitalisation"
                ]
            },
            {
                code: "DMRD",
                titre: "Direction des Marchés et Régulation par la Donnée",
                services: [
                    "Service Expérience utilisateurs et Plaintes",
                    "Service Régulation par la Donnée et Analyse concurrentielle"
                ]
            },
            {
                code: "DAF",
                titre: "Direction Administration et Finance",
                services: [
                    "Service Comptabilité et Reporting & Service Patrimoine et Moyens Généraux",
                    "Service Finances",
                    "Service Ressources Humaines"
                ]
            }
        ]
    };

    return (
        <section id="organigramme2" className="bg-white pt-12 mx-6">
            <div className="container mx-auto">
                <div className="text-3xl md:text-5xl font-bold mb-4 text-black">Organigramme</div>

                {/* Organigramme Container */}
                <div className="mt-4 overflow-x-auto">
                    <div className="min-w-[1200px] mx-auto">

                        <div className="flex justify-center items-start gap-8 mb-8">
                            {/* Cellules de gauche */}
                            <div className="flex flex-col gap-3 w-[300px] pt-12">
                                {organigramme.directionGenerale.cellulesGauche.map((cellule, idx) => (
                                    <div key={idx} className="relative flex items-center gap-2">
                                        <div className="flex-1 bg-gray-100 rounded-lg p-3 text-sm text-gray-700">
                                            {cellule}
                                        </div>
                                        <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                                    </div>
                                ))}
                            </div>

                            <div className="relative top-15">
                                <div
                                    className="bg-[#046F86] text-white rounded-xl py-16 px-6 text-center min-w-[280px]">
                                    <h2 className="text-2xl font-bold mb-2">{organigramme.directionGenerale.titre}</h2>
                                    <p className="text-sm">{organigramme.directionGenerale.sousTitre}</p>
                                </div>
                                {/* Ligne verticale descendante */}
                                <div
                                    className="absolute left-1/2 -translate-x-1/2 top-full w-2 h-12 bg-[#046F86]"></div>
                            </div>

                            {/* Cellules de droite */}
                            <div className="flex flex-col gap-3 w-[300px] pt-12">
                                {organigramme.directionGenerale.cellulesDroite.map((cellule, idx) => (
                                    <div key={idx} className="relative flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                                        <div className="flex-1 bg-gray-100 rounded-lg p-3 text-sm text-gray-700">
                                            {cellule}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative h-24">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-[#046F86]"></div>
                            {organigramme.directions.map((_, idx) => (
                                <div
                                    key={idx}
                                    className="absolute top-0 h-full w-1 bg-[#046F86]"
                                    style={{ left: `${(idx + 1) * (100 / (organigramme.directions.length + 1))}%` }}
                                ></div>
                            ))}
                        </div>

                        <div className="grid grid-cols-6 gap-6">
                            {organigramme.directions.map((direction, idx) => (
                                <div key={idx} className="flex flex-col">
                                    {/* Code de la direction */}
                                    <div
                                        className="bg-[#046F86] text-white rounded-lg px-4 py-2 text-center font-bold mb-4">
                                        {direction.code}
                                    </div>

                                    {/* Titre de la direction */}
                                    <h3 className="font-bold text-sm mb-4 min-h-[60px]">
                                        {direction.titre}
                                    </h3>

                                    {/* Services */}
                                    <div className="space-y-2">
                                        {direction.services.map((service, serviceIdx) => (
                                            <div key={serviceIdx} className="flex items-start gap-2">
                                                <div
                                                    className="w-2 h-2 rounded-full bg-gray-400 mt-1.5 flex-shrink-0"></div>
                                                <p className="text-xs text-gray-600 leading-relaxed">
                                                    {service}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <NextPageLink href="/the-arcep/strategy" label="Nos stratégies" />

        </section>
    );
}
