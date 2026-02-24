"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function RegulatorEyeHero() {
    return (
        <section className="relative bg-[#009AA6] text-white pt-22 pb-16 overflow-hidden">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="z-10">
                    <nav className="flex items-center text-sm font-medium opacity-80 space-x-2">
                        <Link href="/" className="hover:underline">Accueil</Link>
                        <span>&gt;</span>
                        <Link href="/information" className="hover:underline">Information</Link>
                        <span>&gt;</span>
                        <span className="font-bold">L&apos;Œil du Régulateur</span>
                    </nav>

                    <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-8">
                        L&apos;Œil du Régulateur : La Transparence des Réseaux au Service de Votre Expérience.
                    </h1>

                    <button className="bg-[#FF7300] hover:bg-[#E06500] text-white font-bold py-4 px-8 rounded shadow-lg transition-transform hover:scale-105 inline-flex items-center gap-2">
                        Consulter le dernier numéro
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>

                {/* Image Content - Magazine Covers */}
                <div className="relative h-[400px] md:h-[500px] flex items-center justify-center">
                    {/* Decorative Circle Background */}
                    <div className="absolute w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

                    {/* Placeholder for Magazine Covers - Using existing images or placeholders if not available. 
                 Ideally, we'd have the specific cover images. I'll use a placeholder structure for now. */}
                    <div className="relative w-64 h-80 bg-white shadow-2xl transform -rotate-6 z-10 rounded-lg overflow-hidden border-4 border-white/20">
                        <Image src="/images/regulator-eye.png" alt="Magazine Cover 1" fill className="object-cover" />
                    </div>
                    <div className="absolute top-10 right-10 w-64 h-80 bg-white shadow-xl transform rotate-12 z-0 rounded-lg overflow-hidden opacity-80 border-4 border-white/10">
                        <Image src="/images/regulator-eye.png" alt="Magazine Cover 2" fill className="object-cover" />
                    </div>
                </div>
            </div>

            {/* Bottom Wave/Curve could go here if needed, or handled by the next section's top */}
        </section>
    );
}
