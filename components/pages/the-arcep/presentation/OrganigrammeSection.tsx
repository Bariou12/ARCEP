"use client";

import { useState, useEffect, useRef } from "react";
import PresentationSectionHeader from "../PresentationSectionHeader";
import { Separator } from "@/components/ui/separator";
import { MEMBRES_DATA, Member } from "@/constants/members";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface Section {
    title: string;
    description: string;
    missions?: string[];
    subDescription?: string;
    membres: Member[];
}

export default function OrganigrammeSection() {
    const pathname = usePathname();
    const isProfessional = pathname?.startsWith("/professionnel");
    const basePath = isProfessional ? "/professionnel/the-arcep/about" : "/the-arcep/about";

    const [activeIndex, setActiveIndex] = useState(0);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const sections: Section[] = [
        {
            title: "Comité de Direction",
            description: "Il s’agit d’un organe collégial composé de cinq (05) membres dont quatre (04) sont nommés par décret présidentiel pris en Conseil des Ministres et un (01) désigné par l’Assemblée Nationale. C’est l’organe d’impulsion et d’orientation des actions de l’ARCEP. Il définit et arrête le plan d’actions ainsi que les axes stratégiques qui sont traduits dans la Feuille de route de l’institution. Ils sont nommés pour trois (03) ans renouvelable une fois.",
            missions: [
                "aux évolutions technologiques, ",
                "à l’essor du haut débit",
                "à la croissance du mobile et",
                "aux nouveaux enjeux liés à la cybersécurité",
                "aux données et aux services numériques."
            ],
            subDescription: "Par décret n°2020-023 du 7 avril 2020, SE Faure Essozimna GNASSINGBE, Président de la République, a procédé à la nomination de quatre (04) membres du Comité de Direction. Le 9 juin 2020, les 4 membres du Comité de Direction ont prêté serment devant la Chambre Administrative de la Cour d’Appel de Lomé. Cette cérémonie officialise et consacre leur prise de fonction.",
            membres: MEMBRES_DATA.filter(m => m.section === "Comité de Direction")
        },
        {
            title: "Direction Générale",
            description: "Le Directeur Général de l’ARCEP est nommé pour un mandat de trois (03) ans renouvelable une seule fois, par décret présidentiel pris en Conseil des Ministres, sur proposition du Comité de direction, à la suite d’une procédure d’appel à candidatures. En accord avec le Comité de direction, il est chargé de mettre en place les conditions d’une concurrence saine et équitable sur le marché des communications électroniques tout en favorisant l’accès au plus grand nombre à un service de qualité et à des prix accessibles. Pour cela, l’ARCEP fixe aux opérateurs des obligations de couverture et se donne les moyens d’en contrôler le respect tout en informant les utilisateurs en vue de mieux orienter leurs choix",
            subDescription: "Par décret présidentiel n°2020-085/PR, en date du 15 octobre 2020 pris en Conseil des Ministres, M. Michel Yaovi GALLEY, Ingénieur Civil en Electronique et Télécommunications, a été nommé Directeur Général de l’ARCEP. Il a pris fonction le 23 octobre 2020.",
            membres: MEMBRES_DATA.filter(m => m.section === "Direction Générale")
        }
    ];

    const sidebarLinks = sections.map((section, index) => ({
        label: section.title,
        index: index
    }));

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


    const scrollToSection = (index: number) => {
        const targetRef = contentRefs.current[index];
        if (targetRef) {
            targetRef.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="organigramme" className="bg-white mb-4 mx-6">
            <div className="container mx-auto pb-12">
                {/* Header */}
                <PresentationSectionHeader
                    title="Organigrammes"
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 64 64" fill="none">
                            <path d="M36 24V20H32C31.4696 20 30.9609 20.2107 30.5858 20.5858C30.2107 20.9609 30 21.4696 30 22V42C30 42.5304 30.2107 43.0391 30.5858 43.4142C30.9609 43.7893 31.4696 44 32 44H36V40C36 38.9391 36.4214 37.9217 37.1716 37.1716C37.9217 36.4214 38.9391 36 40 36H52C53.0609 36 54.0783 36.4214 54.8284 37.1716C55.5786 37.9217 56 38.9391 56 40V52C56 53.0609 55.5786 54.0783 54.8284 54.8284C54.0783 55.5786 53.0609 56 52 56H40C38.9391 56 37.9217 55.5786 37.1716 54.8284C36.4214 54.0783 36 53.0609 36 52V48H32C30.4087 48 28.8826 47.3679 27.7574 46.2426C26.6321 45.1174 26 43.5913 26 42V34H18V36C18 37.0609 17.5786 38.0783 16.8284 38.8284C16.0783 39.5786 15.0609 40 14 40H6C4.93913 40 3.92172 39.5786 3.17157 38.8284C2.42143 38.0783 2 37.0609 2 36V28C2 26.9391 2.42143 25.9217 3.17157 25.1716C3.92172 24.4214 4.93913 24 6 24H14C15.0609 24 16.0783 24.4214 16.8284 25.1716C17.5786 25.9217 18 26.9391 18 28V30H26V22C26 20.4087 26.6321 18.8826 27.7574 17.7574C28.8826 16.6321 30.4087 16 32 16H36V12C36 10.9391 36.4214 9.92172 37.1716 9.17157C37.9217 8.42143 38.9391 8 40 8H52C53.0609 8 54.0783 8.42143 54.8284 9.17157C55.5786 9.92172 56 10.9391 56 12V24C56 25.0609 55.5786 26.0783 54.8284 26.8284C54.0783 27.5786 53.0609 28 52 28H40C38.9391 28 37.9217 27.5786 37.1716 26.8284C36.4214 26.0783 36 25.0609 36 24Z" fill="white" />
                        </svg>
                    }
                />

                <div className="flex flex-col md:flex-row gap-8 md:gap-12">
                    <aside className="w-full md:w-[280px] flex-shrink-0 md:sticky md:top-20 md:h-screen md:flex md:items-start md:pt-2">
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
                        <div className="space-y-8 md:space-y-8">
                            {sections.map((section, index) => (
                                <div
                                    key={index}
                                    ref={(el) => {
                                        contentRefs.current[index] = el;
                                    }}
                                    className=" transition-shadow overflow-hidden"
                                    style={{ scrollSnapAlign: 'start' }}
                                >

                                    <div className="mb-2">
                                        <h2 className="text-4xl font-bold text-text">
                                            {section.title}
                                        </h2>
                                    </div>

                                    <div className="md:px-6">

                                        <p className="text-gray-700 mb-6 text-base md:text-[22px]">
                                            {section.description}
                                        </p>

                                        {section.missions && (
                                            <div className=" ml-12 mb-6">
                                                {section.missions.map((mission, idx) => (
                                                    <li key={idx} className="text-gray-700 text-base md:text-lg">
                                                        {mission}
                                                    </li>
                                                ))}
                                            </div>
                                        )}

                                        {section.subDescription && (
                                            <p className="bg-[#F6F6F6] text-black mb-6 text-lg p-4 rounded-lg">
                                                {section.subDescription}
                                            </p>
                                        )}

                                        <div className="text-4xl font-bold text-text mb-4 border-b-2 border-gray-200">
                                            {(section.title === "Direction Générale") ? <p>→ Exécutif de l’Arcep</p> : <p>→ Membres du Comité</p>}
                                        </div>

                                        {(section.title === "Direction Générale" || section.title === "Comité de Direction") && (
                                            <div className="space-y-8">
                                                {(section.title === "Direction Générale" || section.title === "Comité de Direction") && section.membres && (
                                                    <div className="flex justify-center">
                                                        <Link
                                                            href={`${basePath}/${section.membres[0].slug}`}
                                                            className="group relative overflow-hidden rounded-2xl h-[380px] w-full max-w-md shadow-lg bg-gray-100 block"
                                                        >
                                                            {/* Image */}
                                                            <img
                                                                src={section.membres[0].image}
                                                                alt={section.membres[0].nom}
                                                                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                                                            />

                                                            {/* Overlay Container */}
                                                            <div className="absolute bottom-0 left-0 right-0 z-20">
                                                                {/* Single Smooth Curve SVG (Concave/Dip) */}
                                                                <div className="w-full leading-[0] transform translate-y-[1px]">
                                                                    <svg
                                                                        viewBox="0 0 500 60"
                                                                        className="w-full h-auto text-[#046F86] fill-current"
                                                                        preserveAspectRatio="none"
                                                                    >
                                                                        <path d="M0,0 C150,80 350,60 500,40 V80 H0 Z"></path>
                                                                    </svg>
                                                                </div>

                                                                {/* Content Area */}
                                                                <div className="bg-[#046F86] px-6 pb-4 pt-3">
                                                                    <div className="flex flex-col justify-between w-full">
                                                                        <h3 className="text-white text-xl leading-tight uppercase font-medium">
                                                                            {section.membres[0].nom.split(' ').slice(0, -1).join(' ')} <span className="font-bold">{section.membres[0].nom.split(' ').pop()}</span>
                                                                        </h3>

                                                                        {/* Role - Slide up transition */}
                                                                        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out text-right">
                                                                            <div className="overflow-hidden">
                                                                                <p className="text-[#F29E0B] text-base font-semibold pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                                                                    {section.membres[0].poste}
                                                                                </p>
                                                                                <p className="text-white/60 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                                                                                    Voir le profil →
                                                                                </p>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Subtle gradient overlay on top for clarity */}
                                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"></div>
                                                        </Link>
                                                    </div>
                                                )}

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    {(section.title === "Direction Générale" ? section.membres?.slice(1) : section.title === "Comité de Direction" ? section.membres?.slice(1) : section.membres)?.map((membre, idx) => {
                                                        const adjustedIdx = (section.title === "Direction Générale" || section.title === "Comité de Direction") ? idx + 1 : idx;
                                                        const mots = membre.nom.split(' ');
                                                        const derniersMots = mots.pop() || '';
                                                        const premiersMots = mots.join(' ');

                                                        return (
                                                            <Link
                                                                key={adjustedIdx}
                                                                href={`${basePath}/${membre.slug}`}
                                                                className="group relative overflow-hidden rounded-2xl h-[380px] w-full shadow-lg bg-gray-100 block"
                                                            >
                                                                {/* Image */}
                                                                <img
                                                                    src={membre.image}
                                                                    alt={membre.nom}
                                                                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                                                                />

                                                                {/* Overlay Container */}
                                                                <div className="absolute bottom-0 left-0 right-0 z-20">
                                                                    {/* Single Smooth Curve SVG (Concave/Dip) */}
                                                                    <div className="w-full leading-[0] transform translate-y-[1px]">
                                                                        <svg
                                                                            viewBox="0 0 500 60"
                                                                            className="w-full h-auto text-[#046F86] fill-current"
                                                                            preserveAspectRatio="none"
                                                                        >
                                                                            <path d="M0,0 C150,80 350,60 500,40 V80 H0 Z"></path>
                                                                        </svg>
                                                                    </div>

                                                                    {/* Content Area */}
                                                                    <div className="bg-[#046F86] px-6 pb-4 pt-3">
                                                                        <div className="flex flex-col justify-between w-full">
                                                                            <h3 className="text-white text-xl leading-tight uppercase font-medium">
                                                                                {premiersMots} <span className="font-bold">{derniersMots}</span>
                                                                            </h3>

                                                                            {/* Role - Slide up transition */}
                                                                            <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out text-right">
                                                                                <div className="overflow-hidden">
                                                                                    <p className="text-[#F29E0B] text-base font-semibold pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                                                                        {membre.poste}
                                                                                    </p>
                                                                                    <p className="text-white/60 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                                                                                        Voir le profil →
                                                                                    </p>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                {/* Subtle gradient overlay on top for clarity */}
                                                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"></div>
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto">
                <Separator className="text-gray-200 mt-24" />
            </div>
        </section>
    );
}