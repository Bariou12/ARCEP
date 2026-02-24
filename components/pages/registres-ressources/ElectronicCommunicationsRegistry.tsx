'use client'

import { CheckCircle2, Layout, Users, Radio, Calendar, Clock } from 'lucide-react'
import Image from 'next/image'

export function ElectronicCommunicationsRegistry() {
    const features = [
        { icon: <Layout className="w-5 h-5 text-[#FF7300]" />, text: "Les entités et individus autorisés." },
        { icon: <Users className="w-5 h-5 text-[#FF7300]" />, text: "Les coordonnées des exploitants." },
        { icon: <Radio className="w-5 h-5 text-[#FF7300]" />, text: "Les fréquences assignées (y compris la bande FM et les fréquences radioamateurs)." },
        { icon: <Calendar className="w-5 h-5 text-[#FF7300]" />, text: "La date d'obtention de chaque licence." },
        { icon: <Clock className="w-5 h-5 text-[#FF7300]" />, text: "La durée de validité de chaque licence." }
    ]

    return (
        <section id="communications-electroniques" className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Mockup Registry Interface */}
                    <div className="w-full lg:w-1/2 relative group">
                        <div className="relative z-10 bg-[#00667E] rounded-3xl p-1 shadow-2xl transform transition-transform duration-500 group-hover:-translate-y-2">
                            <div className="bg-white rounded-[22px] overflow-hidden aspect-[4/3] flex flex-col">
                                {/* Registry Header */}
                                <div className="bg-[#00667E] p-4 flex items-center justify-between">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-400" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                        <div className="w-3 h-3 rounded-full bg-green-400" />
                                    </div>
                                    <div className="text-white text-[10px] font-medium px-4 py-1 rounded-full border border-white/20">
                                        Registre de comm. électroniques et postales
                                    </div>
                                </div>
                                
                                <div className="flex flex-1">
                                    {/* Sidebar */}
                                    <div className="w-1/4 bg-gray-50 border-r border-gray-100 p-4 space-y-3">
                                        {['LICENCE', 'AUTORISATION', 'AGREMENT', 'DECLARATION', 'ASSIGNATAIRES'].map((item) => (
                                            <div key={item} className={`h-2 rounded-full ${item === 'LICENCE' ? 'bg-[#00667E] w-full' : 'bg-gray-200 w-3/4'}`} />
                                        ))}
                                    </div>
                                    
                                    {/* Content */}
                                    <div className="flex-1 p-6">
                                        <div className="flex justify-between items-center mb-8">
                                            <div className="h-4 w-48 bg-gray-100 rounded-full" />
                                            <div className="h-2 w-24 bg-gray-50 rounded-full" />
                                        </div>
                                        
                                        <div className="space-y-6">
                                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                                <div key={i} className="flex gap-4 items-center">
                                                    <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                                                        <div className="h-full bg-[#00667E]/10 w-full animate-pulse" />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        
                                        <div className="mt-8 space-y-4">
                                            <div className="h-2 w-3/4 bg-gray-50 rounded-full" />
                                            <div className="h-2 w-1/2 bg-gray-50 rounded-full" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Floating Card Detail */}
                            <div className="absolute -bottom-6 -right-6 w-2/3 bg-white rounded-2xl shadow-xl p-4 border border-gray-100 hidden sm:block">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="h-2 w-32 bg-[#00667E] rounded-full" />
                                    <div className="text-[8px] text-gray-400">12 Juin 2024</div>
                                </div>
                                <div className="space-y-2">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="h-1 bg-gray-100 rounded-full w-full" />
                                    ))}
                                </div>
                            </div>
                        </div>
                        
                        {/* Decorative Background Elements */}
                        <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#FF7300]/10 rounded-full blur-3xl" />
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#00667E]/10 rounded-full blur-3xl" />
                    </div>

                    <div className="w-full lg:w-1/2">
                        <h2 className="text-4xl lg:text-5xl font-bold text-[#00667E] leading-tight mb-8">
                            Communications électroniques et postes
                        </h2>
                        
                        <div className="space-y-6 text-gray-600 mb-10 text-lg leading-relaxed">
                            <p>
                                Consultez la base de données officielle et légale regroupant l'ensemble des acteurs, des autorisations et des ressources critiques du secteur.
                            </p>
                            <p>
                                Dans un souci de transparence et d'information publique, cette section vous donne accès aux registres officiels des communications électroniques.
                            </p>
                            <p>
                                Ces documents offrent une vue détaillée de l'écosystème des télécommunications. Ils listent toutes les autorisations délivrées par l'Autorité de régulation.
                            </p>
                        </div>

                        <div className="space-y-4 mb-10">
                            <p className="font-bold text-[#00667E]">Vous y trouverez des informations clés sur :</p>
                            <ul className="space-y-4">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-4 group">
                                        <div className="mt-1 p-1 rounded-full bg-gray-50 group-hover:bg-[#FF7300]/10 transition-colors">
                                            {feature.icon}
                                        </div>
                                        <span className="text-gray-700 font-medium group-hover:text-black transition-colors">{feature.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <button className="bg-[#00667E] text-white px-10 py-4 rounded-xl font-bold hover:bg-[#005569] transition-all transform hover:scale-105 shadow-lg shadow-[#00667E]/20">
                            Explorer le registre
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
