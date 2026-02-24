"use client";

import Image from "next/image";
import { Search } from "lucide-react";

export default function TransparencySection() {
    const logos = [
        { name: "Moov Africa", src: "/images/partners/moov.png" }, // Assuming these paths exist or using placeholders
        { name: "Togocom", src: "/images/partners/togocom.png" },
        { name: "GVA", src: "/images/partners/gva.png" },
        { name: "Teolis", src: "/images/partners/teolis.png" },
        { name: "Cajou", src: "/images/partners/cajou.png" }, // Placeholder names based on typical ISPs
        // Add more as needed based on lines in mockup
    ];

    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">

                {/* Left: Content */}
                <div>
                    <h2 className="text-4xl font-extrabold text-[#00667E] mb-6">
                        Face à l&apos;Opacité, le <br />
                        Droit à la Clarté
                    </h2>
                    <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                        <p>
                            Nous croyons que vous devez avoir un regard transparent sur les services que vous utilisez au quotidien.
                        </p>
                        <p>
                            C&apos;est notre mission de vous donner les clés pour comprendre et choisir en toute confiance.
                        </p>
                        <p>
                            L&apos;Œil du Régulateur est votre fenêtre sur la réalité du marché : un outil puissant pour mesurer, comparer et exiger le meilleur.
                        </p>
                    </div>
                </div>

                {/* Right: Logos & Magnifying Glass */}
                <div className="relative h-[400px] flex items-center justify-center">
                    {/* Scattered Logos Mockup */}
                    <div className="absolute top-0 right-10 p-4 shadow-sm bg-gray-50 rounded">
                        <span className="font-bold text-gray-400">TOP CHRONO</span>
                    </div>
                    <div className="absolute top-20 left-10 p-4 shadow-sm bg-gray-50 rounded">
                        <span className="font-bold text-gray-400">GVA</span>
                    </div>
                    <div className="absolute bottom-20 right-20 p-4 shadow-sm bg-gray-50 rounded">
                        <span className="font-bold text-gray-400">UPS</span>
                    </div>
                    <div className="absolute bottom-10 left-20 p-4 shadow-sm bg-gray-50 rounded">
                        <span className="font-bold text-gray-400">FedEx</span>
                    </div>

                    {/* Central Logos */}
                    <div className="grid grid-cols-2 gap-8 opacity-60">
                        <div className="w-32 h-16 bg-gray-200 rounded flex items-center justify-center text-gray-500 font-bold">Moov</div>
                        <div className="w-32 h-16 bg-gray-200 rounded flex items-center justify-center text-gray-500 font-bold">Togocom</div>
                    </div>

                    {/* Magnifying Glass Overlay */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 z-10">
                        <div className="relative w-full h-full">
                            {/* Glass */}
                            <div className="absolute inset-0 border-[12px] border-[#FF7300] rounded-full bg-white/20 backdrop-blur-sm shadow-xl flex items-center justify-center">
                                {/* Highlight inside glass */}
                                <div className="w-32 h-16 bg-white rounded flex items-center justify-center text-black font-extrabold text-xl shadow-inner">
                                    Yas
                                </div>
                            </div>
                            {/* Handle */}
                            <div className="absolute -bottom-10 -left-10 w-24 h-6 bg-[#00667E] origin-top-right -rotate-45 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
