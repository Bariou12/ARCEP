'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function HeroSectionPro() {
    return (
        <section className="relative min-h-[90vh] w-full overflow-hidden bg-gradient-to-b from-white to-[#E6F7FA] flex flex-col items-center justify-center pt-20">
            {/* Wave Pattern Background at the top */}
            <div 
                className="absolute top-0 left-0 right-0 bottom-0 h-48 opacity-30 pointer-events-none"
                style={{
                    backgroundImage: `url("/images/Hero_pro.svg")`,
                    backgroundRepeat: 'repeat',
                    maskImage: 'linear-gradient(to bottom, black, transparent)'
                }}
            />

            {/* Main Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8 mb-42">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-[#1A3B4A] font-extrabold text-4xl md:text-6xl leading-[1.1]"
                >
                    Votre partenaire <span className="text-[#008197]">conformité</span> et <br />
                    <span className="text-[#008197]">performance</span> dans le secteur numérique
                </motion.h1>

                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-[#4A5568] text-base md:text-lg max-w-3xl mx-auto leading-relaxed"
                >
                    Nous aidons les opérateurs et entreprises du numérique à évoluer dans un cadre fiable, performant et tourné vers l'avenir. De l'octroi des autorisations au contrôle de la qualité, nous travaillons avec vous pour garantir un écosystème numérique solide, innovant et durable.
                </motion.p>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col items-center gap-6"
                >
                    <button className="bg-[#1A1A1A] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-black transition-all shadow-lg cursor-pointer">
                        Soumettre une demande d'autorisation
                    </button>
                    <a href="#" className="text-[#008197] font-semibold text-base border-b-2 border-[#008197] pb-0.5 hover:opacity-80 transition-opacity">
                        Consulter les textes réglementaire →
                    </a>
                </motion.div>
            </div>

            {/* Arcs and Thematic Images at the bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-[250px] pointer-events-none select-none">
                <svg width="100%" height="100%" viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute inset-0">
                    <g opacity="0.2">
                        <path d="M-100,450 Q720,-30 1540,450" stroke="#1A3B4A" fill="none" strokeWidth="1" />
                        <path d="M-50,450 Q720,5 1490,450" stroke="#1A3B4A" fill="none" strokeWidth="1" />
                        <path d="M0,450 Q720,40 1440,450" stroke="#1A3B4A" fill="none" strokeWidth="1" />
                        <path d="M-280,450 Q720,50 1190,450" stroke="#1A3B4A" fill="none" strokeWidth="1" />
                    </g>
                </svg>

                {/* Circular Images on Arcs */}
                <div className="absolute inset-0 max-w-7xl mx-auto">
                    {/* Left Icon 1 */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="absolute left-[15%] bottom-[20%] w-20 h-20 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white"
                    >
                        <Image src="/images/axe1.jpg" alt="" fill className="object-cover" />
                    </motion.div>

                    {/* Middle Icon 2 */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="absolute left-[45%] bottom-[45%] w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white"
                    >
                        <Image src="/images/axe2.jpg" alt="" fill className="object-cover" />
                    </motion.div>

                    {/* Right Icon 3 */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="absolute right-[25%] bottom-[30%] w-20 h-20 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white"
                    >
                        <Image src="/images/axe3.jpg" alt="" fill className="object-cover" />
                    </motion.div>

                    {/* Far Right Icon 4 */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 1.2 }}
                        className="absolute right-[10%] bottom-[15%] w-16 h-16 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white"
                    >
                        <Image src="/images/axe4.jpg" alt="" fill className="object-cover" />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
