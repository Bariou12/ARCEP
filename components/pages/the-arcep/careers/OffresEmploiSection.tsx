"use client";

import { useState } from "react";
import Link from "next/link";

interface Offre {
    id: number;
    titre: string;
    localisation: string;
    lien?: string;
}

export default function OffresEmploiSection() {
    // Exemple de données - vous pouvez les remplacer par des données dynamiques
    const [offres] = useState<Offre[]>([
        {
            id: 1,
            titre: "Analyste des Marchés Télécoms",
            localisation: "Lomé, Togo",
            lien: "#"
        },
        {
            id: 2,
            titre: "Chef de Projet Transformation Digitale",
            localisation: "Lomé, Togo",
            lien: "#"
        },
        {
            id: 3,
            titre: "Chef de Service Postes et Services Postaux",
            localisation: "Lomé, Togo",
            lien: "#"
        }
    ]);

    // Pour tester l'état vide, décommentez cette ligne :
    // const offres: Offre[] = [];

    return (
        <section className="bg-white py-12 md:py-20 mx-6">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row gap-8 md:gap-12">
                    {/* Left Side - Title */}
                    <div className="w-full md:w-1/4">
                        <h2 className="text-xl md:text-4xl font-bold text-gray-900 border-b-4 border-gray-900 pb-2 inline-block">
                            Toutes les offres
                        </h2>
                    </div>

                    {/* Right Side - Offers List */}
                    <div className="w-full md:w-3/4">
                        {/* Header with count */}
                        <div className="mb-8">
                            {offres.length > 0 ? (
                                <h3 className="text-xl font-semibold text-gray-800">
                                    {offres.length} offre{offres.length > 1 ? 's' : ''} disponible{offres.length > 1 ? 's' : ''}
                                </h3>
                            ) : (
                                <h3 className="text-xl font-semibold text-red-600">
                                    0 offre disponible actuellement
                                </h3>
                            )}
                        </div>

                        {/* Offers List or Empty State */}
                        <div className="space-y-4">
                            {offres.length > 0 ? (
                                offres.map((offre) => (
                                    <div
                                        key={offre.id}
                                        className="bg-gray-100 rounded-lg p-6 flex items-center justify-between hover:bg-gray-200 transition-colors"
                                    >
                                        <div className="flex-1">
                                            <h4 className="md:text-lg text-xs font-medium text-gray-900 italic mb-1">
                                                {offre.titre}
                                            </h4>
                                            <p className="text-sm text-gray-600">
                                                {offre.localisation}
                                            </p>
                                        </div>
                                        <Link
                                            href={`/the-arcep/careers/${offre.id}`}
                                            className="bg-[#046F86] hover:bg-[#035666] text-white font-medium px-4 py-2 rounded-lg transition-colors duration-300 ml-4"
                                        >
                                            Postuler
                                        </Link>
                                    </div>
                                ))
                            ) : (
                                // Empty State
                                <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-between">
                                    <div className="flex-1">
                                        <h4 className="text-lg font-medium text-gray-400 italic mb-1">
                                            -
                                        </h4>
                                        <p className="text-sm text-gray-400">
                                            Lomé, Togo
                                        </p>
                                    </div>
                                    <button
                                        disabled
                                        className="bg-gray-300 text-gray-500 font-medium px-6 py-2 rounded-lg cursor-not-allowed ml-4"
                                    >
                                        Postuler
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
