"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function AnalysisSection() {
    return (
        <section className="py-20 bg-[#E6F4F1]">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
                    <h2 className="text-4xl font-extrabold text-[#00667E]">
                        Une Analyse Semestrielle : <br />
                        Fiabilité et Pertinence
                    </h2>
                    <Link
                        href="/methodology"
                        className="bg-[#003B49] hover:bg-[#002831] text-white px-6 py-3 rounded font-bold flex items-center gap-2 transition-colors"
                    >
                        Voir la méthodologie
                        <ArrowUpRight className="w-5 h-5" />
                    </Link>
                </div>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Box */}
                    <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-[#FF7300]">
                        <h3 className="text-xl font-bold text-[#FF7300] mb-4">
                            Pourquoi une publication semestrielle ?
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            Les rapports semestriels de l&apos;ARCEP garantissent une fidélité sans faille à la réalité fluctuante de l&apos;offre de services et aux usages de vos abonnés.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Un rythme qui assure le reflet juste, pour toujours coller au plus près des besoins, loin des clichés, pour un futur maîtrisé.
                        </p>
                        <Link href="#" className="inline-block mt-4 text-[#FF7300] font-bold hover:underline">
                            Les règles, ce ne sont pas les obstacles &gt;
                        </Link>
                    </div>

                    {/* Right Image - Tablet Mockup */}
                    <div className="relative h-[400px] w-full flex items-center justify-center">
                        {/* Background Shadow/Effect */}
                        <div className="absolute w-[80%] h-[80%] bg-[#00667E]/10 rounded-full blur-2xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

                        {/* Tablet Image Mockup - Placeholder structure */}
                        <div className="relative w-[300px] h-[400px] bg-white rounded-[30px] border-[12px] border-gray-800 shadow-2xl overflow-hidden flex flex-col">
                            <div className="h-6 bg-gray-800 w-full mb-2 relative">
                                <div className="w-16 h-1 bg-gray-700 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                            </div>
                            {/* Screen Content */}
                            <div className="flex-1 bg-gray-100 p-4 overflow-hidden relative">
                                {/* Header */}
                                <div className="w-full h-8 bg-[#009AA6] rounded mb-2"></div>
                                {/* Charts Mockup */}
                                <div className="grid grid-cols-2 gap-2 mb-2">
                                    <div className="h-20 bg-blue-100 rounded"></div>
                                    <div className="h-20 bg-orange-100 rounded"></div>
                                </div>
                                <div className="h-32 bg-white rounded shadow-sm p-2 mb-2 flex items-end justify-between gap-1">
                                    <div className="w-1/4 h-[40%] bg-blue-400 rounded-t"></div>
                                    <div className="w-1/4 h-[70%] bg-blue-500 rounded-t"></div>
                                    <div className="w-1/4 h-[50%] bg-orange-400 rounded-t"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
