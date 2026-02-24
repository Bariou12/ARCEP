'use client'

import Image from 'next/image'

const news = [
    {
        title: "Plusieurs prestataires de services de confiance ont été accrédités et qualifiés par l'ARCEP,",
        excerpt: "Conformément au cadre légal en vigueur, de nouveaux prestataires ont été rigoureusement évalués et jugés aptes à fournir des services fiables en matière de signature électronique, d'horodatage, d'authentification et de certificats numériques. Cette accréditation renforce l'écosystème numérique national et garantit aux entreprises des solutions sécurisées et conformes.",
        image: "/images/act1.jpg",
        category: "Réforme",
        featured: true
    },
    {
        title: "Modernisation des infrastructures : lancement d'un nouveau marché p...",
        excerpt: "L'ARCEP ouvre un appel à concurrence pour soutenir la modernisation des infrastructures techniques utilisées dans les servic...",
        image: "/images/act2.png",
        category: "Marchés Publics"
    },
    {
        title: "Rencontre d'échanges et de partage entre acteurs du secteur numérique",
        excerpt: "L'ARCEP a réuni les principaux acteurs institutionnels, opérateurs et partenaires techniques pour une série d'échanges stratégiques autou...",
        image: "/images/act3.jpg",
        category: "Collaboration"
    },
    {
        title: "Renforcement des capacités : visite technique des opérateurs au centr...",
        excerpt: "L'ARCEP a accueilli plusieurs représentants d'opérateurs pour une session d'échanges techniques au sein du centre de supervision. Cette...",
        image: "/images/axe4.jpg",
        category: "Marchés Publics"
    },
    {
        title: "Publication d'une nouvelle décision réglementaire du Conseil de l'ARCEP",
        excerpt: "Une nouvelle décision encadrant les obligations des acteurs du secteur numérique vient d'être publiée. Elle vise à renforcer la conformité, proté...",
        image: "/images/axe5.jpg",
        category: "Marchés Publics"
    }
]

export default function LatestNewsPro() {
    const featuredNews = news.find(item => item.featured)
    const otherNews = news.filter(item => !item.featured)

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-16">
                    <h2 className="text-2xl md:text-5xl font-black text-black">Actualités</h2>
                    <button className="bg-primary text-white px-1 md:px-2 py-1.5 rounded font-medium flex items-center gap-2">
                        Toute l'actualité <span className="text-xs">→</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Featured News (Left) */}
                    {featuredNews && (
                        <div className="group cursor-pointer">
                            <div className="relative aspect-[1.4/1] rounded-2xl overflow-hidden mb-6 shadow-sm">
                                <Image
                                    src={featuredNews.image}
                                    alt={featuredNews.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    unoptimized
                                />
                            </div>
                            <div className="space-y-4">
                                <span className="inline-block bg-[#FFE4DE] text-[#FF8468] px-3 py-1 rounded-full text-xs font-bold">
                                    {featuredNews.category}
                                </span>
                                <h3 className="text-2xl font-bold text-black leading-tight transition-colors">
                                    {featuredNews.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                                    {featuredNews.excerpt}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Other News Grid (Right) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                        {otherNews.map((item, index) => (
                            <div key={index} className="group cursor-pointer">
                                <div className="relative aspect-[1.4/1] rounded-2xl overflow-hidden mb-4 shadow-sm">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        unoptimized
                                    />
                                </div>
                                <div className="space-y-3">
                                    <span className="inline-block bg-[#FFE4DE] text-[#FF8468] px-3 py-1 rounded-full text-xs font-bold">
                                        {item.category}
                                    </span>
                                    <h3 className="text-[17px] font-bold text-black leading-snug transition-colors line-clamp-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
                                        {item.excerpt}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
