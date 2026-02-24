"use client";

import { Member, MEMBRES_DATA } from "@/constants/members";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
    Calendar,
    Gavel,
    BarChart3,
    Settings,
    MoveLeft,
    MoveRight,
    Quote as QuoteIcon,
    Shield,
    Zap,
    Cpu,
    ArrowLeft
} from "lucide-react";
import { motion } from "framer-motion";

interface MemberProfileLayoutProps {
    member: Member;
    basePath: string;
}

export default function MemberProfileLayout({ member, basePath }: MemberProfileLayoutProps) {
    const otherMembers = MEMBRES_DATA.filter(m => m.section === member.section && m.id !== member.id);
    const [currentIndex, setCurrentIndex] = useState(0);
    const itemsPerPage = 3;
    const maxIndex = Math.max(0, otherMembers.length - itemsPerPage);

    const handleNext = () => {
        if (currentIndex < maxIndex) {
            setCurrentIndex(prev => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Header / Hero */}
            <section className="relative bg-[url('/images/bannier_template.png')] bg-cover bg-center pt-20 pb-32 overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <nav className="mb-12">
                        <ol className="flex items-center gap-2 text-white/70 text-sm">
                            <li><Link href="/" className="hover:text-white transition-colors">Accueil</Link></li>
                            <li><span>/</span></li>
                            <li><Link href={basePath} className="hover:text-white transition-colors">l'Arcep</Link></li>
                            <li><span>/</span></li>
                            <li><Link href={basePath} className="hover:text-white transition-colors">Présentation</Link></li>
                            <li><span>/</span></li>
                            <li className="text-white font-medium">{member.nom}</li>
                        </ol>
                    </nav>

                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        <div className="lg:w-2/3">
                            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                                {member.nom}
                            </h1>
                            <p className="text-xl md:text-2xl text-[#5AC8D8] font-medium mb-8">
                                {member.poste}
                            </p>
                            <div className="w-20 h-1 bg-[#F29E0B] rounded-full"></div>
                        </div>

                        <div className="lg:w-1/3 flex justify-center">
                            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-white/20 p-2">
                                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl relative bg-gray-200">
                                    <Image
                                        src={member.image}
                                        alt={member.nom}
                                        fill
                                        className="object-cover object-center"
                                        priority
                                        sizes="(max-width: 768px) 256px, 320px"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Leadership Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-16">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl font-bold text-[#004E5F] mb-8">Vision & Leadership</h2>
                            <div className="space-y-6 text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                                {member.vision || member.bio}
                            </div>
                        </div>

                        <div className="lg:w-1/2">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {member.stats && (
                                    <>
                                        <StatCard
                                            icon={<Calendar className="text-[#004E5F]" />}
                                            label="Date de nomination"
                                            value={member.stats.dateNomination}
                                        />
                                        <StatCard
                                            icon={<Gavel className="text-[#004E5F]" />}
                                            label="Domaine d'expertise"
                                            value={member.stats.expertise}
                                        />
                                        <StatCard
                                            icon={<BarChart3 className="text-[#004E5F]" />}
                                            label="Années d'expérience"
                                            value={member.stats.experience}
                                        />
                                        <StatCard
                                            icon={<Settings className="text-[#004E5F]" />}
                                            label="Enjeu principal"
                                            value={member.stats.enjeu}
                                        />
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Responsabilités stratégiques Section */}
            {member.strategicResponsibilities && member.strategicResponsibilities.length > 0 && (
                <section className="py-24 bg-[#F2F9FB]">
                    <div className="container mx-auto px-6">
                        <h2 className="text-3xl font-bold text-[#004E5F] text-center mb-16">Responsabilités stratégiques</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {member.strategicResponsibilities.map((resp, idx) => (
                                <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center group hover:shadow-md transition-shadow">
                                    <div className="w-16 h-16 rounded-2xl bg-[#004E5F]/5 flex items-center justify-center mb-6 group-hover:bg-[#004E5F] group-hover:text-white transition-colors">
                                        {idx === 0 ? <Zap /> : idx === 1 ? <Shield /> : <Cpu />}
                                    </div>
                                    <h3 className="text-xl font-bold text-[#004E5F] mb-4">{resp.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{resp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Quote Section */}
            {member.quote && (
                <section className="py-24 bg-white overflow-hidden">
                    <div className="container mx-auto px-6">
                        <div className="max-w-4xl mx-auto text-center relative">
                            <QuoteIcon className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 w-24 h-24 text-[#004E5F]/5 fill-current" />
                            <p className="text-2xl md:text-3xl lg:text-4xl italic font-medium text-gray-800 leading-tight mb-12 relative z-10">
                                "{member.quote.text}"
                            </p>
                            <div className="w-12 h-1 bg-[#F29E0B] mx-auto mb-6"></div>
                            <h4 className="text-xl font-bold text-[#004E5F]">{member.quote.author || member.nom}</h4>
                            <p className="text-gray-500 font-medium">{member.quote.role || member.poste}</p>
                        </div>
                    </div>
                </section>
            )}

            {/* Other Members Section */}
            <section className="py-24 bg-[#E9F4F6]">
                <div className="container mx-auto px-6">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl font-bold text-[#004E5F]">Autres membres du Comité</h2>
                        <div className="flex gap-4">
                            <button
                                onClick={handlePrev}
                                disabled={currentIndex === 0}
                                className={`w-12 h-12 rounded-full border border-[#004E5F]/20 flex items-center justify-center text-[#004E5F] transition-colors ${currentIndex === 0 ? "opacity-30 cursor-not-allowed" : "hover:bg-[#004E5F] hover:text-white cursor-pointer"}`}
                            >
                                <MoveLeft size={20} />
                            </button>
                            <button
                                onClick={handleNext}
                                disabled={currentIndex >= maxIndex}
                                className={`w-12 h-12 rounded-full border border-[#004E5F]/20 flex items-center justify-center text-[#004E5F] transition-colors ${currentIndex >= maxIndex ? "opacity-30 cursor-not-allowed" : "hover:bg-[#004E5F] hover:text-white cursor-pointer"}`}
                            >
                                <MoveRight size={20} />
                            </button>
                        </div>
                    </div>

                    <div className="overflow-hidden">
                        <motion.div
                            className="flex gap-8"
                            animate={{ x: `calc(-${currentIndex * (100 / itemsPerPage)}% - ${currentIndex * (32 / itemsPerPage)}px)` }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        >
                            {otherMembers.map((other) => (
                                <Link
                                    key={other.id}
                                    href={`${basePath}/${other.slug}`}
                                    className="min-w-[calc(100%/3-22px)] group block"
                                >
                                    <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
                                        <div className="relative h-[400px]">
                                            <Image
                                                src={other.image}
                                                alt={other.nom}
                                                fill
                                                className="object-cover object-center"
                                                sizes="(max-width: 768px) 100vw, 400px"
                                            />
                                            <div className="absolute bottom-0 left-0 right-0">
                                                <div className="w-full leading-[0] transform translate-y-[1px]">
                                                    <svg
                                                        viewBox="0 0 500 60"
                                                        className="w-full h-auto text-[#046F86] fill-current"
                                                        preserveAspectRatio="none"
                                                    >
                                                        <path d="M0,0 C150,80 350,60 500,40 V80 H0 Z"></path>
                                                    </svg>
                                                </div>
                                                <div className="bg-[#046F86] p-4 flex items-center justify-between">
                                                    <div className="text-white">
                                                        <p className="text-xs uppercase font-medium text-white/70 mb-1">
                                                            {other.poste.length > 30 ? other.poste.substring(0, 30) + "..." : other.poste}
                                                        </p>
                                                        <h3 className="font-bold">{other.nom}</h3>
                                                    </div>
                                                    <MoveRight className="text-white" size={20} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
    return (
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6">
            <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0">
                {icon}
            </div>
            <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
                <p className="text-lg font-bold text-[#004E5F]">{value}</p>
            </div>
        </div>
    );
}
