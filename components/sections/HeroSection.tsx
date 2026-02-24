'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const avatars = [
    { id: 1, src: '/images/profil.jpg', size: { 0: 270, 1: 300, 2: 320 }, halo: 'bg-white/5' },
    { id: 2, src: '/images/profil1.png', size: { 0: 60, 1: 180, 2: 70 }, halo: 'bg-[#5AC8D8]/20' },
    { id: 3, src: '/images/profil2.jpg', size: { 0: 100, 1: 120, 2: 120 }, halo: 'bg-[#FF5794]/10' },
    { id: 4, src: '/images/profil3.jpg', size: { 0: 90, 1: 100, 2: 100 }, halo: 'bg-white/10' },
    { id: 5, src: '/images/profil4.png', size: { 0: 70, 1: 80, 2: 240 }, halo: 'bg-[#FF8468]/20' },
    { id: 6, src: '/images/profil5.jpg', size: { 0: 80, 1: 80, 2: 90 }, halo: 'bg-white/5' },
    { id: 7, src: '/images/profil.jpg', size: { 0: 180, 1: 90, 2: 80 }, halo: 'bg-[#5AC8D8]/10' },
    { id: 8, src: '/images/profil1.png', size: { 0: 80, 1: 70, 2: 110 }, halo: 'bg-white/10' },
    { id: 9, src: '/images/profil2.jpg', size: { 0: 90, 1: 80, 2: 70 }, halo: 'bg-[#FF8468]/10' },
]

// Positions in % (x, y) relative to screen
const positions = [
    // State 0 (Image 1) - Dispersed
    [
        { x: 25, y: 30 }, { x: 55, y: 20 }, { x: 75, y: 5 }, { x: 58, y: 52 }, { x: 97, y: 22 },
        { x: 5, y: 75 }, { x: 42, y: 82 }, { x: 92, y: 88 }, { x: 99, y: 97 }
    ],
    // State 1 (Image 2) - Concentrating
    [
        { x: 32, y: 42 }, { x: 51, y: 35 }, { x: 64, y: 46 }, { x: 74, y: 45 }, { x: 81, y: 49 },
        { x: 5, y: 76 }, { x: 45, y: 5 }, { x: 97, y: 23 }, { x: 99, y: 97 }
    ],
    // State 2 (Image 3) - Final arrangement (Framing text)
    [
        { x: 12, y: 42 }, // id 1: Big left (Centered vertically)
        { x: 10, y: 15 }, // id 2: Top left
        { x: 82, y: 82 }, // id 3: Bottom right
        { x: 92, y: 48 }, // id 4: Mid right
        { x: 90, y: 18 }, // id 5: Top right (Big)
        { x: 8, y: 75 },  // id 6: Bottom left
        { x: 115, y: 50 }, // id 7: Off right
        { x: 75, y: 88 }, // id 8: Bottom right-ish
        { x: 98, y: 95 }  // id 9: Very far bottom right
    ]
]

