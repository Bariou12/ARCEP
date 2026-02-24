"use client";

import { Button } from "@/components/ui/button";

export default function CallToActionSection() {
  return (
    <section className="bg-white mt-38">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex md:flex-row flex-col mb-2 md:mb-0 gap-8 md:gap-12">
            <div className="flex-1 -mt-12">
              <h2 className="text-xl md:text-4xl font-bold text-black leading-tight">
                Prêt à Prendre le Contrôle de Vos Communications ?
              </h2>
            </div>

            <div className="flex flex-col justify-end items-center">
              <img
                src="/images/appel.png"
                alt="Femme professionnelle"
                className="object-contain w-full max-w-[200px] md:max-w-[300px] rounded-lg"
              />
            </div>
            <div className="flex-1 text-start">
              <p className="text-base md:text-lg text-gray-700 mb-6 leading-relaxed">
                Commencez votre simulation en quelques clics et assurez-vous
                de toujours payer le juste prix pour la juste qualité!
              </p>
              <Button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#035a6d] transition-colors duration-200">
                Tester le simulateur
              </Button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
