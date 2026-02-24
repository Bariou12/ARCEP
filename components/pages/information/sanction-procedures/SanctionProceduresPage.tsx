"use client"

import { FullWidthBanner } from '@/components/banners/FullWidthBanner'
import Container from '@/components/ui/Container'
import { SanctionCard } from '@/components/ui/SanctionCard'
import { ProcessSteps } from '@/components/ui/ProcessSteps'

const sanctions = [
  {
    company: "Togo Cellulaire",
    reason: "Non-conformité réglementaire",
    date: "15 Mars 2024",
    amount: "250 000 000 FCFA",
    description: "Au lendemain d'une audience publique et contradictoire au cours de laquelle l'opérateur Togo Cellulaire a été mis en situation de présenter ses moyens de défenses, le Comité de direction de l'ARCEP a infligé à Togo Cellulaire, par décision n°2022-006/ARCEP/CD/22 en date du 24 juin 2022, une amende de deux milliards trois cent soixante et un millions cent cinquante-huit mille trois cent onze (2 361 158 311) francs, correspondant à 2% de son chiffre d'affaires certifié de l'exercice 2021, pour manquements graves à son obligation de disponibilité permanente, continue et régulière des services de communications électroniques mobiles, conformément à l'article 31 de la loi sur les communications électroniques."
  },
  {
    company: "Moov Africa Togo",
    reason: "Violation des conditions de licence",
    date: "15 Mars 2024",
    amount: "180 000 000 FCFA",
    description: "Au lendemain d'une audience publique et contradictoire au cours de laquelle l'opérateur Togo Cellulaire a été mis en situation de présenter ses moyens de défenses, le Comité de direction de l'ARCEP a infligé à Togo Cellulaire, par décision n°2022-006/ARCEP/CD/22 en date du 24 juin 2022, une amende de deux milliards trois cent soixante et un millions cent cinquante-huit mille trois cent onze (2 361 158 311) francs, correspondant à 2% de son chiffre d'affaires certifié de l'exercice 2021, pour manquements graves à son obligation de disponibilité permanente, continue et régulière des services de communications électroniques mobiles, conformément à l'article 31 de la loi sur les communications électroniques."
  },
  {
    company: "T-Money",
    reason: "Non-conformité réglementaire",
    date: "15 Mars 2024",
    amount: "95 000 000 FCFA",
    description: "Au lendemain d'une audience publique et contradictoire au cours de laquelle l'opérateur Togo Cellulaire a été mis en situation de présenter ses moyens de défenses, le Comité de direction de l'ARCEP a infligé à Togo Cellulaire, par décision n°2022-006/ARCEP/CD/22 en date du 24 juin 2022, une amende de deux milliards trois cent soixante et un millions cent cinquante-huit mille trois cent onze (2 361 158 311) francs, correspondant à 2% de son chiffre d'affaires certifié de l'exercice 2021, pour manquements graves à son obligation de disponibilité permanente, continue et régulière des services de communications électroniques mobiles, conformément à l'article 31 de la loi sur les communications électroniques."
  }
]

const processSteps = [
  {
    number: 1,
    title: "Constatation du manquement",
    description: "Identification d'une violation réglementaire par les services de l'ARCEP."
  },
  {
    number: 2,
    title: "Mise en demeure",
    description: "Notification écrite à l'opérateur avec délai de régularisation."
  },
  {
    number: 3,
    title: "Instruction contradictoire",
    description: "Examen du dossier et audition de l'opérateur concerné."
  },
  {
    number: 4,
    title: "Décision de sanction",
    description: "Prononcé de la sanction par le Conseil de l'ARCEP et publication."
  }
]

export default function SanctionProceduresPage() {
  return (
    <main>

      {/* Cadre légal et réglementaire */}
      <section className="py-16 bg-white">
        <Container>
          <div className="mx-auto text-center">
            <h2 className="text-6xl font-bold text-[#004A5D] mb-6">Cadre légal et réglementaire</h2>
            <p className="text-[#00667E] leading-relaxed">
              Conformément à la loi n°2012-018 du 30 novembre 2012 portant réglementation des communications
              électroniques et des postes au Togo, l'ARCEP dispose du pouvoir de sanctionner les opérateurs en cas
              de manquement à leurs obligations. Les sanctions visent à garantir le respect des règles de
              concurrence, la qualité de service pour les usagers, et la conformité aux cahiers des charges. Elles
              s'inscrivent dans une démarche de transparence et d'équité.
            </p>
          </div>
        </Container>
      </section>

      {/* Sanctions récentes */}
      <section className="py-16 bg-gray-50">
        <Container>
          <div className="flex items-center justify-center gap-4 mb-12">
            <h2 className="md:text-3xl text-2xl font-bold text-[#004A5D]">Sanctions récentes</h2>
            <span className="bg-[#00667E] text-white text-sm px-4 py-1 rounded-full font-medium">
              3 sanctions
            </span>
          </div>

          <div className="space-y-6 max-w-5xl mx-auto">
            {sanctions.map((sanction, index) => (
              <SanctionCard
                key={index}
                company={sanction.company}
                reason={sanction.reason}
                date={sanction.date}
                amount={sanction.amount}
                description={sanction.description}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Processus de sanction */}
      <section className="py-16 bg-white">
        <Container>
          <h2 className="text-6xl font-bold text-[#004A5D] text-center mb-12">Processus de sanction</h2>
          <div className="max-w-5xl mx-auto">
            <ProcessSteps steps={processSteps} />
          </div>
        </Container>
      </section>
    </main>
  )
}
