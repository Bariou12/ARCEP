"use client";

import ProcedureDetailHeader from "@/components/pages/procedures/ProcedureDetailHeader";
import ProcedureConditionCard from "@/components/pages/procedures/ProcedureConditionCard";
import ProcedureRenewalCard from "@/components/pages/procedures/ProcedureRenewalCard";
import ProcedureDossierCard from "@/components/pages/procedures/ProcedureDossierCard";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function PostalRenouvellementPage() {
    const breadcrumb = [
        { label: "Accuel", href: "/professionnel/procedures-demande-services" },
        { label: "Services Postaux", href: "#" },
    ];

    const conditions = [
        {
            title: "Condition Requise",
            description: "L'autorisation est renouvelée dans les conditions en vigueur lors du renouvellement de celle-ci, en tenant des objectifs de qualité de service et le respect des clauses du cahier des charges.",
            imageSrc: "/images/condition.png",
        },
        {
            title: "Délai de Demande",
            description: "La demande de renouvellement doit être adressée à l'Autorité au moins six (6) mois avant l'expiration de l'autorisation en cours.",
            imageSrc: "/images/delais.png",
        },
    ];

    const dossierChunks = [
        {
            number: 1,
            title: "BILAN DES ACTIVITÉS ET QUALITÉ DE SERVICE",
            items: [
                "Rapport détaillé sur les activités postales fournies durant la période de l'autorisation d'exploitation.",
                "Statistiques sur le volume des envois traités, couvrant la collecte, le transport et la distribution finale.",
                "Indicateurs de performance sur la qualité de service (délais d'acheminement, taux de perte ou d'avarie).",
                "Description des mesures prises pour assurer le secret des correspondances et la sécurité des envois.",
            ],
        },
        {
            number: 2,
            title: "CONFORMITÉ FINANCIÈRE ET REDEVANCES SECTORIELLES",
            items: [
                "Bilans et comptes de résultats certifiés des trois derniers exercices d'exploitation postaux.",
                "Preuve du paiement intégral de toutes les redevances sectorielles annuelles (redevance ARCEP, fonds de développement du service universel).",
                "Attestation de régularité fiscale et sociale à jour au moment de la demande.",
            ],
        },
        {
            number: 3,
            title: "PLAN DE DÉVELOPPEMENT ET COUVERTURE GÉOGRAPHIQUE",
            items: [
                "Plan stratégique d'expansion ou de modernisation des services postaux pour la nouvelle période d'autorisation.",
                "Description des bureaux, agences et points de contact prévus dans le nouveau projet ou maintenus.",
                "Moyens logistiques et techniques affectés à l'exploitation (véhicules, système d'information, terminaux).",
                "Objectifs en matière d'amélioration de la desserte postale et d'innovation technologique.",
            ],
        },
        {
            number: 4,
            title: "CAPACITÉ OPÉRATIONNELLE ET ENGAGEMENTS QUALITÉ",
            items: [
                "Déclaration certifiant le maintien de la capacité de l'opérateur à respecter ses obligations réglementaires.",
                "Procédures d'accueil et de traitement des réclamations des usagers de la poste.",
                "Engagement écrit à respecter les tarifs de base fixés par l'Autorité de régulation pour le service postal de base.",
            ],
        },
        {
            number: 5,
            title: "MODIFICATIONS STATUTAIRES ET RÉSEAU COMMERCIAL",
            items: [
                "Copie des statuts mis à jour en cas de modifications intervenues durant la période d'exploitation précédente.",
                "Liste actualisée des points de présence sur le territoire national (siège financier, agences, bureaux de dépôt).",
                "Informations sur toute modification dans la structure de capital ou dans les organes de direction.",
            ],
        },
    ];

    return (
        <main className="bg-white text-[#004E5F]">
            <ProcedureDetailHeader
                breadcrumb={breadcrumb}
                title="Services Postaux : "
                subtitle="Renouvellement d'Autorisation"
                description="Le renouvellement de l'autorisation est une procédure administrative qui permet de contrôler la bonne exécution des obligations du titulaire de l'autorisation et de lui accorder une nouvelle durée d'exploitation si les conditions sont remplies."
                imageSrc="/images/ope.jpg"
            />

            {/* Section I: Durée et Conditions */}
            <section className="py-20 bg-white px-6">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-black mb-12 flex items-center">
                        <span className="mr-4">I.</span> Durée et Conditions de Renouvellement
                    </h2>
                    <p className="mb-16 max-w-2xl text-sm font-medium">
                        L'autorisation est renouvelée dans les conditions en vigueur lors du renouvellement de celle-ci, en tenant des objectifs de qualité de service et le respect des clauses du cahier des charges.
                    </p>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {conditions.map((item, index) => (
                            <ProcedureRenewalCard
                                key={index}
                                title={item.title}
                                description={item.description}
                                imageSrc={item.imageSrc}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Section II: Contenu du Dossier */}
            <section className="py-20 bg-[#F1F4F8]/30 px-6">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-black mb-12 flex items-center">
                        <span className="mr-4">II.</span> Contenu du Dossier de Demande de Renouvellement
                    </h2>
                    <p className="mb-16 max-w-2xl text-sm font-medium">
                        Le dossier de demande de renouvellement doit comprendre les éléments suivants :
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
                </div>
            </section>

            <FooterWaveColor color="#ffffff" />
        </main>
    );
}
