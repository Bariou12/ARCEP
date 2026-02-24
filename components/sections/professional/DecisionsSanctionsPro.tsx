'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export default function DecisionsSanctionsPro() {
    return (
        <section className="py-24 space-y-12 bg-primary">
            <div className="container mx-auto px-4">
                {/* Decisions Section */}
                <div className="bg-[#0F4B4F] rounded-lg overflow-hidden flex flex-col md:flex-row items-stretch mb-4 ">
                    <div className="flex-1 p-12 md:p-20 flex flex-col justify-center">
                        <div className="bg-[#FCE8E1] text-[#FF6B35] px-3 py-1 rounded-full text-xs font-bold uppercase w-fit mb-6">
                            Observatoire
                        </div>
                        <h2 className="text-2xl md:text-5xl font-black text-white mb-6">
                            Décisions et consultations publiques
                        </h2>
                        <p className="text-white/70 text-lg mb-10 leading-relaxed">
                            Nous suivons rigoureusement les décisions et les consultations pour garantir transparence, participation et cohérence dans l'évolution du cadre réglementaire pour les opérateurs de services de communication.
                        </p>
                        <button className="bg-[#FF6B35] text-white px-8 py-4 rounded-xl flex items-center gap-3 font-bold text-lg w-fit hover:bg-[#E6765C] transition-colors group">
                            Publications & Rapports
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                    <div className="flex-1 relative min-h-[400px]">
                        <Image
                            src="/images/profil.jpg"
                            alt="Archives"
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>
                </div>

                {/* Sanctions Section */}
                <div className="bg-[#0F4B4F] rounded-lg overflow-hidden flex flex-col md:flex-row items-stretch">
                    <div className="flex-1 p-12 md:p-20 flex flex-col justify-center">
                        <div className="bg-[#FCE8E1] text-[#FF6B35] px-3 py-1 rounded-full text-xs font-bold uppercase w-fit mb-6">
                            Droits
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                            Procédures de sanction
                        </h2>
                        <p className="text-white/70 text-lg mb-10 leading-relaxed">
                            L’ARCEP applique des procédures de sanction transparentes pour assurer la conformité et préserver une saine concurrence. Explorez nos publications officielles pour en savoir plus sur leur cadre et leur application.
                        </p>
                        <button className="bg-[#FF6B35] text-white px-8 py-4 rounded-xl flex items-center gap-3 font-bold text-lg w-fit hover:bg-[#E6765C] transition-colors group">
                            Publications & Rapports
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                    <div className="flex-1 relative min-h-[400px]">
                        <Image
                            src="/images/profil2.jpg"
                            alt="Archives"
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
