"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function TrackComplaintSection() {
  return (
    <section className=" py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto md:w-full text-center">
          <p className="mb-4 text-lg font-semibold text-[#FF7300]">
            Je fais un suivi de mes plaintes
          </p>
          <h1 className="text-2xl font-semibold leading-snug text-slate-900 md:text-4xl">
            Entrez votre numéro de plainte et suivez
            <br />
            son parcours en temps réel
          </h1>

          <form
            className="mt-10 flex flex-col items-stretch justify-center gap-3 md:flex-row md:gap-4"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="md:flex-1">
              <Input
                type="text"
                placeholder="xxxxxxxx"
                className="h-12 w-full rounded-md border border-slate-300 bg-white px-4 text-base md:h-14"
              />
            </div>
            <Button
              type="submit"
              className="h-12 w-full bg-[#046F86] px-6 text-sm font-semibold text-white hover:bg-[#035a6d] md:h-14 md:w-auto"
            >
              Lancer la vérification →
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}


