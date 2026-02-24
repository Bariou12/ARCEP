'use client'

import Image from 'next/image'

export function ReportsStatistics() {
    const categories = [
        {
            title: "Rapports",
            color: "bg-[#00667E]",
            image: "/images/regulator-eye-cover.png", // Using existing image
            description: "RAPPORT D'ACTIVITÉS - EXERCICE 2025"
        },
        {
            title: "Études/Enquêtes",
            color: "bg-[#489DB6]",
            image: "/images/yas.png", // Using existing image
            description: "ANALYSE COMPARATIVE DES INDICATEURS CLÉS"
        },
        {
            title: "Évol. du marché des CE",
            color: "bg-[#FF7300]",
            image: "/images/market.png", // Using existing image
            description: "EVOLUTION DU NOMBRE D'ABONNÉS"
        }
    ]

    return (
        <section id="rapports-statistiques" className="py-24 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#00667E] mb-6">
                        Rapports et statistiques du secteur
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Consultez la base de données officielle et légale regroupant l'ensemble des acteurs, des autorisations et des ressources critiques du secteur.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {categories.map((category, index) => (
                        <div 
                            key={index} 
                            className={`${category.color} rounded-[32px] p-8 flex flex-col h-[500px] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group`}
                        >
                            <h3 className="text-2xl font-bold text-white mb-8 text-center">
                                {category.title}
                            </h3>
                            
                            <div className="flex-1 relative bg-white rounded-2xl overflow-hidden shadow-inner p-4 flex items-center justify-center">
                                <div className="relative w-full h-full transform group-hover:scale-105 transition-transform duration-500">
                                    <Image
                                        src={category.image}
                                        alt={category.title}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                
                                {/* Overlay with description */}
                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                    <p className="text-[10px] font-bold text-gray-800 bg-white/90 px-3 py-1 rounded-full">
                                        {category.description}
                                    </p>
                                </div>
                            </div>
                            
                            <div className="mt-8 flex justify-center">
                                <div className="w-12 h-1 bg-white/30 rounded-full group-hover:w-20 transition-all duration-300" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
