"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const telecomOperators = [
  "ARCEP",
  "Togo Cellulaire",
  "Moov Africa Togo",
  "Togo Telecom",
  "Café Informatique et Télécommunications",
  "GVA (Canal Box)",
  "Teolis",
];

const postalOperators = ["La Poste", "Autre opérateur postal"];

export default function ComplaintFormSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto">
        <div className="mx-auto md:w-[100vw]">
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-[#ECECF1]">

            <form
              className="space-y-8 px-6 py-16 md:px-10"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="lastName"
                    className="text-sm font-medium text-black"
                  >
                    Votre nom <span className="text-red-500">*</span>
                  </label>
                  <Input
                    id="lastName"
                    className="bg-white border-1 border-black"
                    name="lastName"
                    placeholder="Ex : Kossi"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="firstName"
                    className="text-sm font-medium text-black"
                  >
                    Vos prénoms <span className="text-red-500">*</span>
                  </label>
                  <Input
                    className="bg-white border-1 border-black"
                    id="firstName"
                    name="firstName"
                    placeholder="Ex : Ahoefa"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-medium text-black"
                  >
                    Votre contact téléphonique <span className="text-red-500">*</span>
                  </label>
                  <Input
                    className="bg-white border-1 border-black"
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Ex : 99 99 99 99"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-black"
                  >
                    Votre adresse de messagerie <span className="text-red-500">*</span>
                  </label>
                  <Input
                    className="bg-white border-1 border-black"
                    id="email"
                    name="email"
                    type="email"
                    placeholder="nom@example.com"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-800">
                    Secteur de la plainte
                  </p>
                  <div className="space-y-2 rounded-lg border border-slate-200 p-4">
                    {[
                      {
                        id: "sector-telecom",
                        label:
                          "Télécommunications (Communications Électroniques)",
                        value: "telecom",
                      },
                      { id: "sector-postal", label: "Postes", value: "postal" },
                    ].map((sector) => (
                      <label
                        key={sector.id}
                        className="flex cursor-pointer items-start gap-3 text-sm text-black"
                      >
                        <input
                          type="radio"
                          name="sector"
                          value={sector.value}
                          defaultChecked={sector.value === "telecom"}
                          className="mt-1 h-4 w-4 text-black focus:ring-black"
                        />
                        <span>{sector.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-800">
                    Opérateur Télécoms
                  </p>
                  <div className="space-y-2 rounded-lg border border-slate-200 p-4">
                    {telecomOperators.map((operator, index) => (
                      <label
                        key={operator}
                        className="flex cursor-pointer items-center gap-3 text-sm text-black"
                      >
                        <input
                          type="radio"
                          name="telecomOperator"
                          value={operator}
                          defaultChecked={index === 0}
                          className="h-4 w-4 "
                        />
                        <span>{operator}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-800">
                    Opérateur Postal
                  </p>
                  <div className="space-y-2 rounded-lg border border-slate-200 p-4">
                    {postalOperators.map((operator, index) => (
                      <label
                        key={operator}
                        className="flex cursor-pointer items-center gap-3 text-sm text-black"
                      >
                        <input
                          type="radio"
                          name="postalOperator"
                          value={operator}
                          defaultChecked={index === 0}
                          className="h-4 w-4 text-[#046F86] focus:ring-black import"
                        />
                        <span>{operator}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="referenceNumber"
                    className="text-sm font-medium text-black"
                  >
                    Numéro lié à la plainte
                  </label>
                  <Input
                    className="bg-white border-1 border-black"
                    id="referenceNumber"
                    name="referenceNumber"
                    placeholder="Ex : 000000"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="text-sm font-medium text-black"
                  >
                    Objet de la plainte
                  </label>
                  <Input
                    className="bg-white border-1 border-black"
                    id="subject"
                    name="subject"
                    placeholder="Ex : Qualité du service"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-black"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Détaillez votre plainte"
                  className="min-h-[160px] w-full rounded-md border border-black bg-white px-3 py-3 text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring md:text-sm"
                />
              </div>

              <div className="space-y-3 w-1/2">
                <p className="text-sm font-semibold text-slate-800">
                  Téléverser un ou plusieurs fichiers (10 Mo max)
                </p>
                <label
                  htmlFor="attachments"
                  className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-1 border-dashed border-black bg-slate-50/80 px-6 py-8 text-center text-sm text-black transition hover:border-[#046F86] hover:bg-slate-50"
                >
                  <span className="text-xs text-slate-500">
                    Glisser vos fichiers ici ou cliquer pour charger
                  </span>
                  <Input
                    id="attachments"
                    name="attachments"
                    type="file"
                    multiple
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-4 md:flex-col md:items-start md:justify-between">
                <label className="flex items-center gap-3 text-sm text-black">
                  <input
                    type="checkbox"
                    name="notRobot"
                    className="h-4 w-4 text-[#046F86] focus:ring-[#046F86]"
                  />
                  <span>Je ne suis pas un robot</span>
                </label>

                <Button
                  type="submit"
                  className="w-full bg-[#046F86] px-16 text-white hover:bg-[#035a6d] md:w-auto"
                >
                  Envoyer
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="container mx-auto">
        <Separator className="text-gray-200 mt-28" />
      </div>
    </section>
  );
}