'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { ArrowRightIcon, Search, ChevronDown } from 'lucide-react'
import { NavDropdown, type DropdownSection } from './NavDropdown'

type NavItem =
    | {
        type: 'link'
        label: string
        href: string
    }
    | {
        type: 'dropdown'
        label: string
        sections: DropdownSection[]
    }

export default function Header() {
    const pathname = usePathname()
    const router = useRouter()
    const activeTab = pathname.startsWith('/pro') ? 'pro' : 'particulier'
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [expandedSections, setExpandedSections] = useState<string[]>([])

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
            setExpandedSections([])
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [mobileMenuOpen])

    const toggleSection = (label: string) => {
        setExpandedSections(prev =>
            prev.includes(label)
                ? prev.filter(item => item !== label)
                : [...prev, label]
        )
    }

    const particularLinks: NavItem[] = [
        {
            type: 'dropdown',
            label: "l’Arcep",
            sections: [
                {
                    title: 'Présentation',
                    href: '/the-arcep/about',
                    description:
                        "Découvrez l'ARCEP, son rôle et les missions qu'elle mène pour les usagers.",
                    items: [
                        { label: 'Missions →', href: '/the-arcep/about#missions' },
                        {
                            label: 'Historique & vision →',
                            href: '/the-arcep/about#historique-vision'
                        },
                        { label: 'Gouvernance →', href: '/the-arcep/about#organigramme' },
                    ],
                },
                {
                    title: 'Stratégie',
                    href: '/the-arcep/strategy',
                    description:
                        "Apprenez comment l'ARCEP planifie ses actions pour améliorer les services numériques.",
                    items: [
                        {
                            label: 'Plan stratégique →',
                            href: '/the-arcep/strategy#plan-strategique'
                        },
                        {
                            label: 'Grande chantier de la décennie →',
                            href: '/the-arcep/strategy#grands-chantiers'
                        },
                        {
                            label: 'Politique qualité →',
                            href: '/the-arcep/strategy#politique-qualite'
                        },
                    ],
                },
                {
                    title: 'Carrières',
                    href: '/the-arcep/careers',
                    description:
                        "Découvrez l'ARCEP, son rôle et les missions qu'elle mène pour les usagers.",
                },
                {
                    title: 'Partenariats',
                    href: '/the-arcep/partners',
                    description:
                        "Découvrez l'ARCEP, son rôle et les missions qu'elle mène pour les usagers.",
                },
            ],
        },
        {
            type: 'dropdown',
            label: "J'avertis",
            sections: [
                {
                    title: "Mes canaux pour alerter l'Arcep",
                    href: '/report/contact-channels',
                    description:
                        "Listing des canaux de contact avec l'ARCEP avec des liens permettant d'accéder directement.",
                },
                {
                    title: 'Je fais un suivi de mes plaintes',
                    href: '/report/track-complaint',
                    description:
                        "Permettre au consommateur de faire un suivi à partir d'un numéro de plainte suivi du nom et du prénom par exemple.",
                },
            ],
        },
        {
            type: 'dropdown',
            label: 'Je m’informe',
            sections: [
                {
                    title: 'Oeil du régulateur',
                    href: '/information/regulator-eye',
                    description:
                        "Regroupe les actions d'information de l'ARCEP sur l'inclusion numérique et la cybersécurité.",
                },
                {
                    title: "Dispositions de l’ARCEP",
                    href: '/information/dispositions',
                    description:
                        "Explication des textes réglementaires relatifs aux droits et intérêts des consommateurs (avec redirection vers les textes complets dans l’espace professionnel).",
                },
                {
                    title: 'Services en ligne',
                    href: '/information/resources/simulateur-tarifaire',
                    description:
                        'Accès aux outils numériques comme MyPerf et la cartographie réseau.',
                },
                {
                    title: 'Procédures de sanction',
                    href: '/information/sanction-procedures',
                    description:
                        "Les informations sur les mesures de sanction de l'ARCEP.",
                },
                {
                    title: 'Etudes comparatives',
                    href: '/information/etudes-comparatives',
                    description:
                        'Consultez les performances des réseaux (voix, data, SMS, mobile money) et les rapports officiels.',
                },
                {
                    title: 'Enquêtes & Satisfaction',
                    href: '/information/survey-satisfaction',
                    description:
                        'Centralise les enquêtes de satisfaction et présente les résultats et tendances.',
                    items: [
                        {
                            label: 'Enquêtes en cours et formulaires de participation →',
                            href: '/information/survey-satisfaction#enquete-en-cours',
                        },
                        {
                            label:
                                'Résultats des enquêtes précédentes (taux de satisfaction, commentaires) →',
                            href: '/information/survey-satisfaction#resultats-enquetes-precedentes',
                        },
                        {
                            label: 'Synthèses des tendances observées →',
                            href: '/information/survey-satisfaction#syntheses-tendances',
                        },
                    ],
                },
                {
                    title: 'Qualité des Services (QoS)',
                    href: '/information/service-quality',
                    description: 'Mesures QoS.',
                    items: [
                        {
                            label: 'Résultats des mesures de performance (voix, data, SMS, mobile money) →',
                            href: '/information/service-quality#results-par-service',
                        },
                        {
                            label: 'Tableaux et graphiques dynamiques par opérateur →',
                            href: '/information/service-quality#results-par-service',
                        },
                        {
                            label: 'Méthodologie de mesure et indicateurs utilisés →',
                            href: '/information/service-quality#methodologie',
                        },
                    ],
                },
                {
                    title: "Campagnes de sensibilisation et d’information",
                    href: '/information/awareness-campaigns ',
                    description:
                        'Accès aux outils numériques comme MyPerf et la cartographie réseau.',
                    items: [
                        {
                            label: 'Campagnes passées →',
                            href: '/information/awareness-campaigns#campagnes-passees',
                        },
                        {
                            label: 'Campagnes à venir →',
                            href: '/information/awareness-campaigns#campagnes',
                        },
                    ],
                },
                {
                    title: 'Dégroupage / Portabilité',
                    href: '/information/degroupage-portabilite',
                    description:
                        'Accès aux outils numériques comme MyPerf et la cartographie réseau.',
                },
                {
                    title: 'Statistiques de plaintes',
                    href: '/information/statistiques-de-plaintes',
                    description:
                        'Accès aux outils numériques comme MyPerf et la cartographie réseau.',
                },
                {
                    title: 'Numéros utiles',
                    href: '/information/numeros-utiles',
                    description:
                        'Accès aux outils numériques comme MyPerf et la cartographie réseau.',
                },
            ],
        },
        {
            type: 'dropdown',
            label: 'Observatoire',
            sections: [
                {
                    title: 'Publications et Rapports',
                    href: '/observator/publications-reports',
                    description:
                        'Rassemble les décisions rendues par l’ARCEP et les consultations publiques ouvertes aux contributions.',
                },
                {
                    title: 'Indicateurs du marché',
                    href: '/observator/market-indicators',
                    description:
                        'Présente la surveillance des prix des opérateurs, les promotions en cours, et l’observatoire des offres.',
                    items: [
                        {
                            label: 'Données sur le marché des télécoms et du postal →',
                            href: '/observator/market-indicators#donnees-marche',
                        },
                        {
                            label: 'Graphiques et Tableaux Interactifs →',
                            href: '/observator/market-indicators#graphiques-tableaux',
                        },
                        {
                            label: 'Statistiques Trimestrielles / annuelles →',
                            href: '/observator/market-indicators#statistiques-trimestrielles',
                        },
                        {
                            label: 'Téléchargement PDF →',
                            href: '/observator/market-indicators#telechargement-pdf',
                        },
                    ],
                },
                {
                    title: 'Tarifs et Offres',
                    href: '/observator/rates-and-offers',
                    description:
                        'Visualisez l’évolution du marché télécom et postal avec des tableaux interactifs.',
                    items: [
                        {
                            label: 'Tarifs de détail et de gros',
                            href: '/observator/rates-and-offers#tarifs-offres',
                        },
                        {
                            label: 'Suivi des promotions opérateurs',
                            href: '/observator/rates-and-offers#tarifs-offres',
                        },
                        {
                            label: 'Observatoire des prix et comparateurs',
                            href: '/observator/rates-and-offers#tarifs-offres',
                        },
                    ],
                },
            ],
        },
        {
            type: 'dropdown',
            label: 'Je régule',
            sections: [
                {
                    title: 'Je régule',
                    href: '/information/resources/simulateur-tarifaire',
                    description:
                        "Mes guides ou tutoriels (affichage d’un nombre réduit avec possibilité d’afficher plus).",
                    items: [
                        {
                            label: 'Mon simulateur tarifaire',
                            href: '/information/resources/simulateur-tarifaire',
                        },
                        {
                            label: 'Mon MyPerf',
                            href: '/information/resources/myperf',
                        },
                        { label: 'Services en ligne', href: '/information/resources/services-en-ligne' },
                        { label: 'Ma couverture mobile', href: '/information/resources/couverture-reseau-mobile' },
                    ],
                },
            ],
        },
        { type: 'link', label: 'Actualités', href: '/actualities' },
    ]

    const professionalLinks: NavItem[] = [
        {
            type: 'dropdown',
            label: "l’Arcep",
            sections: [
                {
                    title: 'Présentation',
                    href: '/professionnel/the-arcep/about',
                    description:
                        "Découvrez l'ARCEP, son rôle et les missions qu'elle mène pour les usagers.",
                    items: [
                        { label: 'Missions →', href: '/professionnel/the-arcep/about#missions' },
                        {
                            label: 'Historique & vision →',
                            href: '/professionnel/the-arcep/about#historique-vision'
                        },
                        { label: 'Gouvernance →', href: '/professionnel/the-arcep/about#organigramme' },
                    ],
                },
                {
                    title: 'Stratégie',
                    href: '/professionnel/the-arcep/strategy',
                    description:
                        "Apprenez comment l'ARCEP planifie ses actions pour améliorer les services numériques.",
                    items: [
                        {
                            label: 'Plan stratégique →',
                            href: '/professionnel/the-arcep/strategy#plan-strategique'
                        },
                        {
                            label: 'Grande chantier de la décennie →',
                            href: '/professionnel/the-arcep/strategy#grands-chantiers'
                        },
                        {
                            label: 'Politique qualité →',
                            href: '/professionnel/the-arcep/strategy#politique-qualite'
                        },
                    ],
                },
                {
                    title: 'Carrières',
                    href: '/professionnel/the-arcep/careers',
                    description:
                        "Découvrez l'ARCEP, son rôle et les missions qu'elle mène pour les usagers.",
                },
                {
                    title: 'Partenariats',
                    href: '/professionnel/the-arcep/partners',
                    description:
                        "Découvrez l'ARCEP, son rôle et les missions qu'elle mène pour les usagers.",
                },
            ],
        },
        {
            type: 'dropdown',
            label: "Regulation",
            sections: [
                {
                    title: 'Cadre Réglementaire',
                    href: '/professionnel/regulation/regulatory-framework',
                    description: "Consultez les cadres juridiques et techniques.",
                },
                //secteurs régulés
                {
                    title: 'Marchés régulés',
                    href: '/professionnel/regulation/regulated-markets',
                    description: "Consultez les marchés régulés.",
                },
                {
                    title: 'Sanctions',
                    href: '/professionnel/regulation/sanction-procedures',
                    description: "Procédures et décisions de sanction.",
                }
            ]
        },
        {
            type: 'dropdown',
            label: 'Démarches et Services',
            sections: [
                {
                    title: 'Procédures de demande de services',
                    href: '/professionnel/procedures-demande-services',
                    description: 'Accédez aux formulaires et guides pour vos demandes de services.',
                    items: [
                        { label: 'Mes guides ou tutoriels →',
                            href:'/professionnel/procedures-demande-services#guides'
                         },
                        { label: 'E-service →',
                            href:'/professionnel/procedures-demande-services#e-services'
                         },
                        { label: 'Fiche de demande de service →',
                            href:'/professionnel/procedures-demande-services#fiche-demande-service'
                         },
                        { label: 'Procédures d\'autorisation et de renouvellement →',
                            href:'/professionnel/procedures-demande-services#guides'
                         }
                    ]
                },
                {
                    title: 'Télécommunications',
                    href: '/professionnel/telecommunications',
                    description: 'Informations réglementaires et procédures pour le secteur des télécommunications.',
                    items: [
                        { label: 'Mes guides →',
                            href:'/professionnel/telecommunications#conditions-obtention-licence'
                        },
                        { label: 'Conditions d\'obtention d\'une licence →',
                            href:'/professionnel/telecommunications#conditions-obtention-licence'
                        },
                        { label: 'Obligations réglementaires →',
                            href:'/professionnel/telecommunications#obligations-reglementaires'
                        },
                        { label: 'Types de services régulés →',
                            href:'/professionnel/telecommunications#types-services-regules'
                        },
                        { label: 'Documents de référence →',
                            href:'/professionnel/telecommunications#documents-reference'
                        }
                    ]
                },
                {
                    title: 'Service Postaux',
                    href: '/professionnel/postals-services',
                    description: 'Procédures et informations pour les opérateurs de services postaux.',
                    items: [
                        { label: 'Présentation des services postaux →',
                            href:'/professionnel/postals-services#presentation-services-postaux'
                         },
                        { label: 'Opérateurs autorisés (liste ou base consultante) →',
                            href:'/professionnel/postals-services#operateurs-autorises'
                         },
                        { label: 'Procédure d\'obtention d\'une autorisation postale →',
                            href:'/professionnel/postals-services#'
                         },
                        { label: 'Rapports Sectoriels →',
                            href:'/professionnel/postals-services#rapports-sectoriels'
                         }
                    ]
                },
                {
                    title: 'Registres et ressources',
                    href: '/professionnel/registres-ressources',
                    description: 'Accès aux registres officiels et aux données du secteur.',
                    items: [
                        { label: 'Registre des communications électroniques →',
                            href:'/professionnel/registres-ressources#communications-electroniques'
                         },
                        { label: 'Registre des Services Postaux →',
                            href:'/professionnel/registres-ressources#rapports-statistiques'
                         },
                        { label: 'Données Ouvertes (Open Data) →',
                            href:'/professionnel/registres-ressources#rapports-statistiques'
                         },
                        { label: 'Rapports et statistiques du secteur →',
                            href:'/professionnel/registres-ressources#rapports-statistiques'
                         }
                    ]
                }
            ]
        },
        {
            type: 'dropdown',
            label: 'Observatoire',
            sections: [
                {
                    title: 'Publications et Rapports',
                    href: '/professionnel/observator/publications-reports',
                    description:
                        'Rassemble les décisions rendues par l’ARCEP et les consultations publiques ouvertes aux contributions.',
                },
                {
                    title: 'Indicateurs du marché',
                    href: '/professionnel/observator/market-indicators',
                    description:
                        'Présente la surveillance des prix des opérateurs, les promotions en cours, et l’observatoire des offres.',
                    items: [
                        {
                            label: 'Données sur le marché des télécoms et du postal',
                            href: '/professionnel/observator/market-indicators#donnees-marche',
                        },
                        {
                            label: 'Graphiques et Tableaux Interactifs',
                            href: '/professionnel/observator/market-indicators#graphiques-tableaux',
                        },
                        {
                            label: 'Statistiques Trimestrielles et annuelles',
                            href: '/professionnel/observator/market-indicators#statistiques-trimestrielles',
                        },
                        {
                            label: 'Téléchargement PDF',
                            href: '/professionnel/observator/market-indicators#telechargement-pdf',
                        },
                    ],
                },
                {
                    title: 'Tarifs et Offres',
                    href: '/professionnel/observator/rates-and-offers',
                    description:
                        'Visualisez l’évolution du marché télécom et postal avec des tableaux interactifs.',
                    items: [
                        {
                            label: 'Tarifs de détail et de gros',
                            href: '/professionnel/observator/rates-and-offers#tarifs-offres',
                        },
                        {
                            label: 'Suivi des promotions opérateurs',
                            href: '/professionnel/observator/rates-and-offers#tarifs-offres',
                        },
                        {
                            label: 'Observatoire des prix et comparateurs',
                            href: '/professionnel/observator/rates-and-offers#tarifs-offres',
                        },
                    ],
                },
            ],
        },
        { type: 'link', label: 'Actualités', href: '/professionnel/actualities' },
        
    ]

    const navigationLinks = activeTab === 'particulier' ? particularLinks : professionalLinks

    return (
        <header className="bg-primary top-0 z-50 w-full">
            <div className="bg-[#66A7BD]">
                <div className="container mx-auto ">
                    <div className="flex items-center justify-start font-karla text-xs">
                        <button
                            onClick={() => router.push('/')}
                            className={activeTab === 'particulier' ? 'px-[25px] py-[16px] font-normal bg-primary text-white cursor-pointer' : 'px-[25px] py-[16px] font-normal text-white hover:bg-primary/20 transition-colors cursor-pointer'}
                        >
                            Pour les Particuliers
                        </button>
                        <button
                            onClick={() => router.push('/professionnel')}
                            className={activeTab === 'pro' ? 'px-[25px] py-[16px] font-normal bg-primary text-white cursor-pointer' : 'px-[25px] py-[16px] font-normal text-white hover:bg-primary/20 transition-colors cursor-pointer'}
                        >
                            Pour les Professionnels
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 relative">
                <div className="flex py-6 items-center justify-start gap-6">

                    <Link href={activeTab === 'pro' ? '/professionnel' : '/'} className="flex items-center">
                        <Image src="/images/arcep_logo.png" alt="Logo" width={50} height={50} />
                    </Link>

                    <nav className="hidden xl:flex items-center gap-[32px]">
                        {navigationLinks.map((item) =>
                            item.type === 'link' ? (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-white font-normal"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <NavDropdown
                                    key={item.label}
                                    label={item.label}
                                    sections={item.sections}
                                />
                            )
                        )}
                    </nav>

                    {!mobileMenuOpen && (
                        <div className="ml-auto hidden xl:flex items-center gap-6 cursor-pointer">
                            <Search className="w-4 h-4 ml-2 text-white" />
                            <Link href={activeTab === 'pro' ? '/professionnel/contact' : '/contact'}>
                                <Button className="bg-white text-black hover:bg-white hover:text-black cursor-pointer">
                                    Mes droits télécom
                                    <ArrowRightIcon className="w-4 h-4 ml-2" />
                                </Button>
                            </Link>
                        </div>
                    )}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="xl:hidden text-white p-2 hover:bg-white/10 rounded-md transition-colors ml-auto"
                        aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                        aria-expanded={mobileMenuOpen}
                    >
                        <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round"
                            strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                            {mobileMenuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>
                </div>

                {mobileMenuOpen && (
                    <>
                        <div
                            className="fixed inset-0 bg-black/50 z-40 xl:hidden"
                            onClick={() => setMobileMenuOpen(false)}
                            aria-hidden="true"
                        />
                        <div
                            className="xl:hidden fixed left-0 right-0 top-[140px] bottom-0 bg-primary z-50 overflow-y-auto">
                            <nav className="flex flex-col p-4 pb-20">
                                {navigationLinks.map((item) =>
                                    item.type === 'link' ? (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className="text-white font-normal py-3 px-4 hover:bg-white/10 rounded-md transition-colors"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            {item.label}
                                        </Link>
                                    ) : (
                                        <div key={item.label} className="border-b border-white/10 last:border-0">
                                            <button
                                                onClick={() => toggleSection(item.label)}
                                                className="w-full flex items-center justify-between text-white font-semibold py-3 px-4 hover:bg-white/10 rounded-md transition-colors"
                                                aria-expanded={expandedSections.includes(item.label)}
                                            >
                                                <span>{item.label}</span>
                                                <ChevronDown
                                                    className={`w-5 h-5 transition-transform duration-200 ${expandedSections.includes(item.label) ? 'rotate-180' : ''
                                                        }`}
                                                />
                                            </button>
                                            <div
                                                className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedSections.includes(item.label)
                                                    ? 'max-h-[2000px] opacity-100'
                                                    : 'max-h-0 opacity-0'
                                                    }`}
                                            >
                                                <div className="pl-4 pr-4 pb-3 space-y-3">
                                                    {item.sections.map((section) => (
                                                        <div key={section.title} className="bg-white/5 rounded-lg p-3">
                                                            <Link
                                                                href={section.href}
                                                                className="text-white text-sm font-semibold block mb-1 hover:underline"
                                                                onClick={() => setMobileMenuOpen(false)}
                                                            >
                                                                {section.title}
                                                            </Link>
                                                            {section.description && (
                                                                <p className="text-white/70 text-xs leading-relaxed mb-2">
                                                                    {section.description}
                                                                </p>
                                                            )}
                                                            {section.items && section.items.length > 0 && (
                                                                <ul className="space-y-1.5 mt-2">
                                                                    {section.items.map((sub) => (
                                                                        <li key={sub.label}>
                                                                            <Link
                                                                                href={sub.href || '#'}
                                                                                className="text-white/80 text-xs pl-2 border-l-2 border-white/20 hover:border-white/50 hover:text-white transition-colors cursor-pointer"
                                                                                onClick={() => setMobileMenuOpen(false)}
                                                                            >
                                                                                {sub.label}
                                                                            </Link>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                )}
                                <div className="mt-4 px-4 text-center mr-16">
                                    <Link href={activeTab === 'pro' ? '/professionnel/contact' : '/contact'} onClick={() => setMobileMenuOpen(false)}>
                                        <Button className="bg-white text-black w-full hover:bg-white/90 transition-colors">
                                            Mes droits télécom
                                            <ArrowRightIcon className="w-4 h-4 ml-2" />
                                        </Button>
                                    </Link>
                                </div>
                            </nav>
                        </div>
                    </>
                )}
            </div>
        </header>
    )
}
