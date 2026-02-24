interface MethodCard {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const DriveTestIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M19 17H21C21.5304 17 22.0391 16.7893 22.4142 16.4142C22.7893 16.0391 23 15.5304 23 15V11L20 8H17V17Z"
              stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17 17H7" stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17 8V17" stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 17H5C4.46957 17 3.96086 16.7893 3.58579 16.4142C3.21071 16.0391 3 15.5304 3 15V8L6 5H17"
              stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M5.5 17C6.32843 17 7 16.3284 7 15.5C7 14.6716 6.32843 14 5.5 14C4.67157 14 4 14.6716 4 15.5C4 16.3284 4.67157 17 5.5 17Z"
            stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M18.5 17C19.3284 17 20 16.3284 20 15.5C20 14.6716 19.3284 14 18.5 14C17.6716 14 17 14.6716 17 15.5C17 16.3284 17.6716 17 18.5 17Z"
            stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const LocationIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
            d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z"
            stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"
            stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const CrowdsourcingIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
            d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21"
            stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z"
            stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13"
              stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88"
            stroke="#00A5D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const methodCards: MethodCard[] = [
    {
        icon: DriveTestIcon,
        title: "Drive Test",
        description: "Mesures mobiles effectuées sur le terrain dans différentes zones géographiques pour évaluer la couverture et la qualité réelle."
    },
    {
        icon: LocationIcon,
        title: "Points Fixes",
        description: "Stations de mesure permanentes installées dans des lieux fixes pour un suivi continu de la qualité du service."
    },
    {
        icon: CrowdsourcingIcon,
        title: "Crowdsourcing",
        description: "Application MyNet permettant aux utilisateurs de participer aux mesures et de partager leur expérience réelle du réseau."
    }
];

const voiceIndicators = [
    "Taux d'établissement des appels",
    "Taux de rétention de la communication",
    "Taux d'échec et de coupure",
    "Qualité audio (MOS - Mean Opinion Score)",
    "Délai d'établissement d'appel",
    "Taux de réussite d'envoi",
    "Délai moyen de réception"
];

const dataIndicators = [
    "Débit Montant (Upload)",
    "Débit Descendant (Download)",
    "Latence (Ping)",
    "Taux de disponibilité du service",
    "Temps de chargement de page Web",
    "Disponibilité de la plateforme",
    "Délai moyen de transaction",
    "Taux de succès des transactions"
];

export default function MethodologySection() {
    return (
        <section id="methodologie" className="py-16 bg-white px-4">
            <div className="container mx-auto max-w-6xl">
                <h2 className="md:text-5xl text-3xl text-center md:text-start text-primary font-bold mb-8">
                    Méthodologie
                </h2>
                <p className="text-center max-w-4xl mx-auto mb-12" style={{
                    fontFamily: "Karla",
                    fontSize: '25px',
                }}>
                    Les indicateurs de qualité de service sont mesurés trimestriellement par l&#39;ARCEP selon des
                    protocoles standardisés pour garantir la transparence et permettre aux consommateurs de
                    faire des choix éclairés.
                </p>

                {/* Method Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                    {methodCards.map((card, index) => (
                        <div
                            key={index}
                            style={{
                                padding: '30px',
                                borderRadius: '14px',
                                border: '1px solid #DBEAFE',
                                background: '#D6F1F3',
                                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.10), 0 1px 2px -1px rgba(0, 0, 0, 0.10)',
                                flex: '1 0 0'
                            }}
                        >
                            <div className="flex items-center gap-2 mb-4">
                                {card.icon}
                                <h3 className="font-medium" style={{
                                    color: '#00A5D4',
                                    fontSize: "18px",
                                }}>
                                    {card.title}
                                </h3>
                            </div>
                            <p className="leading-relaxed" style={{
                                color: "#4A5565",
                                fontSize: "16px",
                            }}>
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Indicators Measured */}
                <div
                    className="flex justify-center items-center"
                    style={{
                        padding: '35.61px 77.253px 64.39px 78px',
                        borderRadius: '14px',
                        border: '1px solid #DBEAFE',
                        background: '#D6F1F3',
                        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.10), 0 1px 2px -1px rgba(0, 0, 0, 0.10)'
                    }}
                >
                    <div className="w-full">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Indicateurs mesurés</h3>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Service Voix */}
                            <div>
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-primary-600 text-xl">📞</span>
                                    <h3 className="font-medium" style={{
                                        color: '#00A5D4',
                                        fontSize: "18px",
                                    }}>
                                        Service Voix
                                    </h3>
                                </div>
                                <ul className="space-y-2">
                                    {voiceIndicators.map((indicator, index) => (
                                        <li key={index} className="flex items-start gap-2 text-sm">
                                            <span className="text-primary-600 mt-1">•</span>
                                            <span className="text-gray-700">{indicator}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Service Data */}
                            <div>
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-primary-600 text-xl">📱</span>
                                    <h3 className="font-medium" style={{
                                        color: '#00A5D4',
                                        fontSize: "18px",
                                    }}>
                                        Service Data
                                    </h3>
                                </div>
                                <ul className="space-y-2">
                                    {dataIndicators.map((indicator, index) => (
                                        <li key={index} className="flex items-start gap-2 text-sm">
                                            <span className="text-primary-600 mt-1">•</span>
                                            <span className="text-gray-700">{indicator}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Service SMS */}
                            <div>
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-primary-600 text-xl">💬</span>
                                    <h3 className="font-medium" style={{
                                        color: '#00A5D4',
                                        fontSize: "18px",
                                    }}>
                                        Service SMS
                                    </h3>
                                </div>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2 text-sm">
                                        <span className="text-primary-600 mt-1">•</span>
                                        <span className="text-gray-700">Taux de réussite d&#39;envoi</span>
                                    </li>
                                    <li className="flex items-start gap-2 text-sm">
                                        <span className="text-primary-600 mt-1">•</span>
                                        <span className="text-gray-700">Délai moyen de transmission</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Mobile Money */}
                            <div>
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-primary-600 text-xl">💰</span>
                                    <h3 className="font-medium" style={{
                                        color: '#00A5D4',
                                        fontSize: "18px",
                                    }}>
                                        Mobile Money
                                    </h3>
                                </div>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2 text-sm">
                                        <span className="text-primary-600 mt-1">•</span>
                                        <span className="text-gray-700">Disponibilité de la plateforme</span>
                                    </li>
                                    <li className="flex items-start gap-2 text-sm">
                                        <span className="text-primary-600 mt-1">•</span>
                                        <span className="text-gray-700">Délai moyen de transaction</span>
                                    </li>
                                    <li className="flex items-start gap-2 text-sm">
                                        <span className="text-primary-600 mt-1">•</span>
                                        <span className="text-gray-700">Taux de succès des transactions</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
