"use client";

import ProcedureDetailHeader from "@/components/pages/procedures/ProcedureDetailHeader";
import ProcedureConditionCard from "@/components/pages/procedures/ProcedureConditionCard";
import ProcedureDossierCard from "@/components/pages/procedures/ProcedureDossierCard";
import FooterWaveColor from "@/components/ui/FooterWaveColor";
import Link from "next/link";
import { BadgeCheck, Folder, Info } from "lucide-react";

export default function PostalAutorisationPage() {
    const breadcrumb = [
        { label: "Acceuil", href: "/professionnel/procedures-demande-services" },
        { label: "Services Postaux", href: "#" },
    ];

    const conditions = [
        {
            Icon: BadgeCheck,
            description: "Être titulaire d'une autorisation délivrée par arrêté du ministre chargé des postes ou faire une déclaration auprès de l'Autorité de régulation selon le type de services fournis",
        },
        {
            Icon: Folder,
            description: "Payer une contrepartie financière au titre de l'autorisation ou de la déclaration, couvrant notamment les frais liés au traitement administratif et au suivi réglementaire du dossier",
        },
    ];

    const dossierChunks = [
        {
            number: 1,
            title: "INFORMATIONS RELATIVES AU DEMANDEUR",
            items: [
                "Présentation d'une demande d'autorisation, objet social pour les personnes morales.",
                "Identité des actionnaires, dirigeants et des représentants légaux de l'entreprise.",
                "Informations sur l'expérience du demandeur dans le domaine de la prestation de services postaux.",
                "La capacité financière réelle.",
                "Confirmation sur les accords de partenariat passés avec les bureaux de change mondiaux pour les opérations de transfert d'argent (le cas échéant).",
            ],
        },
        {
            number: 2,
            title: "CARAC. TECHNIQUES DU PROJET FAISANT L'OBJET DE LA DEMANDE",
            items: [
                "Description des services offerts et les zones de couverture géographique visée.",
                "Le matériel technique pour le traitement de la collecte, de la gestion des envois, poste ou colis et du transport.",
                "Moyens et méthodes pour assurer la sécurité et la gestion des envois, les retours et les litiges et l'identité des fournisseurs de logiciels utilisés au besoin.",
                "Modalités d'homologation au besoin.",
                "Description de la structure du réseau commercial local.",
            ],
        },
        {
            number: 3,
            title: "CARACTÉRISTIQUES COMMERCIALES DU PROJET",
            items: [
                "Définition des prix et tarifs prévisionnels pour les différents services offerts, en incluant les différences de facturations.",
                "Modalités de communication et de service client.",
            ],
        },
        {
            number: 4,
            title: "INFORMATIONS JUSTIFIANT LA CAPACITÉ TECHNIQUE À RÉALISER LE PROJET",
            items: [
                "Le plan de masse de l'entreprise au besoin.",
                "Le schéma des bureaux et agences prévues.",
                "Le projet de contrats d'accueil des clients au besoin.",
                "Le plan de formation du personnel.",
                "La liste du matériel roulant (véhicules d'expédition) et l'inventaire du matériel technique.",
            ],
        },
        {
            number: 5,
            title: "INFORMATIONS JUSTIFIANT LA CAPACITÉ FINANCIÈRE À RÉALISER LE PROJET",
            items: [
                "Preuves de la capacité financière à réaliser les investissements prévus (attestations bancaires, bilans certifiés, etc.).",
                "Comptes d'exploitation et de résultats prévisionnels sur les cinq premières années de l'activity.",
                "Détail des sources de financement du projet (fonds propres, emprunts bancaires, investissements étrangers).",
            ],
        },
    ];

    const declarationItems = [
        "Les nom, prénoms et adresse de la personne physique propriétaire du service ou, s'il s'agit d'une personne morale, sa dénomination, son siège social, le nom de son représentant légal",
        "La dénomination du service postal et l'objet détaillé de l'activité déclarée",
        "La nature des prestations proposées, incluant les types de services assurés",
        "Les conditions d'exploitation appliquées et les modalités organisationnelles prévues",
        "La couverture géographique prévue et les zones effectivement desservies",
        "Les accords d'interconnexion de réseaux ou de co-utilisation de boîtes postales conclus",
        "Les tarifs appliqués ainsi que les principes retenus pour leur détermination",
    ];

    return (
        <main className="bg-white text-[#004E5F]">
            <ProcedureDetailHeader
                breadcrumb={breadcrumb}
                title="Procédures "
                subtitle="d'autorisations des Services Postaux"
                description="Retrouvez ici toutes les informations relatives aux procédures d'autorisations pour l'établissement et l'exploitation des réseaux et services de communications électroniques ouverts au public ou indépendants."
                imageSrc="/images/ope.jpg"
            />

            {/* Section I: Conditions pour fournir des services postaux */}
            <section className="py-20 bg-white px-6">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-black mb-4 flex items-center">
                        <span className="mr-4">I.</span> Conditions pour fournir des services postaux
                    </h2>
                    <p className="mb-12 text-sm font-medium">
                        2 éléments sont nécessaires
                    </p>
                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
                        {conditions.map((item, index) => (
                            <ProcedureConditionCard
                                key={index}
                                Icon={item.Icon}
                                description={item.description}
                            />
                        ))}
                    </div>
                    <div className="flex items-start gap-3 max-w-4xl mx-auto text-[13px] font-medium opacity-80 italic">
                        <Info className="w-4 h-4 shrink-0 mt-0.5" />
                        <p>
                            L'autorisation d'exploitation des services postaux est accordée par arrêté du ministre chargé des postes, soit à la demande écrite d'un requérant, soit à l'attributaire d'une procédure d'appel à la concurrence.
                        </p>
                    </div>
                </div>
            </section>

            {/* Section II: Contenu du dossier de demande d'autorisation */}
            <section className="py-20 bg-[#F1F4F8]/30 px-6">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-black mb-12 flex items-center">
                        <span className="mr-4">II.</span> Contenu du dossier de demande d'autorisation
                    </h2>
                    <p className="mb-16 max-w-2xl text-sm font-medium">
                        Le dossier de demande d'autorisation doit comprendre les éléments suivants :
                    </p>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
                        {dossierChunks.map((chunk) => (
                            <ProcedureDossierCard
                                key={chunk.number}
                                number={chunk.number}
                                title={chunk.title}
                                items={chunk.items}
                            />
                        ))}
                    </div>

                    <h2 className="text-3xl font-black mb-12 flex items-center">
                        <span className="mr-4">III.</span> Contenu du dossier de déclaration de services postaux
                    </h2>
                    <p className="mb-16 max-w-2xl text-sm font-medium">
                        Le dossier de déclaration d'exploitation de services postal doit comprendre :
                    </p>
                    <div className="grid md:grid-cols-2 gap-x-12 relative px-6">
                        {/* Left Column (1, 3, 5, 7) */}
                        <div className="space-y-6">
                            {declarationItems.map((item, index) => {
                                if (index % 2 !== 0) return null;
                                return (
                                    <div key={index} className="relative mb-8">
                                        <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#004E5F] text-white flex items-center justify-center font-bold text-xs z-10 shadow-md">
                                            {index + 1}
                                        </div>
                                        <div className="bg-[#E8EDF1] p-5 pl-8 rounded-lg shadow-sm border border-gray-100 min-h-[70px] flex items-center">
                                            <p className="text-[#004E5F] text-[13px] leading-relaxed font-medium">
                                                {item}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        {/* Right Column (2, 4, 6) shifted down */}
                        <div className="space-y-6 md:mt-16">
                            {declarationItems.map((item, index) => {
                                if (index % 2 === 0) return null;
                                return (
                                    <div key={index} className="relative mb-8">
                                        <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#004E5F] text-white flex items-center justify-center font-bold text-xs z-10 shadow-md">
                                            {index + 1}
                                        </div>
                                        <div className="bg-[#E8EDF1] p-5 pl-8 rounded-lg shadow-sm border border-gray-100 min-h-[70px] flex items-center">
                                            <p className="text-[#004E5F] text-[13px] leading-relaxed font-medium">
                                                {item}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="mt-24 pt-16 border-t border-[#004E5F]/10 flex flex-col md:flex-row justify-between items-center text-sm px-6">
                        <Link href="#" className="font-bold hover:underline mb-4 md:mb-0 flex items-center">
                            <span className="mr-2">←</span> Revenir aux questions fréquentes
                        </Link>
                        <Link href="/professionnel/procedures-demande-services/renouvellements/services-postaux" className="font-bold hover:underline flex items-center">
                            Voir les modalités de renouvellement d'autorisation <span className="ml-2">→</span>
                        </Link>
                    </div>
                </div>
            </section>

            <FooterWaveColor color="#ffffff" />
        </main>
    );
}
