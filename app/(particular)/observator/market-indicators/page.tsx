"use client";

import { useState } from "react";
import { FullWidthBanner } from "@/components/banners/FullWidthBanner";
import {
    StatCard,
    MobileIcon,
    PenetrationIcon,
    InternetIcon,
    DataTrafficIcon,
    OperatorTable,
    InteractiveChartsSection,
    QuarterlyStatsCard,
    PDFDownloadCard
} from "@/components/pages/observator/market-indicators";
import FooterWaveColor from "@/components/ui/FooterWaveColor";
import { SecondBanner } from "@/components/banners/SecondBanner";

const filters = {
    countries: ['Togo', 'Togocom', 'Moov Africa'],
    periods: ['Tous', 'T1', 'T2', 'T3', 'T4', 'Annuelles']
};

interface QuarterlyData {
    title: string;
    description: string;
    date: string;
    country: string;
    period: string;
}

const quarterlyData: QuarterlyData[] = [
    {
        title: "Observatoire du marché des communications électroniques et du postal au Togo sur le premier trimestre 2024",
        description: "Date de publication : 12/05/2024",
        date: "12/05/2024",
        country: "Togo",
        period: "T1"
    },
    {
        title: "Observatoire du marché des communications électroniques et du postal au Togo sur le deuxième trimestre 2024",
        description: "Date de publication : 15/08/2024",
        date: "15/08/2024",
        country: "Togo",
        period: "T2"
    },
    {
        title: "Observatoire du marché des communications électroniques et du postal au Togo sur le troisième trimestre 2024",
        description: "Date de publication : 20/11/2024",
        date: "20/11/2024",
        country: "Togo",
        period: "T3"
    },
    {
        title: "Observatoire du marché des communications électroniques et du postal au Togo sur le quatrième trimestre 2024",
        description: "Date de publication : 15/02/2025",
        date: "15/02/2025",
        country: "Togo",
        period: "T4"
    }
];

