'use client'

import SectionTitle from '@/components/shared/SectionTitle'
import TestimonialCard from '@/components/ui/TestimonialCard'
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { useEffect, useRef, useState } from 'react';

export default function UsersVoice() {

  const [api, setApi] = useState<CarouselApi>();
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const directionRef = useRef<"forward" | "backward">("forward");

  useEffect(() => {
    if (!api) return;
    const startAutoScroll = () => {
      timerRef.current = setInterval(() => {
        if (directionRef.current === "forward") {
          if (api.canScrollNext()) {
            api.scrollNext();
          } else {
            directionRef.current = "backward";
            if (api.canScrollPrev()) {
              api.scrollPrev();
            }
          }
        } else {
          if (api.canScrollPrev()) {
            api.scrollPrev();
          } else {
            directionRef.current = "forward";
            if (api.canScrollNext()) {
              api.scrollNext();
            }
          }
        }
      }, 3000);
    };
    const stopAutoScroll = () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
    startAutoScroll();
    const carousel = api.rootNode();
    carousel?.addEventListener('mouseenter', stopAutoScroll);
    carousel?.addEventListener('mouseleave', startAutoScroll);
    return () => {
      stopAutoScroll();
      carousel?.removeEventListener('mouseenter', stopAutoScroll);
      carousel?.removeEventListener('mouseleave', startAutoScroll);
    };
  }, [api]);

  interface TestimonialData {
    id: number;
    name: string;
    role: string;
    content: string;
    avatar: string;
    tags: string;
    rating?: number;
  }

  const testimonials: TestimonialData[] = [
    {
      id: 1,
      name: 'Sophie Martin',
      role: 'Particulier',
      content: 'À Togoville, ma petite entreprise dépend entièrement d’Internet. Lorsque j’ai signalé une panne et que l’ARCEP a fait bouger les choses, j’ai eu le sentiment d’être entendu. ',
      avatar: '/images/Image_citoyen.png',
      tags: "Problème resolu en 3 semaines, Suivi personalisé"
    },
    {
      id: 2,
      name: 'Jean Dupont',
      role: 'Professionnel',
      content: 'Grâce aux conseils de l\'ARCEP, j\'ai pu résoudre mon litige avec mon opérateur rapidement. Un service très utile pour les consommateurs.',
      avatar: '/images/Image_Container.png',
      tags: "Service client, Rapide, Efficace"
    },
    {
      id: 3,
      name: 'Marie Lefebvre',
      role: 'Particulier',
      content: 'À Togoville, ma petite entreprise dépend entièrement d’Internet. Lorsque j’ai signalé une panne et que l’ARCEP a fait bouger les choses, j’ai eu le sentiment d’être entendu. ',
      avatar: '/images/Image_citoyen.png',
      tags: "Service client, Rapide, Efficace"
    },
    {
      id: 4,
      name: 'Pierre Bernard',
      role: 'Entreprise',
      content: 'Documentation complète et ressources de qualité. L\'ARCEP fait un excellent travail pour informer et protéger les consommateurs.',
      avatar: '/images/Image_Container.png',
      tags: "Problème resolu en 3 semaines, Suivi personalisé"
    }
  ]

  return (
    <section className="relative py-8 md:py-16 bg-white px-4">

      <img
        src="/images/clipd.png"
        alt=""
        className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-24 md:w-72"
      />
      <img
        src="/images/clipg.png"
        alt=""
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-24 md:w-72"
      />
      <div className=" relative container mx-auto ">
        <h2 className="text-black text-center font-bold text-3xl md:text-6xl mb-2">
          La voix de nos usagers
        </h2>

        <Carousel className="w-full max-w-5xl mx-auto" setApi={setApi}>
          <CarouselContent>
            {testimonials.map((testimonial) => (

              <CarouselItem
                key={testimonial.id}
                className="basis-full"
              >
                <TestimonialCard {...testimonial} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>

  )
}
