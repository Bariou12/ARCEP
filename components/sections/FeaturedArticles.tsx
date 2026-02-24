import ArticleCard from '@/components/ui/ArticleCard'
import SectionTitle from "@/components/shared/SectionTitle";

export default function FeaturedArticles() {
    const articles = [
        {
            id: '1',
            title: 'Renforcement de la sécurité numérique : une nouvelle version des certificats personnels déployée',
            category: 'Sécurité',
            image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&h=400&fit=crop',
            date: '5 Nov. 2024',
            link: '/blog/securite-numerique'
        },
        {
            id: '2',
            title: 'Nouveau rapport sur la qualité des réseaux mobiles en France',
            category: 'Actualité',
            image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop',
            date: '12 Nov. 2024',
            link: '/blog/qualite-reseaux-mobiles'
        },
        {
            id: '3',
            title: 'Fibre optique : les nouveaux objectifs de déploiement pour 2024',
            category: 'Infrastructure',
            image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=400&fit=crop',
            date: '18 Nov. 2024',
            link: '/blog/fibre-optique-2024'
        }
    ]

    return (
        <section className="py-16 md:py-24 bg-white px-4">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#00667E] mb-4">
                        À ne pas manquer
                    </h2>

                    <p
                        className="mt-4"    
                    >
                        Découvrez en un coup d'œil les informations essentielles, les annonces importantes et les
                        messages clés qui peuvent avoir un impact direct sur vos services télécoms et votre expérience
                        numérique.
                    </p>
                </div>

                {/* Grille d'articles - 3 colonnes sur desktop */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {articles.map((article) => (
                        <ArticleCard
                            key={article.id}
                            id={article.id}
                            title={article.title}
                            category={article.category}
                            image={article.image}
                            date={article.date}
                            link={article.link}
                        />
                    ))}
                </div>

                <div className="text-center">
                    <button
                        className="inline-flex bg-[#FF6B35] text-white items-center gap-[5px] hover:opacity-90 transition-opacity cursor-pointer px-4 py-2 rounded-lg"
                    >
                        Voir plus d'articles
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    )
}
