'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Certificat from '@/public/icons/Certificat'

const allCompanies = [
    { 
        name: "DEROLIKO - Tokoin SARL", 
        description: "Petite et Moyenne spécialisée dans la vente de données mobiles, Qtier Agbalékpédo, vons Leka." 
    },
    { 
        name: "AGROSMART - Agroalimentaire", 
        description: "Entreprise spécialisée dans la transformation des produits agricoles, Zone Industrielle, Tsévié." 
    },
    { 
        name: "KABOXY - Tech Innovations", 
        description: "Start-up axée sur le développement d'applications mobiles, Rue des Entrepreneurs, Lomé." 
    },
    { 
        name: "ECOENERGIE - Solutions Durables", 
        description: "Société dédiée aux énergies renouvelables, Avenue de l'Écologie, Kara." 
    },
    { 
        name: "DIGICOM - Tokoin SARL", 
        description: "Petite et Moyenne spécialisée dans la vente de données mobiles, Qtier Agbalékpédo, vons Leka." 
    },
    { 
        name: "TECHSIGN - Signature Numérique", 
        description: "Entreprise spécialisée dans la signature électronique certifiée, Boulevard du Commerce, Lomé." 
    },
    { 
        name: "CYBERGUARD - Sécurité Digitale", 
        description: "Solutions de cybersécurité et d'authentification forte, Quartier Administratif, Sokodé." 
    },
    { 
        name: "DATAPROTECT - Services Cloud", 
        description: "Hébergement sécurisé et protection des données sensibles, Zone Franche, Lomé." 
    },
    { 
        name: "IDENTRUST - Certificats SSL", 
        description: "Autorité de certification pour les certificats numériques, Avenue des Nations, Kpalimé." 
    },
    { 
        name: "SECUREDOC - Archivage Légal", 
        description: "Services d'archivage électronique à valeur probante, Rue de la République, Atakpamé." 
    },
    { 
        name: "HORODATE - Horodatage Certifié", 
        description: "Services d'horodatage électronique qualifié, Centre d'Affaires, Dapaong." 
    },
    { 
        name: "CRYPTOAUTH - Authentification", 
        description: "Solutions d'authentification multi-facteurs et biométrique, Technopole, Lomé." 
    },
    { 
        name: "DIGISIGN - E-Signature", 
        description: "Plateforme de signature électronique pour entreprises, Boulevard Circulaire, Aného." 
    },
    { 
        name: "TRUSTCERT - Certification", 
        description: "Organisme de certification et d'audit de conformité, Avenue du Port, Lomé." 
    },
    { 
        name: "SAFEMAIL - Messagerie Sécurisée", 
        description: "Solutions de messagerie chiffrée pour professionnels, Quartier des Affaires, Tsévié." 
    },
]

const ITEMS_PER_PAGE = 5

export default function ElectronicCertification() {
    const [currentPage, setCurrentPage] = useState(0)
    const totalPages = Math.ceil(allCompanies.length / ITEMS_PER_PAGE)
    
    const currentCompanies = allCompanies.slice(
        currentPage * ITEMS_PER_PAGE, 
        (currentPage + 1) * ITEMS_PER_PAGE
    )
    
    const nextPageCompanies = allCompanies.slice(
        ((currentPage + 1) % totalPages) * ITEMS_PER_PAGE, 
        ((currentPage + 1) % totalPages + 1) * ITEMS_PER_PAGE
    )

    const handlePrevious = () => {
        setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1))
    }

    const handleNext = () => {
        setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1))
    }

    return (
        <section className="py-24 bg-[#F2F2F2]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-16 items-start">
                    <div className="flex-1 max-w-xl">
                        <h2 className="text-3xl md:text-5xl font-bold text-black mb-8">Certification électronique</h2>
                        <p className="text-gray-700 mb-10 text-lg leading-relaxed">
                            Plusieurs prestataires de services de confiance ont été accrédités et qualifiés par l'ARCEP, conformément au cadre légal en vigueur. Ces acteurs, rigoureusement évalués, sont désormais habilités à offrir des solutions fiables en matière de signature électronique, d'horodatage, d'authentification ou encore de certificats numériques
                        </p>
                        <div className="flex flex-col gap-4">
                            <button className="bg-[#0A8EAD] text-white px-8 py-4 rounded-lg font-semibold w-fit hover:bg-[#087A95] transition-colors cursor-pointer">
                                Accès à la liste des auditeurs
                            </button>
                            <button className="border border-[#0A8EAD] text-[#0A8EAD] px-8 py-4 rounded-lg font-semibold w-fit hover:bg-[#0A8EAD]/5 transition-colors cursor-pointer">
                                Consulter les documents de référence
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 w-full relative">
                        <div className="flex gap-6 overflow-hidden">
                            <div className="flex-1 space-y-4">
                                {currentCompanies.map((company, i) => (
                                    <div key={`main-${currentPage}-${i}`} className="bg-white p-6 rounded-xl flex items-center gap-6 shadow-sm transition-all duration-300">
                                        <div className="w-16 h-16 shrink-0 rounded-full bg-[#0A8EAD] flex items-center justify-center">
                                            <Certificat/>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-black text-xl mb-1">{company.name}</h4>
                                            <p className="text-sm text-gray-400 leading-tight italic">{company.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="hidden md:flex flex-col flex-1 space-y-4 opacity-40">
                                {nextPageCompanies.map((company, i) => (
                                    <div key={`faded-${currentPage}-${i}`} className="bg-white p-6 rounded-xl flex items-center gap-6 shadow-sm grayscale">
                                        <div className="w-16 h-16 shrink-0 rounded-full bg-gray-400 flex items-center justify-center">
                                            <Certificat/>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-500 text-xl mb-1">{company.name}</h4>
                                            <p className="text-sm text-gray-300 leading-tight italic">{company.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-6 mt-12 pr-4">
                            <span className="font-bold text-xl">{currentPage + 1}/{totalPages}</span>
                            <div className="flex gap-3">
                                <button 
                                    onClick={handlePrevious}
                                    className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center hover:bg-gray-400 transition-colors cursor-pointer"
                                >
                                    <ChevronLeft className="w-6 h-6 text-white" />
                                </button>
                                <button 
                                    onClick={handleNext}
                                    className="w-12 h-12 rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer"
                                >
                                    <ChevronRight className="w-6 h-6 text-white" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
