import Image from 'next/image';
import Link from 'next/link';

const tenders = [
    {
        id: '1',
        title: "Cartographie du Réseau Radio",
        description: "Avis d'Appel d'Offres Ouvert pour la mise en place d'une cartographie radioélectrique (RADIOMAP)",
        date: "Publié le 01 Janvier 2025",
        category: "Télécoms",
        image: "/images/market.png"
    },
    {
        id: '2',
        title: "Cartographie du Réseau Radio",
        description: "Avis d'Appel d'Offres Ouvert pour la mise en place d'une cartographie radioélectrique (RADIOMAP)",
        date: "Publié le 01 Janvier 2025",
        category: "Télécoms",
        image: "/images/market.png"
    },
    {
        id: '3',
        title: "Cartographie du Réseau Radio",
        description: "Avis d'Appel d'Offres Ouvert pour la mise en place d'une cartographie radioélectrique (RADIOMAP)",
        date: "Publié le 01 Janvier 2025",
        category: "Télécoms",
        image: "/images/market.png"
    }
];

export function PublicTendersSection() {
    return (
        <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00667E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                    <h2 className="text-2xl md:text-5xl font-bold text-primary">Marchés Publics</h2>
                </div>
                <Link
                    href="/actualities/marches-publics"
                    className="bg-black text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                    Voir tout
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>

            <div className="space-y-4">
                {tenders.map((tender) => (
                    <Link
                        key={tender.id}
                        href={`/actualities/marches-publics/${tender.id}`}
                        className="flex gap-4 p-4 rounded-lg border  hover:shadow-md transition-all group"
                    >
                        <div className="flex-1">
                            <span className="inline-block bg-primary/10 text-[#FF7300] px-2 py-1 rounded text-xs font-medium mb-2">
                                {tender.category}
                            </span>
                            <h3 className="text-lg font-semibold text-primary mb-2 group-hover:underline">
                                {tender.title}
                            </h3>
                            <p className="text-sm text-tertiary mb-2 line-clamp-2">
                                {tender.description}
                            </p>
                            <p className="text-xs text-tertiary">
                                {tender.date}
                            </p>
                        </div>
                        <div className="relative w-20 h-42 md:w-52 md:h-42 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                                src={tender.image}
                                alt={tender.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

