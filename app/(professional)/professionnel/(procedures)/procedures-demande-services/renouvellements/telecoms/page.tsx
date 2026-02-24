"use client";

import ProcedureDetailHeader from "@/components/pages/procedures/ProcedureDetailHeader";
import ProcedureConditionCard from "@/components/pages/procedures/ProcedureConditionCard";
import ProcedureRenewalCard from "@/components/pages/procedures/ProcedureRenewalCard";
import ProcedureDossierCard from "@/components/pages/procedures/ProcedureDossierCard";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function TelecomRenouvellementPage() {
    const breadcrumb = [
        { label: "Accueil", href: "/professionnel/procedures-demande-services" },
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
            title: "RAPPORT D'ACTIVITÉ ET PERFORMANCE DE L'EXPLOITATION",
            items: [
                "Fourniture d'un rapport d'activité exhaustif couvrant l'intégralité de la période de l'autorisation écoulée.",
                "Détail de la performance réelle en matière de qualité de service (QoS) conformément aux standards réglementaires.",
                "Présentation des preuves d'investissement réalisés durant pour la maintenance, la modernisation et l'extension du réseau de communications électroniques.",
                "Description des diverses mesures de sécurité et de conformité aux standards techniques internationaux recommandés par l'UIT-T.",
            ],
        },
        {
            number: 2,
            title: "JUSTIFICATION DES COMPTES ET PAIEMENT DE REDEVANCE",
            items: [
                "Fourniture des états financiers audités et certifiés au cours des trois derniers exercices fiscaux.",
                "Vérification du paiement de l'ensemble des redevances d'exploitation et de gestion des fréquences correspondant à la période en cours.",
                "Présentation d'une justification formelle de paiement intégral des redevances et cotisations au fonds d'accès universel, conformément aux dispositions de toutes les taxes sectorielles par le nouveau cadre.",
            ],
        },
        {
            number: 3,
            title: "PLAN D'AFFAIRES PRÉVISIONNEL ET OBJECTIFS DE DÉVELOPPEMENT",
            items: [
                "Soumission d'un plan d'affaires prévisionnel stratégique pour la durée de la nouvelle concession à obtenir.",
                "Définition des objectifs d'expansion des services couvrant les zones blanches d'inclusion numérique en Afrique, l'amélioration de la capacité et des débits réseaux à l'échelle nationale.",
                "Description des stratégies commerciales et marketing prévues visant à répondre aux besoins du marché en évolution de l'Internet haut débit.",
                "Détail précis des engagements d'investissement futur à travers pour le déploiement de nouvelles technologies (ex: 5G) ou l'extension du réseau de fibre optique au niveau local.",
            ],
        },
        {
            number: 4,
            title: "DÉCLARATION DE MAINTIEN DE LA CAPACITÉ OPÉRATIONNELLE ET LÉGALE",
            items: [
                "Présentation d'une déclaration sur l'honneur attestant le maintien de la capacité de l'entreprise à fournir des services de qualité, en fonction des évolutions technologiques majeures.",
                "Confirmation formelle du respect de l'autorité de l'instance régulatrice à travers la fourniture des informations demandées pour les besoins de contrôle.",
                "Attestation de sa capacité légale et financière à continuer l'exploitation du secteur conformément au cadre réglementaire en vigueur.",
            ],
        },
        {
            number: 5,
            title: "COMMUNICATION DES ÉVOLUTIONS STATUTAIRES ET PARTENARIALES",
            items: [
                "Communication de toutes modifications des statuts de la société ou des changements majeurs dans la structure de l'actionnariat survenu durant la durée après la déclaration initiale.",
                "Déclaration de tout changement dans la composition du conseil d'administration ou de la direction de la société.",
                "Confirmation des accords d'interconnexion, de partenariat industriel ou de maintenance stratégiques permettant d'assurer la viabilité opérationnelle à long terme.",
            ],
        },
    ];

    return (
        <main className="bg-white text-[#004E5F]">
            <ProcedureDetailHeader
                breadcrumb={breadcrumb}
                title="Procédures "
                subtitle="Telecoms : Renouvellement d'Autorisation"
                description="Le renouvellement de l'autorisation est une procédure administrative qui permet de contrôler la bonne exécution des obligations du titulaire de l'autorisation et de lui accorder une nouvelle durée d'exploitation si les conditions sont remplies."
                imageSrc="/images/autorisation.png"
            />

            {/* Section I: Durée et Conditions */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 px-6">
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
