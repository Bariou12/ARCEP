"use client";

import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function NewsletterSection() {
    return (
        <section className="py-24 bg-white relative">
            <div className="container mx-auto px-4 text-center max-w-4xl">
                <span className="text-[#FF7300] font-bold text-sm tracking-widest uppercase mb-4 block">
                    L&apos;Œil du Régulateur, directement chez vous
                </span>

                <h2 className="text-3xl md:text-4xl font-extrabold text-[#00667E] mb-12 leading-tight">
                    Ayez un regard clair et accessible sur <br />
                    l&apos;évolution des services télécoms, les actions <br />
                    de protection des usagers et les avancées du <br />
                    secteur.
                </h2>

                <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto mb-16">
                    <input
                        type="email"
                        placeholder="Votre email"
                        className="flex-1 px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:border-[#00667E] shadow-sm"
                    />
                    <button
                        type="submit"
                        className="bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors shadow-lg"
                    >
                        S&apos;abonner
                    </button>
                </form>
            </div>

            {/* Footer Interface */}
            <FooterWaveColor color="#ffffff" />
        </section>
    );
}
