import { Card } from "@/components/ui/card"
import { Clock } from "lucide-react"

// --- Authorization Process Section ---
export function AuthorizationProcess() {
    const steps = [
        { number: 1, title: 'Préparation du Dossier', desc: 'Constituer le dossier avec statuts, plan d\'affaires, moyens techniques et financiers', time: 'À votre rythme' },
        { number: 2, title: 'Dépôt de la Demande', desc: 'Soumettre le dossier complet auprès de l\'ARCEP avec les frais de dossier', time: '1 jour' },
        { number: 3, title: 'Instruction Technique', desc: 'Examen de la conformité technique et financière par les services de l\'ARCEP', time: '10 jours' },
        { number: 4, title: 'Enquête Administrative', desc: 'Vérification des antécédents des dirigeants et de la viabilité du projet', time: '15 jours' },
        { number: 5, title: 'Décision et Notification', desc: 'Délivrance de l\'autorisation ou notification de rejet motivé', time: '5 jours' }
    ]

    return (
        <section id="rapports-sectoriels" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold text-[#00667E] mb-4">Processus d'Autorisation</h2>
                    <p className="text-2xl">Étapes pour obtenir une autorisation d'exploitation de services postaux.</p>
                </div>
                
                <div className="max-w-4xl mx-auto space-y-8 relative">
                    <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-[#FF7300] hidden md:block"></div>
                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col md:flex-row gap-6 items-start relative bg-white md:bg-transparent">
                            <div className="z-10 bg-[#FF7300] text-white w-12 h-12 rounded-full flex items-center justify-center font-bold shrink-0 shadow-lg">
                                {step.number}
                            </div>
                            <Card className="flex-1 p-6 border-gray-100 shadow-sm hover:shadow-md transition-shadow w-full">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                                    <h3 className="font-bold text-lg text-primary">{step.title}</h3>
                                    <span className="text-lg text-green-600 flex items-center gap-1 bg-[#DCFCE7] p-2 rounded-2xl">
                                        <Clock className="w-3 h-3" />
                                        {step.time}
                                    </span>
                                </div>
                                <p className="text-lg leading-relaxed">{step.desc}</p>
                            </Card>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
