"use client";

import {useState} from "react";

interface Metric {
    title: string;
    unit: string;
    togocel: number;
    moovAfrica: number;
}

const voiceMetrics: Metric[] = [
    {
        title: "Taux d'établissement des appels",
        unit: "%",
        togocel: 99.54,
        moovAfrica: 99.85
    },
    {
        title: "Taux de maintien de la communication",
        unit: "%",
        togocel: 99.04,
        moovAfrica: 99.29
    },
    {
        title: "Taux d'échec des appels",
        unit: "%",
        togocel: 0.46,
        moovAfrica: 0.15
    },
    {
        title: "Taux de coupure",
        unit: "%",
        togocel: 0.96,
        moovAfrica: 0.71
    },
    {
        title: "Qualité audio (MOS - sur 5)",
        unit: "/5",
        togocel: 4.12,
        moovAfrica: 3.71
    }
];

const dataMetrics: Metric[] = [
    {
        title: "Taux de réussite de connexion",
        unit: "%",
        togocel: 98.67,
        moovAfrica: 99.12
    },
    {
        title: "Débit moyen descendant",
        unit: " Mbps",
        togocel: 25.4,
        moovAfrica: 28.9
    },
    {
        title: "Débit moyen montant",
        unit: " Mbps",
        togocel: 12.3,
        moovAfrica: 14.7
    },
    {
        title: "Latence moyenne",
        unit: " ms",
        togocel: 45,
        moovAfrica: 38
    },
    {
        title: "Taux de perte de paquets",
        unit: "%",
        togocel: 0.8,
        moovAfrica: 0.5
    }
];

const mixedMetrics: Metric[] = [
    {
        title: "Disponibilité du réseau",
        unit: "%",
        togocel: 99.2,
        moovAfrica: 99.5
    },
    {
        title: "Taux de réussite des services",
        unit: "%",
        togocel: 98.8,
        moovAfrica: 99.1
    },
    {
        title: "Qualité de service globale",
        unit: "/5",
        togocel: 4.0,
        moovAfrica: 4.2
    },
    {
        title: "Temps de réponse moyen",
        unit: " ms",
        togocel: 120,
        moovAfrica: 95
    }
];

const mobileMoneyMetrics: Metric[] = [
    {
        title: "Taux de réussite des transactions",
        unit: "%",
        togocel: 99.7,
        moovAfrica: 99.8
    },
    {
        title: "Temps de traitement moyen",
        unit: " sec",
        togocel: 3.2,
        moovAfrica: 2.8
    },
    {
        title: "Disponibilité du service",
        unit: "%",
        togocel: 99.9,
        moovAfrica: 99.95
    },
    {
        title: "Taux d'échec des transactions",
        unit: "%",
        togocel: 0.3,
        moovAfrica: 0.2
    }
];

type FilterType = "voice" | "data" | "mixed" | "mobileMoney";

const VoiceIcon = (isActive: boolean) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path
            d="M6.916 8.284C7.01926 8.33142 7.1356 8.34226 7.24585 8.31472C7.35609 8.28718 7.45367 8.22291 7.5225 8.1325L7.7 7.9C7.79315 7.7758 7.91393 7.675 8.05279 7.60557C8.19164 7.53614 8.34475 7.5 8.5 7.5H10C10.2652 7.5 10.5196 7.60536 10.7071 7.79289C10.8946 7.98043 11 8.23478 11 8.5V10C11 10.2652 10.8946 10.5196 10.7071 10.7071C10.5196 10.8946 10.2652 11 10 11C7.61305 11 5.32387 10.0518 3.63604 8.36396C1.94821 6.67613 1 4.38695 1 2C1 1.73478 1.10536 1.48043 1.29289 1.29289C1.48043 1.10536 1.73478 1 2 1H3.5C3.76522 1 4.01957 1.10536 4.20711 1.29289C4.39464 1.48043 4.5 1.73478 4.5 2V3.5C4.5 3.65525 4.46386 3.80836 4.39443 3.94721C4.325 4.08607 4.2242 4.20685 4.1 4.3L3.866 4.4755C3.77421 4.54559 3.70951 4.64529 3.6829 4.75768C3.65628 4.87006 3.66939 4.98819 3.72 5.092C4.40334 6.47993 5.52721 7.6024 6.916 8.284Z"
            stroke={isActive ? "white" : "#4A5565"} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const DataIcon = (isActive: boolean) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M6 10H6.005" stroke={isActive ? "white" : "#4A5565"} strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M1 4.40983C2.37506 3.17994 4.15517 2.5 6 2.5C7.84483 2.5 9.62494 3.17994 11 4.40983"
              stroke={isActive ? "white" : "#4A5565"} strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2.5 6.42929C3.43464 5.51315 4.69124 5 6 5C7.30876 5 8.56536 5.51315 9.5 6.42929"
              stroke={isActive ? "white" : "#4A5565"} strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4.25 8.21464C4.71732 7.75658 5.34562 7.5 6 7.5C6.65438 7.5 7.28268 7.75658 7.75 8.21464"
              stroke={isActive ? "white" : "#4A5565"} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const MixedIcon = (isActive: boolean) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path
            d="M5.5 10.8659C5.65202 10.9537 5.82446 10.9999 6 10.9999C6.17554 10.9999 6.34798 10.9537 6.5 10.8659L10 8.86593C10.1519 8.77825 10.278 8.65217 10.3658 8.50035C10.4535 8.34852 10.4998 8.17629 10.5 8.00093V4.00093C10.4998 3.82556 10.4535 3.65333 10.3658 3.50151C10.278 3.34969 10.1519 3.22361 10 3.13593L6.5 1.13593C6.34798 1.04816 6.17554 1.00195 6 1.00195C5.82446 1.00195 5.65202 1.04816 5.5 1.13593L2 3.13593C1.84813 3.22361 1.72199 3.34969 1.63423 3.50151C1.54647 3.65333 1.50018 3.82556 1.5 4.00093V8.00093C1.50018 8.17629 1.54647 8.34852 1.63423 8.50035C1.72199 8.65217 1.84813 8.77825 2 8.86593L5.5 10.8659Z"
            stroke={isActive ? "white" : "#4A5565"} strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 11V6" stroke={isActive ? "white" : "#4A5565"} strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M1.64453 3.5L5.99953 6L10.3545 3.5" stroke={isActive ? "white" : "#4A5565"} strokeLinecap="round"
              strokeLinejoin="round"/>
        <path d="M3.75 2.13477L8.25 4.70977" stroke={isActive ? "white" : "#4A5565"} strokeLinecap="round"
              strokeLinejoin="round"/>
    </svg>
);

