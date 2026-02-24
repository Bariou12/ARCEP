"use client";

import ProcedureDetailHeader from "@/components/pages/procedures/ProcedureDetailHeader";
import ProcedureConditionCard from "@/components/pages/procedures/ProcedureConditionCard";
import ProcedureDossierCard from "@/components/pages/procedures/ProcedureDossierCard";
import FooterWaveColor from "@/components/ui/FooterWaveColor";
import Link from "next/link";
import { ShieldCheck, FileSignature } from "lucide-react";

export default function TelecomAutorisationPage() {
    const breadcrumb = [
        { label: "Accueil", href: "/professionnel/procedures-demande-services" },
        { label: "Telecoms", href: "#" },
    ];

    const conditions = [
        {
            Icon: ShieldCheck,
            description: "L'autorisation est requise pour l'établissement et l'exploitation de réseaux indépendants de communications électroniques ou pour la fourniture de services à valeur ajoutée sur l'ensemble du territoire.",
        },
        {
            Icon: FileSignature,
            description: "Régime applicable aux opérateurs de services postaux, conformément aux dispositions prévues par la loi. La procédure de demande d'autorisation est soumise à l'ARCEP.",
        },
    ];

    const dossierChunks = [
        {
            number: 1,
            title: "INFORMATIONS D'IDENTIFICATION ET STATUTS DE LA SOCIÉTÉ",
            items: [
                "Fourniture de toutes les pièces justificatives de l'identité du demandeur (personne physique ou morale).",
                "Copie des statuts de la société, du registre du commerce et du crédit immobilier (RCCM).",
                "Présentation de la preuve du capital social et de la répartition des actions ou parts sociales.",
                "Informations sur l'expérience et la qualification des dirigeants et des principaux actionnaires.",
            ],
        },
        {
            number: 2,
            title: "CAPACITÉS TECHNIQUES ET PLAN DE DÉPLOIEMENT DU RÉSEAU",
            items: [
                "Description détaillée de la technologie et architecture du réseau (synoptique).",
                "Plan de déploiement et de couverture géographique du réseau et calendrier de mise en œuvre.",
                "Spécifications techniques des équipements à utiliser et attestations d'homologation si nécessaire.",
                "Description des services qui seront offerts aux utilisateurs finaux.",
            ],
        },
        {
            number: 3,
            title: "OFFRE DE SERVICES, TARIFICATION ET PROTECTION DU CONSOMMATEUR",
            items: [
                "Description de la nature et des caractéristiques des services de communications électroniques à fournir.",
                "Grilles tarifaires prévisionnelles des services offerts aux clients.",
                "Conditions générales d'accès aux services proposés par le biais de contrats types.",
                "Dispositifs mis en place pour le traitement des réclamations des clients.",
            ],
        },
        {
            number: 4,
            title: "JUSTIFICATION ET PLAN D'UTILISATION DES RESSOURCES RARES ALLOUÉES",
            items: [
                "Justification détaillée des besoins en ressources rares telles que les fréquences radioélectriques ou les ressources de numérotation.",
                "Plan d'utilisation des ressources rares sollicitées pour la fourniture des services.",
                "Attestation d'avoir sollicité l'Autorité en charge de la gestion des fréquences si nécessaire.",
            ],
        },
        {
            number: 5,
            title: "INFORMATIONS JUSTIFIANT LA CAPACITÉ FINANCIÈRE À RÉALISER LE PROJET",
            items: [
                "Preuves de la capacité financière à réaliser les investissements prévus (attestations bancaires, bilans certifiés, etc.).",
                "Comptes d'exploitation et de résultats prévisionnels sur les cinq premières années de l'activité.",
                "Détail des sources de financement du projet (fonds propres, emprunts bancaires, investissements étrangers).",
            ],
        },
    ];

    return (
        <main className="bg-white text-[#004E5F]">
            <ProcedureDetailHeader
                breadcrumb={breadcrumb}
                title="Procédures "
                subtitle="d'autorisations des Telecoms"
                description="Retrouvez ici toutes les informations relatives aux procédures d'autorisations pour l'établissement et l'exploitation des réseaux et services de communications électroniques ouverts au public ou indépendants."
                imageSrc="/images/autorisation.png"
            />

            {/* Section I: Types de Régime et Conditions Préalables */}
            <section className="py-20 bg-white px-6">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-black mb-12 flex items-center">
                        <span className="mr-4">I.</span> Types de Régime et Conditions Préalables
                    </h2>
                    <p className="mb-16 max-w-2xl text-sm font-medium">
                        Le cadre réglementaire définit plusieurs régimes d'exploitation en fonction de la nature des réseaux et services de communications électroniques.
                    </p>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {conditions.map((item, index) => (
                            <ProcedureConditionCard
                                key={index}
                                Icon={item.Icon}
                                description={item.description}
                            />
                        ))}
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
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {dossierChunks.map((chunk) => (
                            <ProcedureDossierCard
                                key={chunk.number}
                                number={chunk.number}
                                title={chunk.title}
                                items={chunk.items}
                            />
                        ))}
                    </div>
                    <div className="mt-16 pt-16 border-t border-[#004E5F]/10 flex flex-col md:flex-row justify-between items-center text-sm">
                        <Link href="#" className="font-bold hover:underline mb-4 md:mb-0 flex items-center">
                            <span className="mr-2">←</span> Revenir aux questions fréquentes
                        </Link>
                        <Link href="/professionnel/procedures-demande-services/renouvellements/telecoms" className="font-bold hover:underline flex items-center">
                            Voir les modalités de renouvellement d'autorisation <span className="ml-2">→</span>
                        </Link>
                    </div>
                </div>
            </section>

            <FooterWaveColor color="#ffffff" />
        </main>
    );
}
