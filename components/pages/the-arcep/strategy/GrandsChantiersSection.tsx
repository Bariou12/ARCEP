"use client";

import { useState, useEffect, useRef } from "react";
import PresentationSectionHeader from "@/components/pages/the-arcep/PresentationSectionHeader";
import NextPageLink from "@/components/shared/NextPageLink";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function GrandsChantiersSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const sidebarLinks = [
        { label: "Axe 1", index: 0 },
        { label: "Axe 2", index: 1 },
        { label: "Axe 3", index: 2 },
        { label: "Axe 4", index: 3 },
        { label: "Axe 5", index: 4 },
    ];

    const sections = [
        {
            title: "Un plan opérationnel ambitieux pour une régulation au service de tous",
            description: "Afin de concrétiser son ambition de « promouvoir l’accès aux services numériques par une régulation par tous et pour tous », l’ARCEP s’est dotée d’un Plan opérationnel comportant vingt-six orientations stratégiques et quatre-vingt-deux chantiers tout aussi importants les uns que les autres et qui sont intrinsèquement liés dans une cohérence stratégique. Voici présentés ici les orientations stratégiques les plus significatives et qui, pour certaines, ont été déjà amorcées en 2021 :",
            axe: "Axe 1",
            titre: "Transformation digitale de l'ARCEP et modernisation de la gouvernance",
            sousPoints: [
                "Digitaliser et moderniser la gouvernance ;",
                "Renforcer les capacités des ressources humaines de l'ARCEP ;",
                "Améliorer les processus métiers jusqu'au volet juridique objectifs et procédure à la gestion de changement ;",
                "Mettre en place un centre de supervision de la couverture/QoS et un observatoire 360° du marché ;",
                "Renforcer les ressources financières de l'ARCEP et améliorer le taux de recouvrement ;",
                "Promouvoir une stratégie efficiente de communication."
            ],
            imageSrc: "/images/axe1.jpg",
        },
        {
            axe: "Axe 2",
            titre: "Modernisation et opérationnalisation du cadre réglementaire des communications électroniques et des postes",
            description: "Opérationnaliser les missions de l'ARCEP prévues par le cadre réglementaire des communications électroniques ;",
            sousPoints: [
                "Adapter et enrichir les textes réglementaires des communications électroniques ;",
                "Réformer et moderniser le cadre législatif et réglementaire des postes ;",
                "Promouvoir la digitalisation des services et usage postaux ;",
                "Mettre en œuvre une nouvelle stratégie de service postal universel ;",
                "Dynamiser une coopération proactive avec les Autorités de régulation et partenaires de référence."
            ],
            imageSrc: "/images/axe2.jpg",
        },
        {
            axe: "Axe 3",
            titre: "Dynamisation de la concurrence, de l'innovation TIC et de la régulation par la donnée",
            sousPoints: [
                "Mettre en œuvre des leviers réglementaires de la concurrence ;",
                "Mettre en œuvre une régulation judicielle ;",
                "Mettre en œuvre la régulation par la data (QoS, couverture et tarifs) ;",
                "Mettre en place la chaîne de confiance ;",
                "Promouvoir l'entrepreneuriat numérique et l'innovation."
            ],
            imageSrc: "/images/axe3.jpg",
        },
        {
            axe: "Axe 4",
            titre: "Contribution à l'accélération de la couverture nationale et de l'accès universel au très haut débit pour le territoire et pour tous",
            sousPoints: [
                "Développer les accès Internet mobiles à très haut-débit sur le territoire pour un taux de couverture de 100% ;",
                "Accélérer la couverture nationale en réseau du Haut départ ;",
                "Aligner la qualité de service sur les standards internationaux ;",
                "Disposer d'une cartographie numérique des réseaux et services ;",
                "Mettre en œuvre le service universel :",
                "Axe 5: Renforcement de la protection des droits des consommateurs",
                "Renforcer le partenariat avec les associations de consommateurs ;",
                "Améliorer la performance du centre de contact de l'ARCEP ;",
                "Digitaliser le processus de traitement des réclamations ;",
                "Mettre les consommateurs au cœur de la régulation."
            ],
            imageSrc: "/images/axe4.jpg",
        },
        {
            axe: "Axe 5",
            titre: "Renforcement de la protection des droits des consommateurs",
            sousPoints: [
                "Renforcer le partenariat avec les associations de consommateurs ;",
                "Améliorer la performance du centre de contact de l'ARCEP ;",
                "Digitaliser le processus de traitement des réclamations ;",
                "Mettre les consommateurs au cœur de la régulation."
            ],
            imageSrc: "/images/axe5.jpg",
        }
    ];

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-100px 0px -60% 0px',
            threshold: 0,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const index = contentRefs.current.indexOf(entry.target as HTMLDivElement);
                    if (index !== -1) {
                        setActiveIndex(index);
                    }
                }
            });
        }, observerOptions);

        contentRefs.current.forEach((ref) => {
            if (ref) {
                observer.observe(ref);
            }
        });

        return () => {
            observer.disconnect();
        };
    }, [sections.length]);

    const scrollToSection = (index: number) => {
        const targetRef = contentRefs.current[index];
        if (targetRef) {
            targetRef.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="grands-chantiers" className="py-12 md:py-20 mx-6">
            <div className="container mx-auto">

                <PresentationSectionHeader
                    title="Grands chantiers de la triennale"
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 64 64" fill="none">
                            <path d="M12 8H52V16H12V8ZM8 20H56V28H8V20ZM12 32H52V40H12V32ZM8 44H56V52H8V44Z"
                                fill="white" />
                        </svg>
                    }
                />

                <div className="flex flex-col md:flex-row gap-8 md:gap-12">

                    <aside
                        className="w-full md:w-[280px] flex-shrink-0 md:sticky md:top-20 md:h-screen md:flex md:items-start md:pt-8">
                        <nav className="space-y-1 w-full">
                            {sidebarLinks.map((link) => (
                                <button
                                    key={link.label}
                                    onClick={() => scrollToSection(link.index)}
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
                        <div className="space-y-12 md:space-y-16 py-4">
                            {sections.map((section, index) => (
                                <div
                                    key={index}
                                    ref={(el) => {
                                        contentRefs.current[index] = el;
                                    }}
                                    className="overflow-hidden"
                                    style={{ scrollSnapAlign: "start" }}
                                >
                                    <div className="text-black">
                                        <span className="text-2xl font-bold">{section.title}</span>
                                        <p className="my-3">{section.description}</p>
                                    </div>
                                    {/* Axe Header */}
                                    <div className="mb-6">
                                        <h2 className="text-3xl font-bold text-black mb-4">
                                            {section.axe}
                                        </h2>
                                        <h3 className="text-xl font-semibold text-black leading-relaxed">
                                            {section.titre}
                                        </h3>
                                    </div>

                                    {section.description && (
                                        <p className="text-gray-700 mb-4 leading-relaxed">
                                            {section.description}
                                        </p>
                                    )}

                                    {/* Liste des sous-points */}
                                    <ul className="space-y-3 ml-4">
                                        {section.sousPoints.map((point, idx) => (
                                            <li key={idx} className="flex items-start">
                                                <span className="text-[#046F86] mr-3 mt-1">•</span>
                                                <span className="text-gray-700 leading-relaxed text-base">
                                                    {point}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="ml-4 flex justify-center items-center mt-4">
                                        <img src={section.imageSrc} alt=""
                                            className="w-full h-[460px] object-cover rounded-lg" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <FooterWaveColor color="#f9fafb" />
        </section>
    );
}