const MobileMoneyIcon = (isActive: boolean) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="13" viewBox="0 0 12 13" fill="none">
        <path
            d="M8.77699 0.554688H3.22268C2.60917 0.554688 2.11182 1.05204 2.11182 1.66555V10.5525C2.11182 11.166 2.60917 11.6633 3.22268 11.6633H8.77699C9.39051 11.6633 9.88786 11.166 9.88786 10.5525V1.66555C9.88786 1.05204 9.39051 0.554688 8.77699 0.554688Z"
            stroke={isActive ? "white" : "#4A5565"} strokeWidth="1.11086" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6.00049 9.44141H6.00604" stroke={isActive ? "white" : "#4A5565"} strokeWidth="1.11086"
              strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

export default function ResultsByServiceSection() {
    const [activeFilter, setActiveFilter] = useState<FilterType>("voice");

    const filters = [
        {id: "voice" as FilterType, label: "Voix", icon: VoiceIcon},
        {id: "data" as FilterType, label: "Data", icon: DataIcon},
        {id: "mixed" as FilterType, label: "Mixte", icon: MixedIcon},
        {id: "mobileMoney" as FilterType, label: "Mobile Money", icon: MobileMoneyIcon}
    ];

    // Fonction pour obtenir les métriques selon le filtre actif
    const getActiveMetrics = (): Metric[] => {
        switch (activeFilter) {
            case "voice":
                return voiceMetrics;
            case "data":
                return dataMetrics;
            case "mixed":
                return mixedMetrics;
            case "mobileMoney":
                return mobileMoneyMetrics;
            default:
                return voiceMetrics;
        }
    };

    const getServiceTitle = (): string => {
        switch (activeFilter) {
            case "voice":
                return "Service Voix";
            case "data":
                return "Service Data";
            case "mixed":
                return "Service Mixte";
            case "mobileMoney":
                return "Mobile Money";
            default:
                return "Service Voix";
        }
    };

    const activeMetrics = getActiveMetrics();

    return (
        <section id="results-par-service" className="bg-white py-[50px] px-4">
            <div className="container mx-auto">
                <h2 className="md:text-5xl text-3xl text-center md:text-start text-primary font-bold mb-8">
                    Résultats par service
                </h2>

                {/* Filters */}
                <div className="flex items-center gap-3 mb-8 flex-wrap">
                    {/* Label Type avec icône filtre */}
                    <div className="flex items-center gap-2 text-gray-700">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path
                                d="M6.66659 13.3333C6.66653 13.4572 6.701 13.5787 6.76612 13.6841C6.83124 13.7895 6.92443 13.8746 7.03526 13.93L8.36859 14.5967C8.47025 14.6475 8.58322 14.6714 8.69675 14.6663C8.81029 14.6612 8.92062 14.6271 9.01728 14.5673C9.11393 14.5075 9.1937 14.424 9.249 14.3247C9.30431 14.2254 9.33331 14.1137 9.33326 14V9.33333C9.33341 9.00292 9.45623 8.68433 9.67792 8.43933L14.4933 3.11333C14.5796 3.01771 14.6363 2.89912 14.6567 2.77192C14.677 2.64472 14.66 2.51435 14.6079 2.39658C14.5557 2.27881 14.4705 2.17868 14.3626 2.1083C14.2547 2.03792 14.1287 2.0003 13.9999 2H1.99992C1.87099 2.00005 1.74484 2.03748 1.63676 2.10776C1.52867 2.17804 1.44328 2.27815 1.39093 2.39598C1.33858 2.5138 1.32151 2.64427 1.34181 2.77159C1.3621 2.89892 1.41887 3.01762 1.50526 3.11333L6.32192 8.43933C6.54361 8.68433 6.66644 9.00292 6.66659 9.33333V13.3333Z"
                                stroke="#4A5565" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span className="font-medium">Type:</span>
                    </div>

                    {/* Tabs */}
                    {filters.map((filter) => (
                        <button
                            key={filter.id}
                            onClick={() => setActiveFilter(filter.id)}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 ${
                                activeFilter === filter.id
                                    ? "text-white"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                            style={activeFilter === filter.id ? {background: '#116984'} : {}}
                        >
                            {filter.icon(activeFilter === filter.id)}
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Service Section */}
                <div className="rounded-lg p-6 mb-6" style={{
                    borderRadius: '14px',
                    border: '1px solid #E2E5E8',
                    background: '#FFF',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.10), 0 1px 2px -1px rgba(0, 0, 0, 0.10)'
                }}>
                    <div className="flex items-center gap-2 mb-6 px-4 py-3 rounded-lg" style={{background: '#D6F1F3'}}>
                        {filters.find(f => f.id === activeFilter)?.icon(false)}
                        <h3 className="text-xl" style={{
                            color: '#116984',
                            fontSize: '14px',
                        }}>{getServiceTitle()}</h3>
                    </div>

                    <div className="space-y-8">
                        {activeMetrics.map((metric, index) => (
                            <div key={index}>
                                <h4 className="font-semibold text-gray-900 mb-3">
                                    {metric.title}
                                </h4>

                                {/* Togocel Bar */}
                                <div className="flex items-center gap-4 mb-3">
                                    <span className="text-sm text-gray-600 w-24 flex-shrink-0">Togocel</span>
                                    <div className="flex-1 bg-gray-200 rounded-full overflow-visible relative"
                                         style={{height: '32px'}}>
                                        <div
                                            className="h-full rounded-full transition-all duration-500 flex items-center justify-end pr-3"
                                            style={{
                                                background: 'rgba(0, 102, 126, 0.23)',
                                                width: `${
                                                    metric.unit === "/5"
                                                        ? (metric.togocel / 5) * 100
                                                        : metric.unit.includes("ms") || metric.unit.includes("sec")
                                                            ? Math.min((metric.togocel / 200) * 100, 100)
                                                            : metric.unit.includes("Mbps")
                                                                ? Math.min((metric.togocel / 50) * 100, 100)
                                                                : metric.togocel
                                                }%`
                                            }}
                                        >
                                            <span className="font-semibold" style={{color: 'white', fontSize: '16px'}}>
                                                {metric.togocel}{metric.unit}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Moov Africa Bar */}
                                <div className="flex items-center gap-4">
                                    <span className="text-sm text-gray-600 w-24 flex-shrink-0">Moov Africa</span>
                                    <div className="flex-1 bg-gray-200 rounded-full overflow-visible relative"
                                         style={{height: '32px'}}>
                                        <div
                                            className="h-full rounded-full transition-all duration-500 flex items-center justify-end pr-3"
                                            style={{
                                                background: '#00667E',
                                                width: `${
                                                    metric.unit === "/5"
                                                        ? (metric.moovAfrica / 5) * 100
                                                        : metric.unit.includes("ms") || metric.unit.includes("sec")
                                                            ? Math.min((metric.moovAfrica / 200) * 100, 100)
                                                            : metric.unit.includes("Mbps")
                                                                ? Math.min((metric.moovAfrica / 50) * 100, 100)
                                                                : metric.moovAfrica
                                                }%`
                                            }}
                                        >
                                            <span className="font-semibold" style={{color: 'white', fontSize: '16px'}}>
                                                {metric.moovAfrica}{metric.unit}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Legend */}
                    <div className="flex gap-6 mt-6 pt-6 border-t border-gray-300">
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded" style={{background: 'rgba(0, 102, 126, 0.23)'}}></div>
                            <span className="text-sm text-gray-600">Togocel</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded" style={{background: '#00667E'}}></div>
                            <span className="text-sm text-gray-600">Moov Africa</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
