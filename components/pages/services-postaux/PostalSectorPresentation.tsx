'use client'

// --- Postal Sector Presentation Section ---
export function PostalSectorPresentation() {
    const stats = [
        { label: 'Opérateurs autorisés', value: '12+' },
        { label: 'Points de service', value: '150+' },
        { label: 'Points de service', value: '150+' },
        { label: 'Couverture nationale', value: '95%' }
    ]

    return (
        <section id="presentation-services-postaux" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-12 items-center">
                    <div className="lg:w-1/2">
                        <h2 className="text-5xl font-bold text-[#00667E] mb-6">Présentation du secteur postal</h2>
                        <p className="leading-relaxed text-2xl mb-8">
                            Le secteur postal togolais est régi par l'ARCEP dans le but de garantir un service universel de qualité, accessible à tous les citoyens. La régulation vise ici à promouvoir la concurrence, l'innovation et la protection des consommateurs dans le domaine postal.
                            Les services postaux incluent le courrier traditionnel, les colis, la logistique express, les services financiers postaux et les solutions de distribution moderne. L'ARCEP supervise l'ensemble des opérateurs pour assurer le respect des normes de qualité et de sécurité.
                        </p>
                    </div>
                    <div className="lg:w-1/2 grid grid-cols-2 gap-4 w-full">
                        {stats.map((stat, index) => (
                            <div key={index} className="bg-gray-50 p-8 rounded-xl text-center border border-gray-100">
                                <div className="text-3xl font-bold text-[#00667E] mb-2">{stat.value}</div>
                                <div className="text-sm text-gray-500">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
