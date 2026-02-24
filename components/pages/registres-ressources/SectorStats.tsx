import Image from "next/image";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const reportCards = [
    {
        title: "Rapports",
        subtitle: "RAPPORT D'ACTIVITÉS - EXERCICE 2023",
        description: "Analyse complète des activités postales au Togo",
        color: "bg-[#004D5D]",
        image: "/images/rapport-preview.png", // Placeholder, will style as a doc
        points: [
            "Régulation des secteurs",
            "Evolution du cadre juridique",
            "Secteur des communications électroniques"
        ]
    },
    {
        title: "Études/Enquêtes",
        subtitle: "QUALITÉ DE L'EXPÉRIENCE DE L'INTERNET MOBILE",
        description: "Analyse du marché et perspectives de développement",
        color: "bg-[#00667E]",
        image: "/images/etude-preview.png",
        points: [
            "Indicateurs clés de QoS",
            "Comparaison des temps de réponse",
            "Analyse de la qualité de streaming"
        ]
    },
    {
        title: "Évol. du marché des CE",
        subtitle: "EVOLUTION DU NOMBRE D'ABONNÉS",
        description: "Données statistiques du quatrième trimestre 2023",
        color: "bg-[#F39200]",
        image: "/images/marche-preview.png",
        points: [
            "Chiffres clés",
            "Parts de marché",
            "Évolution de la téléphonie fixe"
        ]
    }
];

export function SectorStats() {
    return (
        <section className="py-24 bg-[#F8FAFC]">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold text-[#1E293B] mb-6">
                        Rapports et statistiques du secteur
                    </h2>
                    <p className="text-gray-600 text-lg">
                        Consultez la base de données officielle et légale regroupant l'ensemble des acteurs, des autorisations et des ressources critiques du secteur.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reportCards.map((card, index) => (
                        <div key={index} className="flex flex-col group h-full">
                            {/* Card Header/Title */}
                            <div className={`px-8 py-4 rounded-t-3xl text-white font-bold text-xl text-center ${card.color}`}>
                                {card.title}
                            </div>
                            
                            {/* Card Body */}
                            <div className="bg-white rounded-b-3xl p-8 flex-1 shadow-sm border border-gray-100 flex flex-col items-center">
                                {/* Document Preview Simulation */}
                                <div className="w-full aspect-[4/5] bg-gray-50 rounded-xl mb-8 p-6 border border-gray-100 relative overflow-hidden group-hover:shadow-md transition-shadow">
                                    <div className="absolute top-0 right-0 w-12 h-12 bg-gray-100/50 rounded-bl-3xl" />
                                    
                                    <div className="space-y-4">
                                        <div className="text-[10px] font-bold text-gray-400 mb-4">{card.subtitle}</div>
                                        <div className="w-12 h-1 bg-[#00667E] rounded-full" />
                                        
                                        <div className="space-y-3 pt-4">
                                            {card.points.map((point, i) => (
                                                <div key={i} className="flex items-start gap-2">
                                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-200 shrink-0" />
                                                    <div className="text-[9px] text-gray-500 font-medium leading-relaxed">
                                                        {point}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        
                                        {/* Abstract geometric shapes to represent a doc/chart */}
                                        <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-2">
                                            <div className="w-full h-1 bg-gray-100 rounded-full" />
                                            <div className="w-4/5 h-1 bg-gray-100 rounded-full" />
                                            <div className="w-3/4 h-1 bg-gray-100 rounded-full" />
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-auto w-full">
                                    <Button className="w-full bg-[#00667E] hover:bg-[#004D5D] text-white py-6 h-auto rounded-xl flex items-center justify-center gap-2">
                                        <Download className="w-5 h-5" />
                                        Télécharger le rapport
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