export default function MarketIndicatorsPage() {
    const [selectedCountry, setSelectedCountry] = useState<string>('Tous');
    const [selectedPeriod, setSelectedPeriod] = useState<string>('Tous');

    const filteredData = quarterlyData.filter(item => {
        const countryMatch = selectedCountry === 'Tous' || item.country === selectedCountry;
        const periodMatch = selectedPeriod === 'Tous' || item.period === selectedPeriod;
        return countryMatch && periodMatch;
    });

    return (
        <main>
            <SecondBanner
                title="Indicateurs du marché"
                description="Suivez les chiffres clés du secteur des télécommunications et du postal au Togo."
                imageSrc="/images/market.png"
                breadcrumb={[
                    {
                        label: "Accueil",
                        href: "/"
                    },
                    {
                        label: "Observatoire"
                    },
                    {
                        label: "Indicateurs du marché"
                    }
                ]}
            />

            {/* Main Statistics Section */}
            <section id="donnees-marche" className="container mx-auto px-4 py-16">
                <h2 className="md:text-5xl text-4xl font-bold mb-3 text-primary">
                    Données Télécoms & Postal
                </h2>
                <p className="mb-8 text-lg text-tertiary">
                    Données officielles publiées par l'ARCEP sur la performance et les volumes du marché.
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <StatCard
                        icon={<MobileIcon />}
                        title="Abonnés Mobile"
                        value="8.2M"
                        growth="+6.4%"
                    />
                    <StatCard
                        icon={<PenetrationIcon />}
                        title="Taux de pénétration"
                        value="97.3%"
                        growth="+2.1%"
                    />
                    <StatCard
                        icon={<InternetIcon />}
                        title="Abonnés Internet"
                        value="4.8M"
                        growth="+8.2%"
                    />
                    <StatCard
                        icon={<DataTrafficIcon />}
                        title="Trafic Data (TB)"
                        value="245TB"
                        growth="+12.5%"
                    />
                </div>

                <div className="bg-[#D6F1F3] p-8 rounded-lg">
                    {/* Operator Table */}
                    <h3 className="text-xl font-semibold mb-4 text-primary">
                        Répartition par opérateur
                    </h3>
                    <OperatorTable />
                </div>
            </section>

            {/* Interactive Charts Section */}
            <InteractiveChartsSection />

            <section className="container mx-auto px-4 py-16">
                <div className="mb-8">
                    <h2 className="text-3xl md:text-5xl font-bold mb-3 text-primary">
                        Statistiques trimestrielles et annuelles
                    </h2>
                    <p className="text-lg text-tertiary" >
                        Retrouvez les indicateurs mis à jour chaque trimestre et chaque année pour suivre la dynamique du marché.
                    </p>
                </div>

                {/* Filters */}
                <div className="mb-8">
                    {/* Periods Filter */}
                    <div className="flex flex-col md:flex-row gap-3 items-center">
                        <label className="block text-sm font-medium mb-2 flex text-tertiary gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M8.33238 16.6667C8.33231 16.8215 8.37539 16.9733 8.45679 17.1051C8.53819 17.2368 8.65469 17.3433 8.79322 17.4125L10.4599 18.2458C10.587 18.3093 10.7282 18.3393 10.8701 18.3329C11.012 18.3264 11.1499 18.2838 11.2707 18.2091C11.3916 18.1344 11.4913 18.03 11.5604 17.9059C11.6295 17.7818 11.6658 17.6421 11.6657 17.5V11.6667C11.6659 11.2537 11.8194 10.8554 12.0965 10.5492L18.1157 3.89167C18.2236 3.77213 18.2945 3.6239 18.32 3.4649C18.3454 3.3059 18.3242 3.14294 18.259 2.99573C18.1937 2.84851 18.0872 2.72335 17.9524 2.63538C17.8175 2.5474 17.6601 2.50038 17.499 2.5H2.49905C2.33789 2.50006 2.1802 2.54685 2.04509 2.6347C1.90998 2.72255 1.80324 2.84769 1.7378 2.99497C1.67237 3.14225 1.65104 3.30534 1.6764 3.46449C1.70177 3.62364 1.77274 3.77203 1.88072 3.89167L7.90155 10.5492C8.17866 10.8554 8.33219 11.2537 8.33238 11.6667V16.6667Z" stroke="#4A5565" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Trimestre
                        </label>
                        <div className="flex flex-wrap gap-2 md:gap-3">
                            {filters.periods.map((period) => (
                                <button
                                    key={period}
                                    onClick={() => setSelectedPeriod(period)}
                                    className={`px-3 md:px-4 py-2 rounded font-medium transition-colors text-sm ${selectedPeriod === period
                                        ? 'text-white bg-primary'
                                        : 'border border-primary text-primary hover:bg-primary/10'
                                        }`}
                                >
                                    {period}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Stats Cards Grid */}
                {filteredData.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredData.map((item, index) => (
                            <QuarterlyStatsCard
                                key={index}
                                title={item.title}
                                description={item.description}
                                date={item.date}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 text-tertiary">
                        <p className="text-lg">Aucun résultat trouvé pour les filtres sélectionnés.</p>
                    </div>
                )}
            </section>

            {/* PDF Downloads Section */}
            <section className="py-16" style={{ backgroundColor: '#D6F1F3' }}>
                <div className="container mx-auto px-4">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold mb-3" style={{ color: '#00667E' }}>
                            Téléchargements PDF
                        </h2>
                        <p className="text-lg text-tertiary">
                            Téléchargez nos rapports statistiques, fiches synthétiques et études de performance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <PDFDownloadCard
                            title="Statistiques T4 2023 – Synthèse"
                            description="Vue d'ensemble trimestrielle"
                        />
                        <PDFDownloadCard
                            title="Rapport annuel 2023 – Indicateurs"
                            description="Rapport complet annuel"
                        />
                        <PDFDownloadCard
                            title="Statistiques T2 2023"
                            description="Données du deuxième trimestre"
                        />
                        <PDFDownloadCard
                            title="Feuille de performance réseau 2023"
                            description="Analyse de performance"
                        />
                    </div>
                </div>
                <FooterWaveColor color="#D6F1F3" />
            </section>
        </main>
    );
}