"use client";

export default function ComplaintsStats() {
    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                {/* Total Complaints Card */}
                <div className="mb-16 text-center">
                    <h2 className="text-xl font-bold mb-6 text-black">
                        Nombre de plaintes reçus, Nombre de plaintes traitées
                    </h2>
                    <div className="bg-[#EFEFEF] rounded-3xl p-2 max-w-4xl mx-auto shadow-sm">
                        <div className="text-left">
                            <span className="block text-5xl font-black text-[#FF7300] leading-none">200</span>
                            <span className="block text-5xl font-black text-[#FF7300] leading-tight">PLAINTES</span>
                            <span className="block text-5xl font-black text-[#FF7300] leading-tight">DÉPOSÉES</span>
                        </div>
                    </div>
                </div>

                {/* Operator Charts */}
                <div className="bg-[#F9F9F9] rounded-3xl p-12 max-w-5xl mx-auto shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold mb-12 text-black text-left">
                        Plaintes reçues et traitement par opérateurs
                    </h2>

                    <div className="flex flex-col md:flex-row justify-around items-center gap-12">
                        {/* Chart 1 - GVA (Placeholder name based on mockup visual, looks like YAS/GVA) */}
                        <div className="flex flex-col items-center">
                            <div className="relative w-48 h-48">
                                {/* SVG Donut Chart Mockup */}
                                <svg viewBox="0 0 36 36" className="w-full h-full">
                                    <path
                                        className="text-[#00667E]"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2" // Thin background ring
                                        opacity="0.2"
                                    />
                                    <path
                                        className="text-[#FF7300]"
                                        strokeDasharray="75, 100" // Example data
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        className="text-[#00667E] opacity-0"
                                        strokeDasharray="60, 100" // Example data (inner ring or segment)
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeLinecap="round" // Hiding for simple donut look, but keeping structure if needed
                                    />
                                </svg>

                                {/* Center Text */}
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                                    <div className="text-4xl font-black text-black">151</div>
                                    <div className="text-xl font-bold text-gray-600">121</div>
                                    <div className="text-sm font-bold text-gray-400">31</div>
                                </div>
                            </div>
                            <span className="mt-4 font-bold text-lg">YAS</span>
                        </div>

                        {/* Chart 2 - Moov Africa */}
                        <div className="flex flex-col items-center">
                            <div className="relative w-48 h-48">
                                <svg viewBox="0 0 36 36" className="w-full h-full">
                                    <path
                                        className="text-[#00667E]"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeDasharray="100, 100"
                                    />
                                    <path
                                        className="text-[#FF7300]"
                                        strokeDasharray="40, 100"
                                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                                    <div className="text-4xl font-black text-black">151</div>
                                    <div className="text-xl font-bold text-gray-600">121</div>
                                    <div className="text-sm font-bold text-gray-400">31</div>
                                </div>
                            </div>
                            <span className="mt-4 font-bold text-lg">Moov Africa</span>
                        </div>
                    </div>
                    <div className="mt-8 text-xs text-gray-500">
                        <p>LEGENDE :</p>
                        <p>Total : Plaintes reçues (chiffres du haut)</p>
                        <p>Gras et Couleur : Plaintes traitées</p>
                        <p>Gris : En cours</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
