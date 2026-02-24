'use client';

import React, { useState } from 'react';
import { InteractiveChartCard } from './InteractiveChartCard';

const filters = {
  countries: ['Togo', 'Togocom', 'Moov Africa'],
  periods: ['Période', 'T4 2025']
};

interface ChartData {
  title: string;
  chartType: 'line' | 'pie' | 'bar' | 'area';
  bgColor: string;
  chartBgColor: string;
  countries: string[];
  periods: string[];
}

const chartsData: ChartData[] = [
  {
    title: "Évolution des données mobile",
    chartType: "line",
    bgColor: "white",
    chartBgColor: "#F0F4FF",
    countries: ['Togo', 'Togocom', 'Moov Africa'],
    periods: ['Période', 'T4 2025']
  },
  {
    title: "Parts de marché",
    chartType: "pie",
    bgColor: "white",
    chartBgColor: "#F0FDF4",
    countries: ['Togo', 'Togocom', 'Moov Africa'],
    periods: ['Période', 'T4 2025']
  },
  {
    title: "Trafic Data mensuel",
    chartType: "bar",
    bgColor: "white",
    chartBgColor: "#F0F9FF",
    countries: ['Togo', 'Togocom', 'Moov Africa'],
    periods: ['Période', 'T4 2025']
  },
  {
    title: "Trafic Voix (minutes)",
    chartType: "area",
    bgColor: "white",
    chartBgColor: "#FFF7ED",
    countries: ['Togo', 'Togocom', 'Moov Africa'],
    periods: ['Période', 'T4 2025']
  }
];

export const InteractiveChartsSection = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>('Tous');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('T4 2025');

  return (
    <section id="graphiques-tableaux" className="py-16" style={{ backgroundColor: '#D6F1F3' }}>
      <div className="container mx-auto px-4">
        {/* Title */}
        <h2 className="text-3xl font-bold mb-3" style={{ color: '#00667E' }}>
          Graphiques et tableaux interactifs
        </h2>
        <p className="mb-8" style={{ color: '#4A5565' }}>
          Données officielles publiées par l&apos;ARCEP sur la performance et les volumes du marché.
        </p>

        {/* Filters */}
        <div className="mb-8">
          {/* Country/Operator Filters */}
          <div className="mb-4 flex flex-col md:flex-row gap-2 md:gap-4 items-center">
            <label className="block text-sm font-medium mb-2 flex text-tertiary gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8.33238 16.6667C8.33231 16.8215 8.37539 16.9733 8.45679 17.1051C8.53819 17.2368 8.65469 17.3433 8.79322 17.4125L10.4599 18.2458C10.587 18.3093 10.7282 18.3393 10.8701 18.3329C11.012 18.3264 11.1499 18.2838 11.2707 18.2091C11.3916 18.1344 11.4913 18.03 11.5604 17.9059C11.6295 17.7818 11.6658 17.6421 11.6657 17.5V11.6667C11.6659 11.2537 11.8194 10.8554 12.0965 10.5492L18.1157 3.89167C18.2236 3.77213 18.2945 3.6239 18.32 3.4649C18.3454 3.3059 18.3242 3.14294 18.259 2.99573C18.1937 2.84851 18.0872 2.72335 17.9524 2.63538C17.8175 2.5474 17.6601 2.50038 17.499 2.5H2.49905C2.33789 2.50006 2.1802 2.54685 2.04509 2.6347C1.90998 2.72255 1.80324 2.84769 1.7378 2.99497C1.67237 3.14225 1.65104 3.30534 1.6764 3.46449C1.70177 3.62364 1.77274 3.77203 1.88072 3.89167L7.90155 10.5492C8.17866 10.8554 8.33219 11.2537 8.33238 11.6667V16.6667Z" stroke="#4A5565" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Opérateur
            </label>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {['Tous', ...filters.countries].map((country) => (
                <button
                  key={country}
                  onClick={() => setSelectedCountry(country)}
                  className="px-3 md:px-4 py-2 rounded-full font-medium transition-all text-sm"
                  style={{
                    backgroundColor: selectedCountry === country ? '#00667E' : 'white',
                    color: selectedCountry === country ? 'white' : '#00667E',
                    border: '1px solid #00667E'
                  }}
                >
                  {country}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 md:gap-3 mt-2 md:mt-0">
              {filters.periods.map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className="px-3 md:px-4 py-2 rounded-full font-medium transition-all text-sm"
                  style={{
                    backgroundColor: selectedPeriod === period ? '#00667E' : 'white',
                    color: selectedPeriod === period ? 'white' : '#00667E',
                    border: '1px solid #00667E'
                  }}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Charts Grid */}
        {(() => {
          const filteredCharts = chartsData.filter(chart => {
            const countryMatch = selectedCountry === 'Tous' || chart.countries.includes(selectedCountry);
            const periodMatch = selectedPeriod === 'Période' || chart.periods.includes(selectedPeriod);
            return countryMatch && periodMatch;
          });

          return filteredCharts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCharts.map((chart, index) => (
                <InteractiveChartCard
                  key={index}
                  title={chart.title}
                  chartType={chart.chartType}
                  bgColor={chart.bgColor}
                  chartBgColor={chart.chartBgColor}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12" style={{ color: '#4A5565' }}>
              <p className="text-lg">Aucun graphique disponible pour les filtres sélectionnés.</p>
            </div>
          );
        })()}
      </div>
    </section>
  );
};
