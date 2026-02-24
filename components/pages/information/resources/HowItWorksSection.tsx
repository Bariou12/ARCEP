"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface Step {
  number: number;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Choisissez Votre Objectif de Simulation",
    description:
      "Sélectionnez le type de comparaison que vous souhaitez effectuer : mobile, internet fixe, ou les deux. Vous pouvez comparer les offres par catégorie de service.",
  },
  {
    number: 2,
    title: "Définissez Votre Profil d'Utilisation",
    description:
      "Indiquez votre mode de consommation actuel ou votre budget mensuel. Vous pouvez choisir entre une simulation basée sur votre consommation ou sur votre budget.",
  },
  {
    number: 3,
    title: "Spécifiez Votre Environnement Technique",
    description:
      "Pour les offres internet fixe, précisez les détails de votre résidence et les adaptateurs disponibles. Ces informations permettent d'affiner les recommandations.",
  },
  {
    number: 4,
    title: "Consultez et Agissez sur les Résultats",
    description:
      "Explorez le tableau comparatif des offres des opérateurs. Chaque résultat inclut un lien direct pour finaliser votre choix avec l'opérateur sélectionné.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-[#E8F8F9] py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 items-start">

            <div>
              <h2 className="text-xl md:text-4xl font-bold text-black mb-6 leading-tight">
                Comment ça marche?
              </h2>
              <p className="text-base md:text-lg text-gray-700 mb-8 leading-relaxed">
                Ce guide étape par étape vous permet d'utiliser pleinement la
                puissance de notre outil pour trouver l'offre qui correspond
                parfaitement à vos besoins et à votre budget.
              </p>
              {/* <Button
                className="bg-[#046F86] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#035a6d] transition-colors duration-200"
              >
                Voir la démo
              </Button> */}
            </div>

            <div className="space-y-6">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="flex gap-4 items-start rounded-lg p-6 "
                >

                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-[#008236] rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-[#046F86] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
    </section>
  );
}

