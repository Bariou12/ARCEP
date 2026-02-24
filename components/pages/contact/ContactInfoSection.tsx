const contactInfo = [
    {
        id: 'address',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
            </svg>
        ),
        title: "Adresse physique",
        mainText: "637 Rue de la Kora (Agoè) Lomé - Togo",
        subText: "Siège de l'Autorité de Régulation des Communications Électroniques et des Postes"
    },
    {
        id: 'phone',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
        ),
        title: "Contact téléphonique",
        mainText: "(+229) 22 21 57 00",
        subText: "Lundi - Vendredi 8h à 17h"
    },
    {
        id: 'email',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
            </svg>
        ),
        title: "Email officiel",
        mainText: "contact@arcep.tg",
        subText: "Canal de contact principal pour toutes vos demandes"
    },
    {
        id: 'postal',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
            </svg>
        ),
        title: "Adresse postale",
        mainText: "BP : 358 Lomé, Togo",
        subText: ""
    }
];

export function ContactInfoSection() {
    return (
        <section className="mb-16 py-16">
            <div className="container mx-auto px-4">
                <div className="mb-8 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">
                        Coordonnées de l'ARCEP
                    </h2>
                    <p className="text-2xl">
                        Informations officielles de contact de l'Autorité de Régulation
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contactInfo.map((info) => (
                        <div
                            key={info.id}
                            className="bg-[#E0F2FE] rounded-lg p-6 flex flex-col"
                        >
                            <div className="text-[#00A5D4] bg-[#00A5D426] rounded-lg w-14 h-14 flex items-center justify-center p-4 mb-6">
                                {info.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-primary mb-2">
                                {info.title}
                            </h3>
                            <p className="text-lg font-medium mb-1">
                                {info.mainText}
                            </p>
                            {info.subText && (
                                <p className="text-sm text-tertiary">
                                    {info.subText}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

