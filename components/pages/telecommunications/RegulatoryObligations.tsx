"use client"
import { CheckCircle2, ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"

// --- Regulatory Obligations Section ---
export function RegulatoryObligations() {
    const obligations = [
        {
            title: 'Obligations de Service Universel',
            content: (
                <ul className="space-y-3 pt-4">
                    <li className="flex items-center gap-3 text-gray-600">
                        <CheckCircle2 className="w-5 h-5 text-[#00667E]" />
                        <span>Contribution au Fonds de Service Universel (2% du CA)</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-600">
                        <CheckCircle2 className="w-5 h-5 text-[#00667E]" />
                        <span>Couverture des zones rurales selon échéancier</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-600">
                        <CheckCircle2 className="w-5 h-5 text-[#00667E]" />
                        <span>Tarifs sociaux pour populations vulnérables</span>
                    </li>
                    <li className="flex items-center gap-3 text-gray-600">
                        <CheckCircle2 className="w-5 h-5 text-[#00667E]" />
                        <span>Accessibilité pour personnes handicapées</span>
                    </li>
                </ul>
            )
        },
        { title: 'Obligations de Qualité de Service', content: <p className="pt-4 text-gray-600">Détails sur les indicateurs de performance et de disponibilité des réseaux.</p> },
        { title: 'Obligations Réglementaires', content: <p className="pt-4 text-gray-600">Conformité aux lois et décisions de l'ARCEP.</p> },
        { title: 'Obligations Financières', content: <p className="pt-4 text-gray-600">Redevances d'utilisation des fréquences et de numérotation.</p> }
    ]

    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <section id="obligations-reglementaires" className="py-20 bg-[#E8F8F9]">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-[#00667E] mb-12">Obligations Réglementaires</h2>
                <div className="max-w-4xl space-y-4">
                    {obligations.map((item, index) => (
                        <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                            <button
                                className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-gray-900"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                {item.title}
                                {openIndex === index ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                            </button>
                            {openIndex === index && (
                                <div className="px-6 pb-6 animate-in fade-in slide-in-from-top-2 duration-300">
                                    {item.content}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

