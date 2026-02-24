'use client'

import { CheckCircle2, Smartphone, Server, Radio } from 'lucide-react'

// --- Licence Conditions Section ---
export function LicenceConditions() {
    const licences = [
        {
            type: 'Licence de Type I',
            subtitle: 'Opérateur de réseau',
            icon: <Radio className="w-8 h-8 text-white" />,
            features: [
                'Capital minimum: 500M FCFA',
                'Garantie bancaire requise',
                'Couverture nationale obligatoire'
            ]
        },
        {
            type: 'Licence de Type II',
            subtitle: 'Fournisseur de services',
            icon: <Smartphone className="w-8 h-8 text-white" />,
            features: [
                'Capital minimum: 100M FCFA',
                'Agrément technique',
                'Services régionaux autorisés'
            ]
        },
        {
            type: 'Licence de Type III',
            subtitle: 'Services spécialisés',
            icon: <Server className="w-8 h-8 text-white" />,
            features: [
                'Capital minimum: 50M FCFA',
                'Déclaration préalable',
                'Services spécifiques limités'
            ]
        }
    ]

    return (
        <section id="conditions-obtention-licence" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="mb-12">
                    <h2 className="text-5xl font-bold text-[#00667E] mb-4">Conditions d'obtention d'une licence</h2>
                    <p className="text-gray-600 max-w-2xl">Critères et exigences pour l'obtention d'une licence d'opérateur de télécommunications.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {licences.map((licence, index) => (
                        <div key={index} className="p-8 border-t-2 border-primary hover:shadow-lg transition-shadow rounded-lg shadow-sm">
                            <div className="bg-[#FF7300] w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                                {licence.icon}
                            </div>
                            <h3 className="text-xl font-bold text-black mb-2">{licence.type}</h3>
                            <p className="text-tertiary mb-6">{licence.subtitle}</p>
                            <ul className="space-y-4">
                                {licence.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-gray-600">
                                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                                        <span className="text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}