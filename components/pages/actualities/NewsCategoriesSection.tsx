import Link from 'next/link';
import Image from 'next/image';

const categories = [
    {
        id: 'marches-publics',
        title: "Marchés Publics & Avis d'Appel d'Offres (AOO / ADRP / ADP)",
        bgColor: '#E0F2FE',
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
        href: "/actualities/marches-publics"
    },
    {
        id: 'avis-annonces',
        title: "Avis & Annonces Institutionnelles",
        bgColor: '#FFFFFF',
        image: "/images/axe2.jpg",
        href: "/actualities/avis-annonces"
    },
    {
        id: 'communiques-presse',
        title: "Communiqués de Presse & Actualités du Secteur",
        bgColor: '#F3F4F6',
       image: "/images/axe2.jpg",
        href: "/actualities/communiques-presse"
    },
    {
        id: 'rapports-etudes',
        title: "Rapports & Études",
        bgColor: '#D1FAE5',
        image: "/images/axe2.jpg",
        href: "/actualities/rapports-etudes"
    }
];

export function NewsCategoriesSection() {
    return (
        <section className="mb-16">
            <div className='flex gap-3 items-center mb-6'>
                <svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72" fill="none">
                    <path d="M49.5 54H22.5C21.3065 54 20.1619 53.5259 19.318 52.682C18.4741 51.8381 18 50.6935 18 49.5V22.5C18 21.3065 18.4741 20.1619 19.318 19.318C20.1619 18.4741 21.3065 18 22.5 18H49.5C50.6935 18 51.8381 18.4741 52.682 19.318C53.5259 20.1619 54 21.3065 54 22.5V49.5C54 50.6935 53.5259 51.8381 52.682 52.682C51.8381 53.5259 50.6935 54 49.5 54ZM22.5 22.5V49.5H49.5V22.5H22.5ZM18 67.5H9C7.80653 67.5 6.66193 67.0259 5.81802 66.182C4.97411 65.3381 4.5 64.1935 4.5 63V9C4.5 7.80653 4.97411 6.66193 5.81802 5.81802C6.66193 4.97411 7.80653 4.5 9 4.5H18V9H9V63H18V67.5ZM63 67.5H54V63H63V9H54V4.5H63C64.1935 4.5 65.3381 4.97411 66.182 5.81802C67.0259 6.66193 67.5 7.80653 67.5 9V63C67.5 64.1935 67.0259 65.3381 66.182 66.182C65.3381 67.0259 64.1935 67.5 63 67.5Z" fill="#00667E" />
                </svg>
                <h2 className="md:text-5xl font-bold  text-primary">Toutes les actualités, par catégorie</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {categories.map((category) => (
                    <Link
                        key={category.id}
                        href={category.href}
                        className="block group relative rounded-lg overflow-hidden h-64 border border-gray-200 hover:shadow-lg transition-all"
                        style={{ backgroundColor: category.bgColor }}
                    >
                        {category.image && (
                            <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
                                <Image
                                    src={category.image}
                                    alt={category.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        )}
                        <div className="relative h-full flex flex-col justify-between p-6">
                            <h3 className="text-xl font-semibold text-[#105495] mb-4 line-clamp-3">
                                {category.title}
                            </h3>
                            <div className="flex justify-center">
                                <span className="text-black px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
                                    Tout voir →
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

