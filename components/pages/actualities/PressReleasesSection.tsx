import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import Link from 'next/link';

const pressReleases = [
    {
        id: '1',
        title: "Mise à jour de l'infrastructure sécurité IT",
        date: "20 Janvier 2025",
        image: "/images/Image_Container.png"
    },
    {
        id: '2',
        title: "Développement d'une application mobile pour la gestion du temps",
        date: "10 Novembre 2024",
        image: "/images/axe5.jpg"
    },
    {
        id: '3',
        title: "ARMP pour l'acquisition de logiciel de gestion centralisée de projets",
        date: "5 Octobre 2023",
        image: "/images/axe2.jpg"
    },
    {
        id: '4',
        title: "Intégration d'un système de feedback client",
        date: "10 Février 2023",
        image: "/images/Image_Container.png"
    }
];

export function PressReleasesSection() {
    return (
        <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#00667E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                    </svg>
                    <h2 className="md:text-5xl text-xl font-bold text-primary">Communiqués de Presse</h2>
                </div>
                <Link
                    href="/actualities/communiques-presse"
                    className="bg-black text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
                >
                    Voir tout
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pressReleases.map((release) => (
                    <Link
                        key={release.id}
                        href={`/actualities/communiques-presse/${release.id}`}
                        className="block group"
                    >
                        <div className="flex flex-col md:flex-row gap-4 items-start">
                            <div className="relative md:w-1/3 w-full h-32 flex-shrink-0">
                                <Image
                                    src={release.image}
                                    alt={release.title}
                                    fill
                                    className="object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex-1 items-center justify-center">
                                <h3 className="text-lg font-semibold text-primary mb-2 group-hover:underline line-clamp-2">
                                    {release.title}
                                </h3>
                                <p className="text-sm">
                                    {release.date}
                                </p>
                            </div>
                        </div>
                    </Link>
                ))}
                
            </div>
            <Separator className="my-24"/>
        </section>
    );
}

