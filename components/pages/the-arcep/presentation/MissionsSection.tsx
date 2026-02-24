"use client";

import { useState, useEffect, useRef } from "react";
import PresentationSectionHeader from "../PresentationSectionHeader";
import { Separator } from "@/components/ui/separator";

export default function MissionsSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const pairRefs = useRef<(HTMLDivElement | null)[]>([]);

    const sidebarLinks = [
        { label: "Missions", index: 0 },
        { label: "Historique et Vision", index: 1 },
        { label: "Organisation", index: 2 },
    ];

    const missions = [
        {
            img: "/images/illu4.png",
            title: "Autorité déléguée pour la certification électronique",
            description: [
                "Détails sur la Loi n°2017-007 et le Décret n°2018-062/PR concernant les transactions électroniques et l'établissement d'une autorité de certification électronique.",
                "Responsabilités incluant l'accréditation et le contrôle des prestataires de services de certification électronique (PSCE) qui délivrent des certificats pour les signatures électroniques pour les particuliers et les entités.",
                "Certification des prestataires de services de confiance électronique en tant que prestataires de services de confiance qualifiés (PSCQ)."
            ]
        },
        {
            img: "/images/illu2.png",
            title: "Gestion des ressources",
            description: [
                "Gestion et contrôle des fréquences radioélectriques.",
                "Attribution et contrôle des fréquences radioélectriques selon le Plan National d'Attribution des Fréquences (PNAF), à l'exclusion des services audiovisuels et de défense.",
                "Collaboration avec des entités comme l'Agence Nationale de l'Aviation Civile (ANAC) pour les fréquences aéronautiques.",
                "Gestion du plan de numérotation, incluant son adoption, sa gestion et l'attribution des ressources.",
                "Gestion du domaine Internet national \".tg\", incluant la gestion administrative et technique du registre, l'accréditation des registraires et l'adhésion à la charte de nommage \".tg\"."
            ]
        },
        {
            img: "/images/illu3.png",
            title: "Délivrance des autorisations pour les réseaux indépendants – agréments d'équipements terminaux et agréments d'installateurs – Certificat d'enregistrement pour les fournisseurs de services à valeur ajoutée",
            description: [
                "Autorisation des réseaux indépendants pour usage privé ou partagé, mentionnant spécifiquement les entreprises, les banques et les organisations internationales."
            ]
        },
        {
            img: "/images/illu5.png",
            title: "Protection des intérêts des consommateurs",
            description: [
                "Collecte et traitement des plaintes et réclamations des consommateurs.",
                "Résolution des litiges entre opérateurs et consommateurs."
            ]
        },
        {
            img: "/images/illu1.png",
            title: "Représentation de l’Etat et coopération internationale",
            description: [
                "Représenter l’Etat auprès des institutions internationales et régionales pour le compte des deux secteurs, notamment l’Union Internationale des Télécommunications (UIT) et l’Union Postale Universelle (UPU) ;",
                "Participer aux travaux des organisations internationales et régionales dans les domaines de postes et de communications électroniques, notamment, le Conseil Africain des régulateurs de l’Alliance Smart Africa, le Comité des Régulateurs nationaux de télécommunications des États Membres de l’UEMOA (CRTEL), le réseau francophone des régulateurs des télécommunications (FRATEL)."
            ]
        },
        {
            img: "/images/illu.png",
            title: "Gestion et contrôle des opérateurs autorisés par le Gouvernement pour établir et exploiter des réseaux et services ouverts au public",
            description: [
                "Négocier les cahiers des charges avec les exploitants de réseaux et services ouverts au public ;",
                "Contrôler les obligations inscrites aux cahiers des charges des opérateurs exploitant les réseaux et services ouverts au public ;",
                "Approuver les catalogues d’interconnexion et d’accès des opérateurs ;",
                "Régler les différends entre opérateurs."
            ]
        }
    ];

    // Grouper les missions par paires pour le scroll deux à deux
    const missionPairs = [];
    for (let i = 0; i < missions.length; i += 2) {
        missionPairs.push(missions.slice(i, i + 2));
    }

    // Détecter quelle paire est visible lors du scroll
    useEffect(() => {
        const observerOptions = {
            root: null, // Observer dans le viewport de la page
            rootMargin: '-100px 0px -60% 0px',
            threshold: 0,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const index = pairRefs.current.indexOf(entry.target as HTMLDivElement);
                    if (index !== -1) {
                        setActiveIndex(index);
                    }
                }
            });
        }, observerOptions);

        // Observer chaque paire
        pairRefs.current.forEach((ref) => {
            if (ref) {
                observer.observe(ref);
            }
        });

        return () => {
            observer.disconnect();
        };
    }, [missionPairs.length]);

    const scrollToPair = (index: number) => {
        const targetRef = pairRefs.current[index];
        if (targetRef) {
            targetRef.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="missions" className="bg-white py-12 md:py-20 mx-6">
            <div className="container mx-auto">
                {/* Header */}
                <PresentationSectionHeader
                    title="L'Arcep - Missions"
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 64 64" fill="none">
                            <path d="M37.834 34.414L62 32L37.834 29.583L53.214 10.786L34.416 26.167L32 2L29.583 26.167L10.786 10.786L26.166 29.583L2 32L26.166 34.414L10.786 53.213L29.583 37.834L32 62L34.416 37.834L53.214 53.213L37.834 34.414Z" fill="white" />
                        </svg>
                    }
                />

                <div className="flex flex-col md:flex-row gap-8 md:gap-12"> 
                    <aside className="w-full md:w-[280px] flex-shrink-0 md:sticky md:top-20 md:h-screen md:flex md:items-start md:pt-8">
                        <nav className="space-y-1 w-full">
                            {sidebarLinks.map((link) => (
                                <button
                                    key={link.label}
                                    onClick={() => scrollToPair(link.index)}
                                    className={`relative block w-full text-left py-4 px-0 text-base font-semibold transition-all cursor-pointer ${activeIndex === link.index
                                        ? "text-black text-xl after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[5px] after:bg-gradient-to-r after:from-black after:to-transparent"
                                        : "text-gray-400 hover:text-gray-600"
                                        }`}
                                >
                                    {link.label}
                                </button>
                            ))}
                        </nav>
                    </aside>

                    <div className="flex-1">
                        <div className="space-y-8 md:space-y-12 py-4 md:pl-16">
                            {missionPairs.map((pair, pairIndex) => (
                                <div
                                    key={pairIndex}
                                    ref={(el) => {
                                        pairRefs.current[pairIndex] = el;
                                    }}
                                    className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
                                    style={{ scrollSnapAlign: 'start' }}
                                >
                                    {pair.map((mission, missionIndex) => (
                                        <div
                                            key={pairIndex * 2 + missionIndex}
                                            className="bg-[#F3FAFC] border border-gray-100 rounded-lg hover:shadow-md transition-shadow"
                                        >
                                            <div className="mb-4 text-[#66A7BD]">
                                                <img
                                                    src={mission.img}
                                                    alt={mission.title}
                                                    className="w-full rounded-t-lg"
                                                />
                                            </div>

                                            <h3 className="text-lg md:text-xl font-bold text-[#046F86] mb-4 leading-tight px-6">
                                                {mission.title}
                                            </h3>

                                            <ul className="space-y-2 px-6 pb-4">
                                                {mission.description.map((item, idx) => (
                                                    <li key={idx} className="text-sm md:text-base text-gray-600 leading-relaxed flex items-start">
                                                        <span className="mr-2 text-[#046F86]">•</span>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                    {pair.length === 1 && <div></div>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="container mx-auto">
                <Separator className="text-gray-200 mt-28" />
            </div>
        </section>
    );
}
