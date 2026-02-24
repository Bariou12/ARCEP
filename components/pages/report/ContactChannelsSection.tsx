import { MapPin, Phone, Mail, MapPinned } from 'lucide-react'

export default function CanauxSection() {
    const canaux = [
        {
            icon: <MapPin className="w-6 h-6 text-[#FF7300]" />,
            title: "Adresse physique",
            content: [
                "687 Rue de la Kozah (Agoe)",
                "Lomé - Togo"
            ],
            description: "Siège de l'Autorité de Régulation des Communications Electroniques et des Postes"
        },
        {
            icon: <Phone className="w-6 h-6 text-[#FF7300]" />,
            title: "Contact téléphonique",
            content: [
                "(+228) 22 21 57 00"
            ],
            description: "Lundi - Vendredi",
            hours: "8h à 17h"
        },
        {
            icon: <Mail className="w-6 h-6 text-[#FF7300]" />,
            title: "Email officiel",
            content: [
                "contact@arcep.tg"
            ],
            description: "Canal de contact principal pour toutes vos demandes"
        },
        {
            icon: <MapPinned className="w-6 h-6 text-[#FF7300]" />,
            title: "Adresse postale",
            content: [
                "BP : 358"
            ],
            description: "Lomé, Togo"
        }
    ]

    return (
        <section className="bg-transparent pb-12 md:pb-20">
            <div className="container mx-auto px-4 -mt-16 md:-mt-36">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {canaux.map((canal, index) => (
                        <div
                            key={index}
                            className="bg-[#FFF9F5] rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
                        >
                            {/* Icon */}
                            <div className="mb-4 w-12 h-12 rounded-full bg-[#FFE5D3] flex items-center justify-center">
                                {canal.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-bold text-[#046F86] mb-3">
                                {canal.title}
                            </h3>

                            {/* Content */}
                            <div className="space-y-1 mb-2">
                                {canal.content.map((line, idx) => (
                                    <p key={idx} className="text-base font-semibold text-gray-800">
                                        {line}
                                    </p>
                                ))}
                            </div>

                            {/* Description */}
                            <p className="text-sm text-gray-600">
                                {canal.description}
                            </p>

                            {/* Hours if available */}
                            {canal.hours && (
                                <p className="text-sm text-gray-600 flex items-center gap-1">
                                    <span className="inline-block w-4 h-4">
                                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                                            <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                        </svg>
                                    </span>
                                    {canal.hours}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
