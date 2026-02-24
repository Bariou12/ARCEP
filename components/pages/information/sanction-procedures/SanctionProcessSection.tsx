interface ProcessStep {
    id: number;
    title: string;
    description: string;
}

const processSteps: ProcessStep[] = [
    {
        id: 1,
        title: "Constatation du manquement",
        description: "Identification d'une violation réglementaire par les services de l'ARCEP"
    },
    {
        id: 2,
        title: "Instruction contradictoire",
        description: "Examen du dossier et audition de l'opérateur concerné"
    },
    {
        id: 3,
        title: "Mise en demeure",
        description: "Notification faite à l'opérateur avec délai de régularisation"
    },
    {
        id: 4,
        title: "Décision de sanction",
        description: "Prononcé de la sanction par le Conseil de l'ARCEP et publication"
    }
];

export default function SanctionProcessSection() {
    return (
        <section className="py-[100px] bg-white">
            <div className="container mx-auto px-4 max-w-6xl">
                <h2 className="md:text-3xl text-2xl text-primary font-bold text-center mb-18">
                    Processus de sanction
                </h2>

                <div className="grid md:grid-cols-2 gap-12">
                    {processSteps.map((step) => (
                        <div key={step.id} className="flex gap-8">
                            <div className="flex-shrink-0">
                                <div
                                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
                                    style={{background: '#00A5D4', height: '52px', width: '52px', color: 'white'}}>
                                    {step.id}
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold mb-2 text-primary">
                                    {step.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
