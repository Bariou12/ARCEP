"use client";

export default function ComplaintsSubjects() {
    return (
        <section className="py-12">
            <div className="container mx-auto px-4">
                <div className="bg-[#F9F9F9] rounded-3xl p-12 max-w-5xl mx-auto shadow-sm border border-gray-100 min-h-[500px] relative overflow-hidden">
                    <h2 className="text-xl font-bold mb-12 text-black text-left z-10 relative">
                        Sur quoi portent essentiellement les plaintes ?
                    </h2>

                    <div className="relative w-full h-[40vh] flex items-center justify-center">
                        {/* Big Bubble - Mobile Money */}
                        <div className="absolute right-8 top-10 w-72 h-72 rounded-full bg-[#E0F7FA] flex flex-col items-center justify-center text-center p-6 shadow-sm z-10 animate-float-slow">
                            <span className="text-2xl font-black text-[#00667E] leading-tight">Les services<br />financiers<br />mobiles</span>
                        </div>

                        {/* Medium Bubble - Internet Fixe */}
                        <div className="absolute bottom-10 right-1/2 w-48 h-48 rounded-full bg-[#E0F7FA] flex items-center justify-center text-center p-4 shadow-sm z-20 animate-float-medium">
                            <span className="text-lg font-black text-[#00667E] leading-tight">L&apos;Internet<br />fixe</span>
                        </div>

                        {/* Small Bubble - La voix fixe */}
                        <div className="absolute left-1/4 bottom-20 w-32 h-32 rounded-full bg-[#E0F7FA] flex items-center justify-center text-center p-2 shadow-sm z-10 animate-float-fast">
                            <span className="text-sm font-black text-[#00667E] leading-tight">La voix<br />fixe</span>
                        </div>

                        {/* Decorative small dots */}
                        <div className="absolute top-1/2 left-1/3 w-4 h-4 bg-[#E0F7FA] rounded-full"></div>
                        <div className="absolute bottom-1/4 right-10 w-6 h-6 bg-[#E0F7FA] rounded-full"></div>
                    </div>

                    <div className="mt-8 text-xs text-gray-500 relative z-10">
                        <p>LEGENDE :</p>
                        <p>Taille des bulles proportionnelle au volume de plaintes.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
