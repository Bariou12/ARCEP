"use client";

import Link from "next/link";
import { resources } from "@/types/resources";

interface OtherResourcesSectionProps {
  currentSlug: string;
}

export default function OtherResourcesSection({ currentSlug }: OtherResourcesSectionProps) {
  const otherResources = resources.filter(resource => resource.slug !== currentSlug);

  return (
    <section className="bg-[#E8F8F9] py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-row">
          <div className="w-1/2">
            <h2 className="text-5xl md:text-3xl font-bold text-primary mb-8">
              Ces outils peuvent également vous interesser
            </h2>
            <span className="text-black text-lg">
              L'ARCEP met à votre disposition d’autres outils numériques pour vous informer, vous aider à prendre des décisions et mieux comprendre la qualité des services de communications électroniques.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherResources.map((resource) => (
            <Link
              key={resource.id}
              href={`/information/resources/${resource.slug}`}
              className="group"
            >
              <div className=" h-full flex flex-col mt-4">
                <div className={`${resource.imageBg} rounded-lg aspect-square flex items-center justify-center`}>
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="w-60 h-60 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}