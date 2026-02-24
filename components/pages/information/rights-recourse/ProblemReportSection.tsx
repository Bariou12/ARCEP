import { Separator } from "@/components/ui/separator";
import Image from "next/image";

export default function ProblemReportSection() {
  return (
    <section className="py-16 ">
      <div className="container mx-auto px-4 ">

        <Separator className="mb-32" />

        <div className="flex flex-col md:flex-row items-center gap-12">

          <div className="relative w-94 h-94  md:h-94 flex items-center justify-center ">
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
              <div
                className="absolute top-0 left-0 w-full h-1/2 rounded-t-full border-t-[24px] border-l-[24px] border-r-[24px] border-[#FF7300E5]">
              </div>
            </div>
            <div
              className="absolute inset-3 md:inset-4 rounded-full bg-white overflow-hidden flex items-center justify-center">
              <div className="relative w-full h-full">

                <Image
                  src="/images/profil4.png"
                  alt=""
                  fill
                  className="object-cover rounded-full z-0"
                  sizes="(min-width: 768px) 18rem, 15rem"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="md:w-2/3 text-center md:text-left">
            <h2 className="text-5xl font-bold text-primary mb-6">
              Vous avez un problème ?
            </h2>
            <p className="text-2xl text-tertiary mb-8 leading-relaxed">
              Déposez une réclamation en ligne et suivez son traitement en temps réel
            </p>
            <button className="bg-[#FF7300E5] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-500 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
              Signaler un problème
            </button>
          </div>
        </div>
        <Separator className="mt-32" />
      </div>
    </section>
  );
}
