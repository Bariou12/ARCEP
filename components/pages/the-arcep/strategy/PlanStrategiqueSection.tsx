"use client";

import { useState, useEffect, useRef } from "react";
import PresentationSectionHeader from "@/components/pages/the-arcep/PresentationSectionHeader";

export default function PlanStrategiqueSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const sidebarLinks = [
        { label: "Poser les bases du numérique", index: 0 },
    ];

    const sections = [
        {
            title: "Poser les bases d'un numérique accessible, abordable et de qualité",
            content: [
                "Depuis son lancement en 2004, l'ARCEP s'est employée avec les opérateurs, l'ARCEP conformément aux prérequises qui lui sont dévolues par le cadre réglementaire, du droit de répondre aux attentes nationales et évolutives des consommateurs pour des prestations accessibles, abordables et de qualité. L'ARCEP a assumé sa mission principale de régulation, tout en s'appuyant sur son savoir-faire, dont d'innover son modèle en s'inscrivant résolument dans l'innovation et en laissant privée d'agilité organisationnelle et de réactivité. (Loi 2012-018 du 16 juillet 2012)",
                "Dans cette optique, l'ARCEP a inscrit au cœur de sa vision, la transformation digitale. En effet, celle-ci constitue un leçu commun partant ailleurs, une véritable opportunité et un moyen d'atteindre les objectifs fixés aux différents secteurs d'activité. C'est pourquoi, l'ARCEP a défini, aux terme d'un exercice participatif et inclusif, un plan stratégique qui demeure pertinent. A moyen terme, de réaliser la triple ambition de la couverture nationale du territoire jusqu'à elle-même: à prix abordable avec une qualité de service de classe mondiale et un écosystème numérique pleinement développé, tels sont les axes que l'ARCEP traduit dans son plan stratégique 2021-2023 comme suit : « Promouvoir l'accès aux services numériques par une régulation au service de tous et pour tous ».",
                "Le Plan Stratégique 2021-2023 comprend ainsi cinq (05) axes stratégiques, vingt-six (26) orientations stratégiques, déclinées en quatre-vingt-deux (82) chambres opérationnels. Les axes stratégiques retenus sont :"
            ],
            axes: [
                "Transformation digitale de l'ARCEP et modernisation de la gouvernance",
                "Modernisation et opérationnalisation du cadre règlementaire des communications électroniques et des postes ;",
                "Optimisation de la connaissance de l'écosystème de l'innovation TIC et de la régulation par la donnée ;",
                "Contribution à l'accélération de la couverture nationale et de l'accès universel au très haut débit."
            ],
            document: {
                titre: "Télécharger le plan Stratégique 2021-2023",
                image: "/images/plan-strategique.jpg", // Vous devrez ajouter cette image
                lien: "#" // Mettre le lien réel vers le PDF
            }
        }
    ];

    // Détecter quelle section est visible lors du scroll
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
        <section id="plan-strategique" className="bg-white py-12 md:py-20 mx-6">
            <div className="container mx-auto">
                {/* Header */}
                <PresentationSectionHeader
                    title="Plan stratégique"
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">
                            <path d="M10.6667 27.8969L0 21.8133V9.64267L10.6667 3.55556L21.3333 9.64267V21.8133L10.6667 27.8969ZM10.6667 23.8222L17.7778 19.776V11.68L10.6667 7.63022L3.55556 11.68V19.776L10.6667 23.8222ZM47.1822 28.192V24.096L56.8889 29.7458V52.5831L37.3333 64L17.7778 52.5796V29.7458L27.4844 24.096V28.192L21.3333 31.7831V50.5529L37.3333 59.8329L53.3333 50.5529V31.7796L47.1822 28.192ZM35.5556 39.1111V0H64L58.1191 8.88889L64 17.7778H39.1111V39.1111H35.5556Z" fill="white" />
                        </svg>
                    }
                />

                <div className="flex flex-col md:flex-row gap-8 md:gap-12">
                    {/* Left Sidebar Navigation */}
                    <aside className="w-full md:w-[280px] flex-shrink-0 md:sticky md:top-20 md:h-screen md:flex md:items-start md:pt-8">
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
                        <div className="space-y-8 md:space-y-12">
                            {sections.map((section, index) => (
                                <div
                                    key={index}
                                    ref={(el) => {
                                        contentRefs.current[index] = el;
                                    }}
                                    className="bg-white overflow-hidden"
                                    style={{ scrollSnapAlign: "start" }}
                                >
                                    <div className="">
                                        <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">
                                            {section.title}
                                        </h2>
                                    </div>

                                    <div className="md:px-8">
                                        {/* Contenu textuel */}
                                        <div className="prose prose-lg max-w-none mb-6">
                                            {section.content.map((paragraph, idx) => (
                                                <p
                                                    key={idx}
                                                    className="text-gray-700 leading-relaxed mb-4 text-base md:text-lg"
                                                >
                                                    {paragraph}
                                                </p>
                                            ))}
                                        </div>

                                        {/* Liste des axes stratégiques */}
                                        {section.axes && (
                                            <ul className="space-y-3 mb-8 ml-4">
                                                {section.axes.map((axe, idx) => (
                                                    <li key={idx} className="flex items-start">
                                                        <span className="text-[#046F86] mr-3 mt-1">•</span>
                                                        <span className="text-gray-700 leading-relaxed text-base md:text-lg">
                                                            {axe}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {/* Section téléchargement */}
                                        {section.document && (
                                            <div className="mt-12 bg-gray-50 rounded-xl p-8">
                                                {/* Section téléchargement - Style Mockup */}
                                                {section.document && (
                                                    <div className="mt-12 flex flex-col items-center">
                                                        <div className="relative group w-full max-w-sm">
                                                            {/* Card simulating the booklet look */}
                                                            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-105">
                                                                <div className="absolute inset-0 bg-gradient-to-br from-[#21BEE5] to-[#046F86] p-8 flex flex-col items-center justify-center text-center">
                                                                    <div className="mb-6 transform transition-transform duration-700 group-hover:rotate-12">
                                                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-24 h-24 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                                                        </svg>
                                                                    </div>
                                                                    <h4 className="text-white text-xl font-medium mb-1 uppercase tracking-widest">Plan Stratégique</h4>
                                                                    <div className="w-12 h-1 bg-white/30 mb-2"></div>
                                                                    <p className="text-white text-4xl font-black">2021-2023</p>
                                                                </div>
                                                                {/* Glossy overlay */}
                                                                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
                                                            </div>

                                                            {/* Download Button Overlapping */}
                                                            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2">
                                                                <a
                                                                    href={section.document.lien}
                                                                    className="bg-white text-[#046F86] hover:bg-[#046F86] hover:text-white font-bold px-10 py-4 rounded-full shadow-xl transition-all duration-300 flex items-center gap-3 border-2 border-[#046F86]"
                                                                    download
                                                                >
                                                                    <span>Télécharger</span>
                                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3" />
                                                                    </svg>
                                                                </a>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
