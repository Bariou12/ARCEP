import Image from 'next/image';
import Link from 'next/link';

const featuredArticle = {
    id: '1',
    title: "Plusieurs prestataires de services de confiance ont été accrédités et qualifiés par l'ARCEP.",
    description: "L'ARCEP a procédé à l'accréditation et à la qualification de plusieurs prestataires de services de confiance, renforçant ainsi l'écosystème numérique du pays. Ces prestataires offrent désormais des services certifiés en matière de signature électronique, d'horodatage et d'authentification forte.",
    image: "/images/Image_citoyen.png",
    date: "15 Janvier 2025",
    category: "À la une"
};

const secondaryArticles = [
    {
        id: '2',
        title: "Modernisation des infrastructures: lancement d'un nouveau marché p...",
        description: "L'ARCEP ouvre un appel à concurrence pour soutenir la modernisation des infrastructures techniques utilisées dans les servic...",
        image: "/images/profil4.png",
        date: "10 Janvier 2025",
        category: "Marchés Publics"
    },
    {
        id: '3',
        title: "Modernisation des infrastructures: lancement d'un nouveau marché p...",
        description: "L'ARCEP ouvre un appel à concurrence pour soutenir la modernisation des infrastructures techniques utilisées dans les servic...",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
        date: "10 Janvier 2025",
        category: "Marchés Publics"
    },
    {
        id: '4',
        title: "Modernisation des infrastructures: lancement d'un nouveau marché p...",
        description: "L'ARCEP ouvre un appel à concurrence pour soutenir la modernisation des infrastructures techniques utilisées dans les servic...",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
        date: "10 Janvier 2025",
        category: "Marchés Publics"
    },
    {
        id: '5',
        title: "Modernisation des infrastructures: lancement d'un nouveau marché p...",
        description: "L'ARCEP ouvre un appel à concurrence pour soutenir la modernisation des infrastructures techniques utilisées dans les servic...",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
        date: "10 Janvier 2025",
        category: "Marchés Publics"
    }
];

export function FeaturedSection() {
    return (
        <section className="mb-16">
            <h2 className="text-6xl font-bold mb-6 text-primary">À la une</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Featured Article */}
                <div className="lg:col-span-2">
                    <Link href={`/actualities/${featuredArticle.id}`} className="block group">
                        <div className="relative h-[500px] rounded-lg overflow-hidden shadow-lg">
                            <Image
                                src={featuredArticle.image}
                                alt={featuredArticle.title}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute top-4 left-4 z-10">
                                <span className="bg-[#FF7300] text-white px-4 py-2 rounded-full text-sm font-semibold">
                                    {featuredArticle.category}
                                </span>
                            </div>

                        </div>
                        <div className=" bg-white pt-6">
                            <h3 className="text-primary text-2xl font-bold mb-3 line-clamp-2">
                                {featuredArticle.title}
                            </h3>
                            <p className="text-tertiary text-base line-clamp-3 mb-3">
                                {featuredArticle.description}
                            </p>
                            <p className="text-secondary text-sm">
                                {featuredArticle.date}
                            </p>
                        </div>
                    </Link>
                </div>

                {/* Secondary Articles Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {secondaryArticles.map((article) => (
                        <Link
                            key={article.id}
                            href={`/actualities/${article.id}`}
                            className="block group"
                        >
                            <div className="relative h-[180px] rounded-lg overflow-hidden mb-2">
                                <Image
                                    src={article.image}
                                    alt={article.title}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />

                            </div>
                            <div className="">
                                <span className="bg-[#FCE8E1] text-[#FF6B35] px-2 py-1 rounded text-xs font-medium">
                                    {article.category}
                                </span>
                            </div>

                            <h4 className="text-sm font-semibold mb-1 line-clamp-2 group-hover:underline">
                                {article.title}
                            </h4>
                            <p className="text-xs text-tertiary line-clamp-2 mb-1">
                                {article.description}
                            </p>
                            <p className="text-xs ">
                                {article.date}
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

