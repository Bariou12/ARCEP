'use client';

import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PublicationCard } from './PublicationCard';

// Sample data - replace with real data from API or CMS
const publicationsData = {
  rapports: [
    {
      id: 1,
      title: "Rapport d'activités 2023",
      description: "Bilan des missions de régulation, actions de contrôle et performance des secteurs télécom et postal.",
      date: "21 Mars 2024",
      pageCount: 162,
      downloadUrl: "#"
    },
    {
      id: 2,
      title: "Rapport d'activités 2023",
      description: "Bilan des missions de régulation, actions de contrôle et performance des secteurs télécom et postal.",
      date: "21 Mars 2024",
      pageCount: 162,
      downloadUrl: "#"
    },
    {
      id: 3,
      title: "Rapport d'activités 2023",
      description: "Bilan des missions de régulation, actions de contrôle et performance des secteurs télécom et postal.",
      date: "21 Mars 2024",
      pageCount: 162,
      downloadUrl: "#"
    },
    {
      id: 4,
      title: "Rapport d'activités 2023",
      description: "Bilan des missions de régulation, actions de contrôle et performance des secteurs télécom et postal.",
      date: "21 Mars 2024",
      pageCount: 162,
      downloadUrl: "#"
    },
    {
      id: 5,
      title: "Rapport d'activités 2023",
      description: "Bilan des missions de régulation, actions de contrôle et performance des secteurs télécom et postal.",
      date: "21 Mars 2024",
      pageCount: 162,
      downloadUrl: "#"
    },
    {
      id: 6,
      title: "Rapport d'activités 2023",
      description: "Bilan des missions de régulation, actions de contrôle et performance des secteurs télécom et postal.",
      date: "21 Mars 2024",
      pageCount: 162,
      downloadUrl: "#"
    },
    {
      id: 7,
      title: "Rapport d'activités 2023",
      description: "Bilan des missions de régulation, actions de contrôle et performance des secteurs télécom et postal.",
      date: "21 Mars 2024",
      pageCount: 162,
      downloadUrl: "#"
    },
    {
      id: 8,
      title: "Rapport d'activités 2023",
      description: "Bilan des missions de régulation, actions de contrôle et performance des secteurs télécom et postal.",
      date: "21 Mars 2024",
      pageCount: 162,
      downloadUrl: "#"
    },
    {
      id: 9,
      title: "Rapport d'activités 2023",
      description: "Bilan des missions de régulation, actions de contrôle et performance des secteurs télécom et postal.",
      date: "21 Mars 2024",
      pageCount: 162,
      downloadUrl: "#"
    }
  ],
  etudes: [
    {
      id: 10,
      title: "Étude de marché 2023",
      description: "Analyse approfondie du marché des télécommunications et tendances du secteur postal.",
      date: "15 Avril 2024",
      pageCount: 98,
      downloadUrl: "#"
    }
  ],
  consultations: [
    {
      id: 11,
      title: "Consultation publique 2023",
      description: "Documents de consultation sur les nouvelles réglementations et projets de l'ARCEP.",
      date: "10 Mai 2024",
      pageCount: 45,
      downloadUrl: "#"
    }
  ],
  decisions: [
    {
      id: 12,
      title: "Décisions réglementaires 2023",
      description: "Ensemble des décisions et consultations publiques de l'année.",
      date: "5 Juin 2024",
      pageCount: 120,
      downloadUrl: "#"
    }
  ]
};

export const PublicationsTabsSection = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <Tabs defaultValue="rapports">
        <TabsList className="w-full overflow-x-auto flex-nowrap md:flex-nowrap border mb-8 bg-transparent rounded h-auto p-0 flex flex-row md:justify-between gap-2 md:gap-4 px-2">
          <TabsTrigger
            value="rapports"
            className="data-[state=active]:bg-[#D6F6FF] data-[state=active]:text-primary rounded-none text-tertiary px-4 py-2"
          >
            Rapports d'activité
          </TabsTrigger>
          <TabsTrigger
            value="etudes"
            className="data-[state=active]:bg-[#D6F6FF] data-[state=active]:text-primary rounded-none text-tertiary px-4 py-2"
          >
            Études / Enquêtes
          </TabsTrigger>
          <TabsTrigger
            value="consultations"
            className="data-[state=active]:bg-[#D6F6FF] data-[state=active]:text-primary rounded-none text-tertiary px-4 py-2"
          >
            Consultations
          </TabsTrigger>
          <TabsTrigger
            value="decisions"
            className="data-[state=active]:bg-[#D6F6FF] data-[state=active]:text-primary rounded-none text-tertiary px-4 py-2"
          >
            Décisions et consultations publiques
          </TabsTrigger>
        </TabsList>

        <TabsContent value="rapports" className="mt-8">
          <div className="grid gap-6">
            {publicationsData.rapports.map((publication) => (
              <PublicationCard
                key={publication.id}
                title={publication.title}
                description={publication.description}
                date={publication.date}
                pageCount={publication.pageCount}
                downloadUrl={publication.downloadUrl}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="etudes" className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicationsData.etudes.map((publication) => (
              <PublicationCard
                key={publication.id}
                title={publication.title}
                description={publication.description}
                date={publication.date}
                pageCount={publication.pageCount}
                downloadUrl={publication.downloadUrl}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="consultations" className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicationsData.consultations.map((publication) => (
              <PublicationCard
                key={publication.id}
                title={publication.title}
                description={publication.description}
                date={publication.date}
                pageCount={publication.pageCount}
                downloadUrl={publication.downloadUrl}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="decisions" className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicationsData.decisions.map((publication) => (
              <PublicationCard
                key={publication.id}
                title={publication.title}
                description={publication.description}
                date={publication.date}
                pageCount={publication.pageCount}
                downloadUrl={publication.downloadUrl}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
};
