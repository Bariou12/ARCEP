"use client";

import { useState, useEffect, useRef } from "react";
import PresentationSectionHeader from "../PresentationSectionHeader";
import { Separator } from "@/components/ui/separator";

export default function HistoriqueVisionSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const sidebarLinks = [
        { label: "Historique", index: 0 },
        { label: "Vision", index: 1 },
    ];

    // Images pour le carrousel historique
    const historiqueImages = [
        {
            url: "/images/profil1.png",
        },
        {
            url: "/images/profil4.png",
        },
        {
            url: "/images/Picture.png",
        },
    ];

    const sections = [
        {
            title: "Historique",
            content: [
                "Depuis sa création, l'Autorité de Régulation des Communications Électroniques et des Postes (ARCEP) s'est imposée comme un acteur clé au cœur de la transformation du paysage numérique national.",
                "Née de la volonté de doter le pays d'un cadre moderne, transparent et compétitif, l'ARCEP a progressivement élargi ses missions pour répondre :",
                {
                    type: "list",
                    items: [
                        "à l'évolution technologique",
                        "aux attentes des consommateurs",
                        "à la croissance du marché",
                        "aux besoins et aux services numériques",
                    ],
                },
                "À travers des réformes successives, elle a renforcé ses mécanismes de supervision, de contrôle et de dialogue avec les acteurs publics et privés, devenant un pilier essentiel du développement du secteur.",
            ],
        },
        {
            title: "Vision",
            content: [
                "L'ARCEP aspire à bâtir un environnement numérique inclusif, performant et durable, au service des citoyens, des entreprises et de l'économie nationale.",
                "Sa vision repose sur :",
                {
                    type: "list",
                    items: [
                        "la promotion d'une concurrence équitable",
                        "la réduction de la fracture numérique",
                        "la protection des utilisateurs et l'encouragement de l'innovation",
                    ],
                },
                "En anticipant les évolutions technologiques et en s'appuyant sur une régulation proactive, l'Autorité entend favoriser un écosystème où chaque acteur peut se développer de manière responsable, contribuant ainsi à un numérique accessible, sécurisé et créateur de valeur pour tous.",
                "L'ARCEP aspire à bâtir un environnement numérique inclusif, performant et durable, au service des citoyens, des entreprises et de l'économie nationale. Sa vision repose sur :",
                {
                    type: "list",
                    items: ["l'inscription dans une dynamique d'amélioration continue"],
                },
                "L'ARCEP ambitionne également de renforcer la confiance numérique, de stimuler l'investissement dans les infrastructures stratégiques et de soutenir l'émergence de nouveaux services à forte valeur ajoutée.",
                "L'Autorité place l'inclusion numérique, la transparence et la collaboration avec les parties prenantes au cœur de son action. Elle entend ainsi contribuer à un écosystème où l'innovation est encouragée, où les droits des utilisateurs sont protégés, et où le numérique devient un véritable levier de développement socio-économique durable pour le pays.",
            ],
        },
    ];

    // Détecter quelle section est visible lors du scroll
    useEffect(() => {
        const observerOptions = {
            root: null, // Observer dans le viewport de la page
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

        // Observer chaque section
        contentRefs.current.forEach((ref) => {
            if (ref) {
                observer.observe(ref);
            }
        });

        return () => {
            observer.disconnect();
        };
    }, [sections.length]);

    // Carrousel automatique pour les images historiques


    const nextImage = () => {
        setCurrentImageIndex((prev) =>
            prev === historiqueImages.length - 1 ? 0 : prev + 1
        );
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? historiqueImages.length - 1 : prev - 1
        );
    };

    const scrollToSection = (index: number) => {
        const targetRef = contentRefs.current[index];
        if (targetRef) {
            targetRef.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const renderContent = (content: any[]) => {
        return content.map((item, idx) => {
            if (typeof item === "string") {
                return (
                    <p
                        key={idx}
                        className="text-gray-700 leading-relaxed mb-4 text-base md:text-lg"
                    >
                        {item}
                    </p>
                );
            } else if (item.type === "list") {
                return (
                    <ul key={idx} className="space-y-2 mb-4 ml-4">
                        {item.items.map((listItem: string, listIdx: number) => (
                            <li key={listIdx} className="flex items-start">
                                <span className="text-[#046F86] mr-3 mt-1">•</span>
                                <span className="text-gray-700 leading-relaxed text-base md:text-lg">
                                    {listItem}
                                </span>
                            </li>
                        ))}
                    </ul>
                );
            }
            return null;
        });
    };

    const renderImageSection = () => {
        return (
            <div className="relative h-64 lg:h-full rounded-xl overflow-hidden">
                {/* Image du carrousel */}
                <div className="relative h-full w-full">
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                        <img
                            src={historiqueImages[currentImageIndex].url}
                            alt=""
                            className="w-full h-full object-cover rounded-lg"
                        />
                    </div>
                </div>

                {/* Boutons de navigation du carrousel */}
                <button
                    onClick={prevImage}
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-black p-2 rounded-full transition-colors border-2 border-black"
                    aria-label="Image précédente"
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </button>
                <button
                    onClick={nextImage}
                    className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-black p-2 rounded-full transition-colors border-2 border-black"
                    aria-label="Image suivante"
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                        />
                    </svg>
                </button>

                {/* Indicateurs du carrousel */}
                <div className="text-black absolute bottom-2 left-0 right-0 flex justify-center space-x-2">
                    {historiqueImages.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex
                                ? "bg-black "
                                : "bg-white border-2 border-black"
                                }`}
                            aria-label={`Aller à l'image ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        );
    };

    return (
        <section id="historique-vision" className="bg-white mx-6 ">
            <div className="container mx-auto">
                {/* Header */}
                <PresentationSectionHeader
                    title="Historique & Vision"
                    icon={
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="50"
                            height="50"
                            viewBox="0 0 64 64"
                            fill="none"
                        >
                            <path
                                d="M16 13.334H48C48.7072 13.334 49.3855 13.6149 49.8856 14.115C50.3857 14.6151 50.6667 15.2934 50.6667 16.0007C50.6667 16.7079 50.3857 17.3862 49.8856 17.8863C49.3855 18.3864 48.7072 18.6673 48 18.6673H16C15.2928 18.6673 14.6145 18.3864 14.1144 17.8863C13.6143 17.3862 13.3333 16.7079 13.3333 16.0007C13.3333 15.2934 13.6143 14.6151 14.1144 14.115C14.6145 13.6149 15.2928 13.334 16 13.334ZM56 5.33398V10.6673H8V5.33398H56ZM40 21.334H45.3333V58.6673H40V21.334ZM18.6667 21.334H24V58.6673H18.6667V21.334ZM29.3333 21.334H34.6667V58.6673H29.3333V21.334Z"
                                fill="white"
                            />
                        </svg>
                    }
                />

                <div className="flex flex-col md:flex-row ">
                    {/* Left Sidebar Navigation */}
                    <aside
                        className="w-full md:w-[280px] flex-shrink-0 md:sticky md:top-12 md:h-screen md:flex md:items-start md:pt-2">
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
                        <div className="space-y-8 md:space-y-6 pb-24 md:pl-16">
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
                                        <h2 className="text-2xl md:text-3xl font-bold text-text">
                                            {section.title}
                                        </h2>
                                    </div>

                                    <div className="md:px-8">
                                        <div
                                            className={`grid grid-cols-1 gap-2 ${index === 0 ? 'lg:grid-rows-2' : ''}`}>

                                            <div className="lg:col-span-1">
                                                <div className="prose prose-lg max-w-none">
                                                    {renderContent(section.content)}
                                                </div>
                                            </div>

                                            {index === 0 && (
                                                <div className="lg:col-span-1">
                                                    {renderImageSection()}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto">
                <Separator className="text-gray-200 mb-28" />
            </div>

        </section>
    );
}
