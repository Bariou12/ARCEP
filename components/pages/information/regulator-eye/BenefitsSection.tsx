"use client";

import Link from "next/link";
import { Grid2X2, ClipboardCheck, Touchpad } from "lucide-react"; // Using Lucide icons as placeholders

export default function BenefitsSection() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-4xl font-extrabold text-black mb-4">
                        Ce Que Vous Gagnez : Le Pouvoir de <br />
                        l&apos;Information
                    </h2>
                </div>

                {/* Can also use a grid here */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {/* Card 1 */}
                    <div className="bg-[#FAF9F6] p-8 rounded-xl flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-[#00667E]">
                            <Grid2X2 className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-[#FF7300] mb-3">Choix Éclairés</h3>
                        <p className="text-sm text-gray-600">
                            Comparez les performances (débit, qualité voix, couverture) pour choisir l&apos;opérateur fait pour vous.
                        </p>
                    </div>

                    {/* Card 2 - Highlighted */}
                    <div className="bg-[#004E5F] p-8 rounded-xl flex flex-col items-center text-center text-white transform md:scale-105 shadow-xl ring-4 ring-white">
                        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-6">
                            <ClipboardCheck className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-[#FF7300] mb-3">Opérateurs Challengés</h3>
                        <p className="text-sm text-gray-200">
                            Sachez si votre opérateur tient ses promesses. La transparence pousse chacun à s&apos;améliorer.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-[#FAF9F6] p-8 rounded-xl flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-[#00667E]">
                            <Touchpad className="w-8 h-8" /> {/* Replaced 'Touch' with 'Touchpad' assuming 'Touch' is not available */}
                        </div>
                        <h3 className="text-xl font-bold text-[#FF7300] mb-3">Acter</h3>
                        <p className="text-sm text-gray-600">
                            Une plainte ? Un signalement ? Appuyez-vous sur des données fiables pour faire valoir vos droits.
                        </p>
                    </div>
                </div>

                {/* CTA Button */}
                <div className="text-center">
                    <Link
                        href="/report"
                        className="bg-[#FF7300] hover:bg-[#E06500] text-white font-bold py-4 px-10 rounded-full shadow-lg transition-transform hover:scale-105 inline-block"
                    >
                        Je signale un problème
                    </Link>
                </div>
            </div>
        </section>
    );
}
