import { ShieldCheck, TrendingUp, CheckCircle2 } from "lucide-react";

export function RegulatedMarketsIntro() {
    const cards = [
        {
            title: "Protection des usagers",
            subtitle: "Garantir la qualité des services",
            icon: <ShieldCheck className="w-8 h-8 text-white" />,
        },
        {
            title: "Développement du marché",
            subtitle: "Stimuler la concurrence",
            icon: <TrendingUp className="w-8 h-8 text-white" />,
        },
        {
            title: "Conformité réglementaire",
            subtitle: "Contrôle et supervision",
            icon: <CheckCircle2 className="w-8 h-8 text-white" />,
        }
    ];

    return (
        <section className="container mx-auto px-4 py-16 text-center">
            <h2 className="text-5xl font-bold text-primary mb-6">Réguler et Protéger</h2>
            <p className="max-w-4xl mx-auto text-lg text-tertiary mb-12">
                L'ARCEP Togo assure la régulation des marchés des communications électroniques et des postes au Togo. Cette mission comprend la délivrance des licences, le contrôle du respect des obligations réglementaires, et la protection des droits des consommateurs.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {cards.map((card, index) => (
                    <div key={index} className="bg-[#D6F1F3] p-8 rounded-xl flex flex-col items-center gap-4">
                        <div className="bg-[#00A5D4] p-4 rounded-lg shadow-sm">
                            {card.icon}
                        </div>
                        <div>
                            <h3 className="font-bold text-black text-xl">{card.title}</h3>
                            <p className="text-tertiary">{card.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
