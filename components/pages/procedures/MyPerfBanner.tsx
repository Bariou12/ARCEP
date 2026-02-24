"use client";

import { AppleIcon, PlaySquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function MyPerfBanner() {
    return (
        <section className="py-12">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="bg-black rounded-[3rem] overflow-hidden relative min-h-[400px] flex items-center">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/delaiss.png"
                            alt="MyPerf Background"
                            fill
                            className="object-contain opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent mix-blend-overlay"></div>
                    </div>

                    <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-end px-12 md:px-24">

                        <div className="text-white text-right max-w-md">
                            <h2 className="text-3xl md:text-4xl font-black mb-4 leading-tight">
                                Evalue la qualité de la connexion<br />
                                gratuitement avec <span className="text-[#FF7300]">MyPerf</span>
                            </h2>
                            <p className="text-gray-300 text-sm mb-8">
                                L&apos;application mobile de référence pour tester votre débit.
                            </p>

                            <div className="flex justify-end gap-4">
                                <Link href="#" className="hover:opacity-80 transition-opacity">
                                    <AppleIcon />
                                </Link>
                                <Link href="#" className="hover:opacity-80 transition-opacity">
                                    <PlaySquare />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