export default function HeroSection() {
    const [isMobile, setIsMobile] = useState(false)
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 1024)
        }
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    const handleScroll = () => {
        const nextSection = document.getElementById('next-section')
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' })
        } else {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            })
        }
    }

    const getAvatarSize = (size: number) => {
        if (!isMounted) return size // Default to desktop size for SSR
        return isMobile ? size * 0.4 : size
    }

    return (
        <section className="relative h-screen w-full overflow-hidden bg-primary">
            {/* Background Decorative Blobs - Visible immediately */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{
                    opacity: 0.6,
                    x: ['-10%', '-5%', '-20%'],
                    y: ['-10%', '0%', '10%'],
                    scale: [1.2, 1.3, 1.5],
                }}
                transition={{
                    opacity: { duration: 1 },
                    x: { duration: 40, repeat: Infinity, repeatType: "mirror", ease: "linear" },
                    y: { duration: 40, repeat: Infinity, repeatType: "mirror", ease: "linear" },
                    scale: { duration: 40, repeat: Infinity, repeatType: "mirror", ease: "linear" }
                }}
                className="absolute top-0 left-0 w-[60vw] h-[60vw] md:w-[80vw] md:h-[80vw] rounded-full bg-primary blur-[120px] pointer-events-none z-0"
            />
            <motion.div
                initial={{ opacity: 0 }}
                animate={{
                    opacity: 0.4,
                    x: ['70%', '60%', '80%'],
                    y: ['40%', '30%', '50%'],
                    scale: [1.4, 1.6, 1.8],
                }}
                transition={{
                    opacity: { duration: 1.5 },
                    x: { duration: 45, repeat: Infinity, repeatType: "mirror", ease: "linear" },
                    y: { duration: 45, repeat: Infinity, repeatType: "mirror", ease: "linear" },
                    scale: { duration: 45, repeat: Infinity, repeatType: "mirror", ease: "linear" }
                }}
                className="absolute top-0 left-0 w-[50vw] h-[50vw] md:w-[70vw] md:h-[70vw] rounded-full bg-[#1D6066] blur-[100px] pointer-events-none z-0"
            />

            {/* Filled Arcs - 3-state continuous motion (User optimized) */}
            <div className="absolute inset-0 pointer-events-none z-0">
                {/* Arc 1 */}
                <motion.div
                    animate={{
                        x: ['60%', '-10%', '-65%'],
                        rotate: [0, -5, -15],
                        scale: [1, 1.1, 1.2]
                    }}
                    transition={{ duration: 18, times: [0, 0.5, 1], ease: "linear" }}
                    className="absolute top-0 left-0 w-[120vh] h-[120vh] rounded-full border-[3px] border-[#455979] bg-[#455979]/12 "
                />
                {/* Arc 2 */}
                <motion.div
                    animate={{
                        x: ['160%', '70%', '115%'],
                        rotate: [0, 5, 15],
                        scale: [1, 1.1, 1.3]
                    }}
                    transition={{ duration: 20, times: [0, 0.5, 1], ease: "linear" }}
                    className="absolute top-0 left-0 w-[110vh] h-[110vh] rounded-full border-[3px] border-[#448577] bg-[#448577]/15 "
                />
            </div>

            {/* Curved dashed paths - Continuous 3-state flow */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                <motion.path
                    fill="transparent"
                    stroke="#455979"
                    strokeWidth="0.12"
                    strokeDasharray="1 2.5"
                    animate={{
                        d: [
                            "M -10 20 C 20 10, 50 40, 110 90",
                            "M -5 15 C 30 25, 60 50, 105 105",
                            "M 25 -10 C 0 30, 0 70, 25 110"
                        ]
                    }}
                    transition={{ duration: 18, times: [0, 0.5, 1], ease: "linear" }}
                />
                <motion.path
                    fill="transparent"
                    stroke="#455979"
                    strokeWidth="0.1"
                    strokeDasharray="0.8 3"
                    animate={{
                        d: [
                            "M 110 10 C 80 20, 50 60, -10 90",
                            "M 105 15 C 70 30, 40 70, -5 105",
                            "M 75 -10 C 100 30, 100 70, 75 110"
                        ]
                    }}
                    transition={{ duration: 20, times: [0, 0.5, 1], ease: "linear" }}
                />
            </svg>

            {/* Avatars - Appear immediately if mounted */}
            {avatars.map((avatar, index) => {
                const p0 = positions[0][index]
                const p1 = positions[1][index]
                const p2 = positions[2][index]

                const startSize = getAvatarSize(avatar.size[0])
                const midSize = getAvatarSize(avatar.size[1])
                const finalSize = getAvatarSize(avatar.size[2])

                return (
                    <motion.div
                        key={avatar.id}
                        initial={{
                            x: `${p0.x}vw`,
                            y: `${p0.y}vh`,
                            width: startSize,
                            height: startSize,
                            translateX: '-50%',
                            translateY: '-50%',
                            opacity: index < 5 ? 1 : 0 // First 5 appear immediately
                        }}
                        animate={{
                            x: [`${p0.x}vw`, `${p1.x}vw`, `${p2.x}vw`],
                            y: [`${p0.y}vh`, `${p1.y}vh`, `${p2.y}vh`],
                            width: [startSize, midSize, finalSize],
                            height: [startSize, midSize, finalSize],
                            opacity: 1
                        }}
                        transition={{
                            duration: 15,
                            times: [0, 0.45, 1],
                            ease: "linear"
                        }}
                        className="absolute top-0 left-0 z-20"
                    >
                        {/* Organic Floating Wrapper - Enhanced for "fluidity" */}
                        <motion.div
                            animate={{
                                y: [0, -15, 15, 0],
                                x: [0, 10, -10, 0],
                                rotate: [0, 2, -2, 0],
                                scale: [1, 1.05, 0.95, 1]
                            }}
                            transition={{
                                duration: 18 + index * 2.5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="w-full h-full relative"
                        >
                            {/* Background Halo - Breath-like pulse */}
                            <motion.div
                                className={`absolute inset-[-30%] rounded-full blur-3xl ${avatar.halo} z-[-1]`}
                                animate={{
                                    scale: [1, 1.3, 1],
                                    opacity: [0.3, 0.8, 0.3]
                                }}
                                transition={{
                                    duration: 10 + index,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                            />

                            <div className="w-full h-full rounded-full overflow-hidden border border-white/20 shadow-2xl relative bg-[#1E4E52]">
                                <Image
                                    src={avatar.src}
                                    alt=""
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100px, 320px"
                                    priority={index < 3}
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                )
            })}

            {/* Center Content - Much faster reveal */}
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
                <div className="max-w-8xl px-4 md:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-4 md:space-y-6"
                    >
                        <h1 className="text-white font-black tracking-tight leading-[1.1] text-2xl sm:text-4xl md:text-5xl lg:text-6xl max-w-6xl mx-auto drop-shadow-lg break-words">
                            Profitez des services de communication fiables,{' '}
                            <br className="hidden sm:block" />
                            <span className="text-[#FF5794] inline-flex">accessibles</span> et de
                            <span className="text-[#5AC8D8] "> qualité</span>
                        </h1>

                        <div className="h-16 overflow-hidden">
                            <motion.p
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 1, delay: 1.8, ease: "easeOut" }}
                                className="text-white/90 text-lg sm:text-xl md:text-2xl xl:text-3xl font-medium tracking-wide"
                            >
                                Partout au Togo
                            </motion.p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-10 left-0 w-full px-12 flex justify-between items-center z-40">
                <motion.button
                    onClick={handleScroll}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
                    className="flex items-center gap-4 text-white/60 hover:text-white transition-all group pointer-events-auto cursor-pointer"
                >
                    <div className="w-12 h-12 rounded-full flex items-center justify-center transition-all bg-white/5 group-hover:bg-white/10">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M8 12L12 16L16 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 8V16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <span className="text-sm font-bold uppercase tracking-[0.2em] hidden sm:block">scroll</span>
                </motion.button>

                <motion.button
                    initial={{ opacity: 0, scale: 0.9, x: 20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ delay: 1.5, duration: 1, ease: "easeOut" }}
                    className="bg-[#FF7900] text-white px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer"
                >
                    Nous alerter
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
            </div>
        </section>
    )
}
