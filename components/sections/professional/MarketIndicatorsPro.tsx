'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const indicators = [
    { 
        label: "Chiffre clé du secteur", 
        value: "22", 
        sub: "Leader sur le marché", 
        color: "text-[#000000]" 
    },
    { 
        label: "Taux de croissance cette année", 
        value: "15%", 
        sub: "Stable par rapport à l'année précédente", 
        color: "text-[#000000]" 
    },
    { 
        label: "Amendes Facturées", 
        value: "2 Mds", 
        sub: "↑ 50% plus qu'en 2021", 
        color: "text-[#000000]" 
    },
]

const dates = [
    "25 Déc. 2024", "28 Déc. 2024", "02 Jan. 2025", "05 Jan. 2025", 
    "08 Jan. 2025", "11 Jan. 2025", "14 Jan. 2025", "17 Jan. 2025",
    "20 Jan. 2025", "23 Jan. 2025"
]

const operatorsData = {
    moov: {
        path: "M0,200 C150,200 250,180 350,160 C450,140 550,160 650,240 C750,280 850,220 950,140 L1000,100",
        area: "M0,200 C150,200 250,180 350,160 C450,140 550,160 650,240 C750,280 850,220 950,140 L1000,100 L1000,300 L0,300 Z",
        point: { cx: 450, cy: 140 }
    },
    yas: {
        path: "M0,150 C100,160 200,140 300,180 C400,220 500,200 600,140 C700,80 800,120 900,100 L1000,80",
        area: "M0,150 C100,160 200,140 300,180 C400,220 500,200 600,140 C700,80 800,120 900,100 L1000,80 L1000,300 L0,300 Z",
        point: { cx: 600, cy: 140 }
    },
    seuil: {
        path: "M0,220 C150,220 300,220 450,220 C600,220 750,220 900,220 L1000,220",
        area: "M0,220 C150,220 300,220 450,220 C600,220 750,220 900,220 L1000,220 L1000,300 L0,300 Z",
        point: { cx: 500, cy: 220 }
    }
}

export default function MarketIndicatorsPro() {
    const [selectedOperator, setSelectedOperator] = useState<'moov' | 'yas' | 'seuil'>('moov')
    const currentData = operatorsData[selectedOperator]

    return (
        <section className="py-24 bg-[#F5F5F5]">
            <div className="container mx-auto px-4 ">
                <div className="text-center mb-16">
                    <h2 className="text-2xl md:text-5xl font-bold text-black mb-6">Indicateurs et données du marché</h2>
                    <p className="max-w-3xl mx-auto text-sm leading-relaxed">
                        L'ARCEP œuvre pour un environnement numérique responsable, où chaque utilisateur peut agir, s'informer et participer à l'amélioration des services de communication au Togo.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center mb-16 px-10">
                    {indicators.map((ind, i) => (
                        <div key={i} className="flex flex-1 items-center justify-center relative w-full mb-8 md:mb-0">
                            <div className="text-center">
                                <p className="text-[13px] font-bold text-[#00667E] mb-2">{ind.label}</p>
                                <p className="text-5xl font-black text-black mb-2 tracking-tight">{ind.value}</p>
                                <p className="text-[11px] text-gray-400 font-medium">{ind.sub}</p>
                            </div>
                            {i < indicators.length - 1 && (
                                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-16 w-[1px] bg-gray-200"></div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
                    <div className="flex gap-2">
                        {/* Y-axis labels */}
                        <div className="flex flex-col justify-between py-20 text-[11px] font-bold text-gray-400 w-16">
                            <span>Togocel</span>
                            <span className="text-[#255C61]">Moov</span>
                        </div>

                        {/* Chart Area */}
                        <div className="flex-1 relative">
                            {/* Grid lines */}
                            <div className="absolute inset-0 flex flex-col justify-between py-4 pointer-events-none">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="w-full h-[1px] bg-gray-100"></div>
                                ))}
                            </div>

                            <div className="relative h-[350px] w-full pt-10">
                                <svg className="w-full h-full" viewBox="0 0 1000 300" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#255C61" stopOpacity="0.5" />
                                            <stop offset="100%" stopColor="#255C61" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    <motion.path
                                        d={currentData.area}
                                        fill="url(#chartGradient)"
                                        className="opacity-40"
                                        animate={{ d: currentData.area }}
                                        transition={{ duration: 0.5, ease: "easeInOut" }}
                                    />
                                    <motion.path
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1, d: currentData.path }}
                                        transition={{ 
                                            pathLength: { duration: 1.5, ease: "easeOut" },
                                            d: { duration: 0.5, ease: "easeInOut" }
                                        }}
                                        d={currentData.path}
                                        fill="none"
                                        stroke="#255C61"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                    <motion.circle 
                                        animate={{ cx: currentData.point.cx, cy: currentData.point.cy }}
                                        transition={{ duration: 0.5, ease: "easeInOut" }}
                                        r="5" 
                                        fill="#255C61" 
                                    />
                                </svg>

                                <div className="flex justify-between px-2">
                                    {dates.map((date, i) => (
                                        <span key={i} className={`text-[10px] font-bold ${i === 3 ? 'text-black' : 'text-gray-300'}`}>
                                            {date}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Operator Selector Overlay Style at bottom of card */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <h3 className="text-sm font-bold text-black">Évolution du marché télécom et postal</h3>
                    
                    <div className="flex items-center gap-1 bg-[#F0F2F2] rounded-xl">
                        <label className="flex items-center gap-3 cursor-pointer group py-2">
                            <input 
                                type="radio" 
                                name="operator" 
                                checked={selectedOperator === 'moov'}
                                onChange={() => setSelectedOperator('moov')}
                                className="w-4 h-4 accent-[#255C61]"
                            />
                            <div className="relative w-10 h-6">
                                <Image src="/images/moov.png" alt="Moov" fill className="object-contain" />
                            </div>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group px-4 py-2">
                            <input 
                                type="radio" 
                                name="operator" 
                                checked={selectedOperator === 'yas'}
                                onChange={() => setSelectedOperator('yas')}
                                className="w-4 h-4 accent-[#255C61]"
                            />
                            <div className="relative w-10 h-6">
                                <Image src="/images/yas.png" alt="Yas" fill className="object-contain" />
                            </div>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer group px-4 py-2 bg-white rounded-lg shadow-sm">
                            <input 
                                type="radio" 
                                name="operator" 
                                checked={selectedOperator === 'seuil'}
                                onChange={() => setSelectedOperator('seuil')}
                                className="w-4 h-4 accent-[#255C61]"
                            />
                            <div className="flex flex-col">
                                <span className="text-[11px] font-bold text-black">Seuil</span>
                                <span className="text-[8px] text-gray-400 leading-tight">ce seuil représente la zone de saturation<br/>précisément quand elle touche la zone...</span>
                            </div>
                        </label>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-16">
                    <button className="bg-[#FF7A45] text-white px-8 py-4 rounded-xl font-bold text-sm hover:bg-[#e66d3d] transition-colors shadow-lg shadow-orange-100">
                        Soumettre une demande d'autorisation
                    </button>
                    <button className="text-[#255C61] font-bold text-sm hover:underline flex items-center gap-2 underline">
                        Consulter les textes réglementaire →
                    </button>
                </div>
            </div>
        </section>
    )
}
