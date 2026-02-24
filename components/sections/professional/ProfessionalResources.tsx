'use client'

import Image from 'next/image'
import { FileText, Database, FileSpreadsheet, ChevronRight } from 'lucide-react'

const resources = [
    {
        title: "Registre des communications électroniques, et des postes",
        description: "Le secteur de la prestation d'audit, l'auditeur devra se voir communiquer au préalable toute la documentation...",
        icon: <FileText className="w-6 h-6 text-[#255C61]" />,
        href: "#"
    },
    {
        title: "Rapports et études",
        description: "Le secteur de la prestation d'audit, l'auditeur devra se voir communiquer au préalable toute la documentation...",
        icon: <FileSpreadsheet className="w-6 h-6 text-[#255C61]" />,
        href: "#"
    },
    {
        title: "Open data",
        description: "Le secteur de la prestation d'audit, l'auditeur devra se voir communiquer au préalable toute la documentation...",
        icon: <Database className="w-6 h-6 text-[#255C61]" />,
        href: "#"
    }
]

export default function ProfessionalResources() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl font-black text-[#255C61] mb-4">Ressources et Outils professionnels</h2>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 relative">
                        <div className="relative w-full h-[60vh]">
                            <img
                                src="/images/frame.png"
                                alt="Resources"
                                className="w-full h-full object-cover object-center rounded-lg"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#255C61]/80 to-transparent"></div>
                            <div className="absolute bottom-10 left-10 right-10">
                                <p className="text-white text-2xl font-bold">Accédez à nos outils et bases de données réglementaires</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 space-y-4 w-full">
                        {resources.map((res, i) => (
                            <div key={i} className="group  rounded-lg flex items-center gap-4 border border-transparent hover:bg-[#EBF8FA] transition-all cursor-pointer">
                                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                                    {res.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-black mb-2">
                                        {res.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed mb-4 text-gray-600">
                                        {res.description}
                                    </p>
                                </div>
                                <div className="rounded-full border border-[#255C61] text-[#255C61] group-hover:bg-[#255C61] group-hover:text-white flex items-center justify-center w-10 h-10 transition-all">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
                                        <path d="M16 5C16 5.742 16.733 6.85 17.475 7.78C18.429 8.98 19.569 10.027 20.876 10.826C21.856 11.425 23.044 12 24 12M24 12C23.044 12 21.855 12.575 20.876 13.174C19.569 13.974 18.429 15.021 17.475 16.219C16.733 17.15 16 18.26 16 19M24 12H0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
