"use client";

import { Button } from "@/components/ui/button";

interface ResourceCardSectionProps {
  title: string;
  description: string;
  image: string;
  imageBg: string;
  illustration?: React.ReactNode;
}

export default function ResourceCardSection({
  title,
  description,
  image,
  imageBg,
}: ResourceCardSectionProps) {
  return (
    <section className="relative py-8 md:py-16 bg-white overflow-hidden">

      <img
        src="/images/clipg.png"
        alt=""
        className="pointer-events-none absolute left-164 top-48 -translate-y-1/2 w-28 md:w-42"
      />
      <img
        src="/images/clipd.png"
        alt=""
        className="pointer-events-none absolute right-164 -bottom-28 -translate-y-1/2 w-28 md:w-42"
      />
      <div className="relative  container mx-auto px-4">
        <div className="flex justify-center">
          <div className="w-85 border border-[#F4E8B5] px-4 pt-4 rounded-lg bg-white">
            <div className='mb-4 text-center'>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {title}
              </h3>
              <p className="text-sm text-gray-600 mb-6 line-clamp-3">
                {description}
              </p>
              <Button
                variant="outline"
                className="border-gray-300 hover:bg-gray-50"
              >
                Tester
              </Button>
            </div>
            <div className={`${imageBg} rounded-lg aspect-square flex items-center justify-center overflow-hidden transition-all duration-300 hover:-translate-y-2`}>
              <img
                src={image}
                alt={title}
                className="w-full h-32 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

