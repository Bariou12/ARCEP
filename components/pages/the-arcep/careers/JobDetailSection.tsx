"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Share2 } from "lucide-react";

interface JobOffer {
    id: number;
    titre: string;
    localisation: string;
    contexte: string;
    missions: string[];
    attributions: string[];
    qualifications: string[];
    competencesTechniques: string[];
    competencesComportementales: string[];
    conditions: string;
    imageSrc?: string;
}

interface JobDetailSectionProps {
    jobId: string;
}

export default function JobDetailSection({ jobId }: JobDetailSectionProps) {
    const [activeTab, setActiveTab] = useState<"description" | "postuler">("description");

    // Données mockées - à remplacer par des données réelles depuis une API
    const jobData: JobOffer = {
        id: 1,
        titre: "Analyste des Marchés Télécoms",
        localisation: "Lomé, Togo",
        imageSrc: "/images/eclipse1.png",
        contexte: "Dans un contexte de forte croissance des communications électroniques et de renforcement des capacités internes afin d'assurer une régulation fondée sur les données, la transparence tarifaire et la promotion d'un environnement concurrentiel, l'ARCEP recrute. Le poste d'Analyste des Marchés Télécoms est créé pour appuyer la Direction dans le suivi de l'évolution du marché, l'analyse des offres, l'évaluation des performances sectorielles ainsi que la formulation de recommandations stratégiques.",
        missions: [
            "L'Analyste des Marchés Télécoms contribue à la compréhension, au suivi et à l'évaluation du marché des communications électroniques, en vue de soutenir les décisions de régulation et assurer la protection des consommateurs."
        ],
        attributions: [
            "L'Analyste des Marchés Télécoms contribue à la compréhension, au suivi et à l'évaluation du marché des communications électroniques, en vue de soutenir les décisions de régulation et assurer la protection des consommateurs."
        ],
        qualifications: [
            "Diplôme de niveau Bac+5 en Économie, Statistiques, Télécommunications, Gestion, Data Analysis ou tout autre domaine connexe.",
            "Avoir une bonne maîtrise des outils d'analyse quantitative et qualitative.",
            "Disposer de connaissances solides sur les marchés des communications électroniques.",
            "Maîtriser les outils bureautiques et analytiques (Excel avancé, logiciels statistiques ou BI)."
        ],
        competencesTechniques: [
            "Capacité d'analyse des données économiques et techniques.",
            "Maîtrise des outils bureautiques et analytiques (Excel avancé, logiciels statistiques ou BI).",
            "Bonne connaissance du cadre juridique national et régional des télécoms, un atout."
        ],
        competencesComportementales: [
            "Rigueur, sens de l'organisation, capacité à travailler sous délai.",
            "Esprit d'analyse et de synthèse.",
            "Discrétion professionnelle et sens du service public."
        ],
        conditions: "Le poste est basé au siège de l'ARCEP à Lomé, avec possibilité de déplacements ponctuels sur l'étendue du territoire national. L'Analyste travaille en étroite collaboration avec les équipes techniques, juridiques et économiques de l'Autorité."
    };
    
    const allOffers = [
        {
            id: 1,
            titre: "Analyste des Marchés Télécoms",
            localisation: "Lomé, Togo",
            lien: "/the-arcep/careers/1"
        },
        {
            id: 2,
            titre: "Chef de Projet Transformation Digitale",
            localisation: "Lomé, Togo",
            lien: "/the-arcep/careers/2"
        },
        {
            id: 3,
            titre: "Chef de Service Postes et Services Postaux",
            localisation: "Lomé, Togo",
            lien: "/the-arcep/careers/3"
        }
    ];
    
    // Filtrer pour exclure l'offre actuelle
    const otherOffers = allOffers.filter(offer => offer.id.toString() !== jobId).slice(0, 3); // Limiter à 3 offres

    return (
        <div className="bg-white">
            {/* Header Section with Image and Title */}
            <section className="bg-[#E9F8FB] py-8 md:py-12">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                        {/* Left Side - Title */}
                        <div className="w-full md:w-1/2">
                            <h1 className="text-3xl md:text-5xl font-bold text-tertiary mb-4">
                                {jobData.titre}
                            </h1>
                            <p className="text-base md:text-lg text-tertiary italic">
                                *Rattachement hiérarchique : Placé(e) sous l'autorité du Directeur des Études, de la Régulation et des Marchés
                            </p>
                        </div>

                        {/* Right Side - Image */}
                        <div className="w-full md:w-1/2 flex items-center justify-center">
                            <div className="relative w-64 h-64 md:w-80 md:h-80">
                                {/* Orange semi-circle border */}
                                <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                                    <div className="absolute top-0 left-0 w-full h-1/2 rounded-t-full border-t-[16px] border-l-[16px] border-r-[16px] border-[#FF7300]"></div>
                                </div>

                                {/* White circle background */}
                                <div className="absolute inset-3 rounded-full bg-white overflow-hidden flex items-center justify-center">
                                    <div className="relative w-full h-full">
                                        {/* Inner orange semi-circle */}
                                        <div className="absolute left-0 right-0 h-1/2 z-10 pointer-events-none">
                                            <div className="absolute top-0 left-0 w-full h-full rounded-t-full border-t-[16px] border-l-[16px] border-r-[16px] border-b-0 border-[#FF730080]" />
                                        </div>

                                        <Image
                                            src={jobData.imageSrc || "/images/eclipse1.png"}
                                            alt={jobData.titre}
                                            fill
                                            className="object-cover rounded-full z-0"
                                            sizes="(min-width: 768px) 20rem, 16rem"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tabs Section */}
            <section className="bg-white border-b">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex gap-4">
                        <button
                            onClick={() => setActiveTab("description")}
                            className={`px-6 py-3 font-medium transition-colors ${
                                activeTab === "description"
                                    ? "bg-[#046F86] text-white border rounded"
                                    : "bg-transparent text-gray-600 hover:bg-gray-100 border rounded"
                            }`}
                        >
                            Description du poste
                        </button>
                        <button
                            onClick={() => setActiveTab("postuler")}
                            className={`px-6 py-3 font-medium transition-colors ${
                                activeTab === "postuler"
                                    ? "bg-[#046F86] text-white border rounded"
                                    : "bg-transparent text-gray-600 hover:bg-gray-100 border rounded"
                            }`}
                        >
                            Postuler
                        </button>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            {activeTab === "description" && (
                <section className="py-12 md:py-16">
                    <div className="container mx-auto px-4 md:px-8 max-w-5xl">
                        {/* Contexte et Justification */}
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                Contexte et Justification du Poste
                            </h2>
                            <p className="text-gray-700 leading-relaxed">
                                {jobData.contexte}
                            </p>
                        </div>

                        {/* Missions générales */}
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                Missions générales du poste
                            </h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                L&apos;Analyste des Marchés Télécoms contribue à la compréhension, au suivi et à l&apos;évaluation du marché des communications électroniques, en vue de soutenir les décisions de régulation et assurer la protection des consommateurs.
                            </p>
                        </div>

                        {/* Attributions spécifiques */}
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                Attributions spécifiques
                            </h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                L&apos;Analyste des Marchés Télécoms contribue à la compréhension, au suivi et à l&apos;évaluation du marché des communications électroniques, en vue de soutenir les décisions de régulation et assurer la protection des consommateurs.
                            </p>
                        </div>

                        {/* Profil recherché */}
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                Profil recherché
                            </h2>

                            {/* Qualifications minimales */}
                            <h3 className="text-xl font-semibold text-gray-800 mb-3">
                                Qualifications minimales
                            </h3>
                            <ul className="list-disc pl-6 mb-6 space-y-2">
                                {jobData.qualifications.map((qual, index) => (
                                    <li key={index} className="text-gray-700">
                                        {qual}
                                    </li>
                                ))}
                            </ul>

                            {/* Compétences techniques */}
                            <h3 className="text-xl font-semibold text-gray-800 mb-3">
                                Compétences techniques
                            </h3>
                            <ul className="list-disc pl-6 mb-6 space-y-2">
                                {jobData.competencesTechniques.map((comp, index) => (
                                    <li key={index} className="text-gray-700">
                                        {comp}
                                    </li>
                                ))}
                            </ul>

                            {/* Compétences comportementales */}
                            <h3 className="text-xl font-semibold text-gray-800 mb-3">
                                Compétences comportementales
                            </h3>
                            <ul className="list-disc pl-6 space-y-2">
                                {jobData.competencesComportementales.map((comp, index) => (
                                    <li key={index} className="text-gray-700">
                                        {comp}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Conditions d'exercice */}
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                Conditions d&apos;exercice
                            </h2>
                            <p className="text-gray-700 leading-relaxed">
                                {jobData.conditions}
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 mb-12">
                            <button className="bg-[#046F86] hover:bg-[#035666] text-white font-medium px-8 py-3 rounded-lg transition-colors">
                                Postuler
                            </button>
                            <button className="bg-[#046F86] hover:bg-[#035666] text-white font-medium p-3 rounded-lg transition-colors">
                                <Share2 className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </section>
            )}

            {activeTab === "postuler" && (
                <section className="py-12 md:py-16">
                    <div className="container mx-auto px-4 md:px-8 max-w-3xl">
                        <div className="bg-white rounded-lg shadow-lg p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                Formulaire de candidature
                            </h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Nom complet
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#046F86]"
                                        placeholder="Votre nom complet"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#046F86]"
                                        placeholder="votre@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Téléphone
                                    </label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#046F86]"
                                        placeholder="+228 XX XX XX XX"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        CV (PDF)
                                    </label>
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#046F86]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-medium mb-2">
                                        Lettre de motivation (PDF)
                                    </label>
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#046F86]"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-[#046F86] hover:bg-[#035666] text-white font-medium px-8 py-3 rounded-lg transition-colors"
                                >
                                    Soumettre ma candidature
                                </button>
                            </form>
                        </div>
                    </div>
                </section>
            )}

            {/* Autres offres d'emploi */}
            <section className="bg-white py-12 md:py-16">
                <div className="container mx-auto px-4 md:px-8">
                    <h2 className="md:text-3xl text-xs font-bold text-gray-900 mb-8">
                        Autres offres d'emploi
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {otherOffers.map((offer) => (
                            <div
                                key={offer.id}
                                className="bg-gray-100 rounded-lg p-6 flex items-center justify-between hover:bg-gray-200 transition-colors"
                            >
                                <div className="flex-1">
                                    <h4 className="text-lg font-medium text-gray-900 italic mb-1">
                                        {offer.titre}
                                    </h4>
                                    <p className="text-sm text-gray-600">
                                        {offer.localisation}
                                    </p>
                                </div>
                                <Link
                                    href={`/the-arcep/careers/${offer.id}`}
                                    className="bg-[#046F86] hover:bg-[#035666] text-white font-medium px-4 py-2 rounded-lg transition-colors duration-300 ml-2"
                                >
                                    Postuler
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
