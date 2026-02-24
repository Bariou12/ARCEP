import React from 'react';
import { GuideCard } from './GuideCard';

const guidesData = [
  {
    id: 1,
    title: "Guide de déploiement fibre optique",
    description: "Recommandations pour le déploiement des infrastructures FTTH.",
    type: 'fiber' as const,
    downloadUrl: "#"
  },
  {
    id: 2,
    title: "Guide de sécurité des réseaux",
    description: "Préconisations pour la sécurisation des infrastructures de communication.",
    type: 'security' as const,
    downloadUrl: "#"
  },
  {
    id: 3,
    title: "Guide de qualité de service",
    description: "Normes et recommandations pour la qualité de service.",
    type: 'quality' as const,
    downloadUrl: "#"
  }
];

export const GuidesSection = () => {
  return (
    <section className="py-16 bg-[#F9FAFB]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-3 text-primary">
          Guides de préconisation
        </h2>
        <p className="mb-8 text-tertiary">
          Recommandations techniques officielles destinées aux opérateurs et acteurs du secteur.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guidesData.map((guide) => (
            <GuideCard
              key={guide.id}
              title={guide.title}
              description={guide.description}
              type={guide.type}
              downloadUrl={guide.downloadUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
