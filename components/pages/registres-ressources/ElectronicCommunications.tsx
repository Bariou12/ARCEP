import Image from "next/image";
import { Building2, UserCircle, Radio, Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
    {
        icon: Building2,
        text: "Les entités et individus autorisés.",
    },
    {
        icon: UserCircle,
        text: "Les coordonnées des exploitants.",
    },
    {
        icon: Radio,
        text: "Les fréquences assignées (y compris la bande FM et les fréquences radioamateurs).",
    },
    {
        icon: Calendar,
        text: "La date d'obtention de chaque licence.",
    },
    {
        icon: Clock,
        text: "La durée de validité de chaque licence.",
    },
];

export function ElectronicCommunications() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Left side: Illustration */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-[#F8FAFC]">
                            {/* Window Header */}
                            <div className="bg-[#1E293B] px-4 py-3 flex items-center gap-2">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                                </div>
                                <div className="mx-auto text-[10px] text-gray-400 font-medium tracking-wide uppercase">
                                    Registre de comm. électroniques et postales
                                </div>
                            </div>
                            
                            {/* Window Content */}
                            <div className="p-6 flex flex-col gap-4">
                                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                                    <span className="text-[10px] font-bold text-[#1E293B]">LICENCE</span>
                                    <div className="w-24 h-1.5 bg-gray-100 rounded-full" />
                                </div>
                                
                                <div className="ml-4 border-l-2 border-[#00667E] pl-6 py-4 flex flex-col gap-4 bg-white rounded-r-xl shadow-sm">
                                    <div className="text-[10px] font-semibold text-gray-400">
                                        Registre de comm. électroniques et postales du 12 Juin 2021
                                    </div>
                                    {[
                                        "LICENCE",
                                        "AUTORISATION",
                                        "AGREMENT",
                                        "DECLARATION",
                                        "ASSIGNATAIRES",
                                        "RADIOS AMATEURS"
                                    ].map((item) => (
                                        <div key={item} className="flex items-center justify-between">
                                            <span className="text-[9px] font-bold text-[#1E293B]">{item}</span>
                                            <div className="w-32 h-1 bg-gray-50 rounded-full" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right side: Content */}
                    <div className="w-full lg:w-1/2">
                        <h2 className="text-3xl md:text-5xl font-bold text-[#1E293B] leading-tight mb-6">
                            Communications électroniques et postes
                        </h2>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            Consultez la base de données officielle et légale regroupant l'ensemble des acteurs, des autorisations et des ressources critiques du secteur.
                        </p>
                        <p className="text-gray-600 mb-8">
                            Dans un souci de transparence et d'information publique, cette section vous donne accès aux registres officiels des communications électroniques.
                            Ces documents offrent une vue détaillée de l'écosystème des télécommunications.
                            Ils listent toutes les autorisations délivrées par l'Autorité de régulation.
                        </p>

                        <div className="space-y-6 mb-10">
                            <h3 className="text-lg font-semibold text-[#1E293B]">Vous y trouverez des informations clés sur :</h3>
                            <ul className="space-y-4">
                                {features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-4">
                                        <div className="mt-1 bg-[#F1F5F9] p-2 rounded-lg">
                                            <feature.icon className="w-5 h-5 text-[#00667E]" />
                                        </div>
                                        <span className="text-gray-700 font-medium pt-1">
                                            {feature.text}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-8 py-6 h-auto text-base rounded-xl flex items-center gap-3 transition-all">
                            Explorer le registre
                            <ArrowRight className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
