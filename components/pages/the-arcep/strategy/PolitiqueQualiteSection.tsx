"use client";

import { useState, useEffect, useRef } from "react";
import PresentationSectionHeader from "@/components/pages/the-arcep/PresentationSectionHeader";

import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function PolitiqueQualiteSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const sidebarLinks = [
        { label: "Notre engagement", index: 0 },
        { label: "Nos objectifs", index: 1 },
        { label: "Notre mission", index: 2 },
        { label: "Engagement direction", index: 3 },
        { label: "Nos valeurs", index: 4 },
        { label: "Nos principes directeurs", index: 5 },
    ];

    const sections = [
        {
            id: 0,
            title: "Notre engagement",
            content: "La politique qualité de l'ARCEP s'inscrit dans son ambition de devenir une autorité de régulation de référence, garante d'un marché numérique dynamique et inclusif. Nous nous engageons à fournir des services de qualité, en toute transparence et efficacité, pour répondre aux attentes de toutes nos parties prenantes."
        },
        {
            id: 1,
            title: "Nos objectifs",
            content: "Nos objectifs qualité visent l'amélioration continue de nos processus et de notre impact sur l'écosystème numérique :",
            points: [
                "Assurer une régulation proactive et équilibrée du marché ;",
                "Garantir la qualité de service et la protection des consommateurs ;",
                "Promouvoir l'innovation et l'inclusion numérique ;",
                "Renforcer l'efficacité opérationnelle de l'institution."
            ]
        },
        {
            id: 2,
            title: "Notre mission",
            content: "L'ARCEP a pour mission de réguler les secteurs des communications électroniques et des postes au Togo, en veillant au respect des lois et règlements, à la protection des droits des usagers et au développement d'une concurrence saine au profit de l'économie nationale."
        },
        {
            id: 3,
            title: "Engagement direction",
            content: "La Direction Générale s'engage à mobiliser toutes les ressources nécessaires pour la mise en œuvre et le succès de notre système de management de la qualité. Cet engagement se traduit par une écoute active et une volonté constante de progrès.",
            specialBox: {
                title: "Système de Management de la Qualité",
                points: [
                    "Écoute des parties prenantes",
                    "Amélioration continue",
                    "Excellence opérationnelle",
                    "Rigueur et transparence"
                ],
                image: "/images/organigramme/michel.jpg"
            }
        },
        {
            id: 4,
            title: "Nos valeurs",
            content: "Nos actions quotidiennes sont guidées par des valeurs fortes qui forgent notre identité :",
            cards: [
                { label: "O1", title: "Indépendance", description: "Neutralité et impartialité dans nos décisions." },
                { label: "O2", title: "Transparence", description: "Clarté et accessibilité de nos processus." },
                { label: "O3", title: "Intégrité", description: "Éthique et respect des engagements." },
                { label: "O4", title: "Excellence", description: "Recherche constante de la performance." }
            ]
        },
        {
            id: 5,
            title: "Nos principes directeurs",
            content: "Ces principes orientent notre stratégie de régulation et notre mode de fonctionnement interne.",
            certifications: [
                { title: "ISO 9001", year: "2015", label: "Certification Qualité" }
            ]
        }
    ];

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-100px 0px -60% 0px',
            threshold: 0.1,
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
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToSection = (index: number) => {
        const targetRef = contentRefs.current[index];
        if (targetRef) {
            targetRef.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="politique-qualite" className="bg-white py-12 md:py-20 mx-6 ">
            <div className="container mx-auto">
                <PresentationSectionHeader
                    title="Politique qualité"
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 64 64" fill="none">
                            <path d="M32 4L4 16V32C4 44.8 14.4 56.4 32 60C49.6 56.4 60 44.8 60 32V16L32 4ZM32 12C36.4 12 40 15.6 40 20C40 24.4 36.4 28 32 28C27.6 28 24 24.4 24 20C24 15.6 27.6 12 32 12ZM44 44H20V40C20 36 28 33.6 32 33.6C36 33.6 44 36 44 40V44Z" fill="white" />
                        </svg>
                    }
                />

                <div className="flex flex-col md:flex-row gap-8 md:gap-12">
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
                        <div className="space-y-12 md:space-y-16 py-4 md:pl-8">
                            {sections.map((section, index) => (
                                <div
                                    key={index}
                                    ref={(el) => { contentRefs.current[index] = el; }}
                                    className="overflow-hidden"
                                    style={{ scrollSnapAlign: "start" }}
                                >
                                    <h2 className="text-3xl font-bold text-black mb-6">{section.title}</h2>
                                    <p className="text-gray-700 text-lg leading-relaxed mb-6">{section.content}</p>

                                    {section.points && (
                                        <ul className="space-y-3 mb-8 ml-4">
                                            {section.points.map((point, idx) => (
                                                <li key={idx} className="flex items-start">
                                                    <span className="text-[#046F86] mr-3 mt-1">•</span>
                                                    <span className="text-gray-700 text-lg">{point}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {section.specialBox && (
                                        <div className="bg-[#046F86] rounded-xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-xl">
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold mb-4 border-b border-white/20 pb-2">{section.specialBox.title}</h3>
                                                <ul className="space-y-2">
                                                    {section.specialBox.points.map((pt, i) => (
                                                        <li key={i} className="flex items-center gap-2">
                                                            <div className="w-1.5 h-1.5 bg-[#F29E0B] rounded-full"></div>
                                                            <span>{pt}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 border-4 border-white/20 rounded-xl overflow-hidden shadow-2xl">
                                                <img src={section.specialBox.image} alt="Direction" className="w-full h-full object-cover" />
                                            </div>
                                        </div>
                                    )}

                                    {section.id === 4 && (
                                        <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                                            <p className="font-semibold text-gray-800 mb-6 text-lg">
                                                Crédibilité : Fonder toutes les actions de régulation sur des données fiables et vérifiables ;
                                            </p>
                                            <ul className="space-y-4">
                                                {[
                                                    { title: "Transparence", text: "Mettre les informations de régulation à disposition des consommateurs et de toutes autres parties intéressées pertinentes ;" },
                                                    { title: "Motivation", text: "S'appuyer sur des collaborateurs formés, épanouis, motivés et valorisés ;" },
                                                    { title: "Inclusion", text: "Réguler pour tous et avec tous." }
                                                ].map((val, idx) => (
                                                    <li key={idx} className="flex gap-2">
                                                        <span className="text-black font-bold">• {val.title} :</span>
                                                        <span className="text-gray-700">{val.text}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {section.id === 5 && (
                                        <div>
                                            <p className="text-gray-700 mb-8 font-medium">
                                                Pour mettre en œuvre ses objectifs stratégiques conformément aux meilleurs standards internationaux, l'ARCEP s'appuie sur le Système éprouvé de Management Qualité ISO 9001 - 2015 décliné en cinq (5) principaux axes :
                                            </p>

                                            <ul className="space-y-2 mb-12 ml-4 list-disc marker:text-[#046F86]">
                                                {[
                                                    "Généraliser les accès Internet mobiles à très haut débit sur le territoire pour un taux de couverture de 95%",
                                                    "Accélérer la couverture nationale en réseau de fibre optique ;",
                                                    "Aligner la qualité de service sur les standards internationaux ;",
                                                    "Disposer d'une cartographie numérique des réseaux et services ;",
                                                    "Mettre en œuvre le service universel.",
                                                    "Axe 5 : Renforcement de la protection des droits des consommateurs",
                                                    "Renforcer le partenariat avec les associations de consommateurs ;",
                                                    "Améliorer la performance du centre de contact de l'ARCEP ;",
                                                    "Digitaliser le processus de gestion des plaintes ;",
                                                    "Mettre les consommateurs au cœur de la régulation."
                                                ].map((item, i) => (
                                                    <li key={i} className="text-gray-700 pl-2">{item}</li>
                                                ))}
                                            </ul>

                                            <div className="space-y-4">
                                                {/* Axe 1 */}
                                                <div className="flex items-center bg-[#D1DFE4] rounded-full overflow-hidden h-24 relative">
                                                    <div className="bg-[#587B8D] w-24 h-24 rounded-full flex flex-col items-center justify-center text-white shrink-0 absolute left-0 z-10 border-4 border-white">
                                                        <span className="text-3xl font-bold">1</span>
                                                        <span className="text-sm font-bold">PCS</span>
                                                    </div>
                                                    <div className="pl-28 pr-6 py-2">
                                                        <h4 className="font-bold text-[#046F86] text-xs">Processus</h4>
                                                        <p className="text-[9px] md:text-sm text-black leading-tight">Moderniser notre gouvernance en réinventant nos processus, notamment nos processus métiers et en les dématérialisant</p>
                                                    </div>
                                                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-white transform skew-x-[-20deg] translate-x-4"></div>
                                                </div>

                                                {/* Axe 2 */}
                                                <div className="flex items-center bg-[#D1DFE4] rounded-full overflow-hidden h-24 relative">
                                                    <div className="bg-[#486A7D] w-24 h-24 rounded-full flex flex-col items-center justify-center text-white shrink-0 absolute left-0 z-10 border-4 border-white">
                                                        <span className="text-3xl font-bold">2</span>
                                                        <span className="text-sm font-bold">L&R</span>
                                                    </div>
                                                    <div className="pl-28 pr-6 py-2">
                                                        <h4 className="font-bold text-[#046F86] text-xs">Légal et Réglementaire</h4>
                                                        <p className="text-[9px] md:text-sm text-black leading-tight">Fonder toutes les actions de régulation sur le cadre légal et réglementaire. Contribuer à moderniser et renforcer le cadre réglementaire des communications électroniques et des postes</p>
                                                    </div>
                                                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-white transform skew-x-[-20deg] translate-x-4"></div>
                                                </div>

                                                {/* Axe 3 */}
                                                <div className="flex items-center bg-[#D1DFE4] rounded-full overflow-hidden h-24 relative">
                                                    <div className="bg-[#6BCBE1] w-24 h-24 rounded-full flex flex-col items-center justify-center text-white shrink-0 absolute left-0 z-10 border-4 border-white">
                                                        <span className="text-3xl font-bold">3</span>
                                                        <span className="text-sm font-bold">QUA</span>
                                                    </div>
                                                    <div className="pl-28 pr-6 py-2">
                                                        <h4 className="font-bold text-black text-xs">Qualité de Services</h4>
                                                        <p className="text-[9px] md:text-sm text-black leading-tight">Veiller à l'amélioration de la qualité de service par rapport aux seuils. Accélérer la couverture nationale et l'accès universel au très haut débit. Renforcer la protection des droits des consommateurs</p>
                                                    </div>
                                                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-white transform skew-x-[-20deg] translate-x-4"></div>
                                                </div>

                                                {/* Axe 4 */}
                                                <div className="flex items-center bg-[#FAE3CD] rounded-full overflow-hidden h-24 relative">
                                                    <div className="bg-[#E69F42] w-24 h-24 rounded-full flex flex-col items-center justify-center text-white shrink-0 absolute left-0 z-10 border-4 border-white">
                                                        <span className="text-3xl font-bold">4</span>
                                                        <span className="text-sm font-bold">MAR</span>
                                                    </div>
                                                    <div className="pl-28 pr-6 py-2">
                                                        <h4 className="font-bold text-[#E69F42] text-xs">Qualité de Services</h4>
                                                        <p className="text-[9px] md:text-sm text-black leading-tight">Dynamiser la concurrence, l'innovation et la régulation des marchés par la donnée afin de rendre les services abordables</p>
                                                    </div>
                                                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-white transform skew-x-[-20deg] translate-x-4"></div>
                                                </div>

                                                {/* Axe 5 */}
                                                <div className="flex items-center bg-[#D8D8D8] rounded-full overflow-hidden h-24 relative">
                                                    <div className="bg-[#787878] w-24 h-24 rounded-full flex flex-col items-center justify-center text-white shrink-0 absolute left-0 z-10 border-4 border-white">
                                                        <span className="text-3xl font-bold">5</span>
                                                        <span className="text-sm font-bold">COL</span>
                                                    </div>
                                                    <div className="pl-28 pr-6 py-2">
                                                        <h4 className="font-bold text-black text-xs">Collaboration</h4>
                                                        <p className="text-[9px] md:text-sm text-black leading-tight">Offrir à nos collaborateurs un environnement de travail épanouissant, sain, motivant et évolutif. Améliorer les compétences des collaborateurs</p>
                                                    </div>
                                                    <div className="absolute right-0 top-0 bottom-0 w-8 bg-white transform skew-x-[-20deg] translate-x-4"></div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <FooterWaveColor color="#ffffff" />
        </section>
    );
}
