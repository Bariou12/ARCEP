"use client"

import DynamicCard from '@/components/ui/DynamicCard'
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useEffect, useRef, useState } from "react";

export default function QuickAccess() {
    const [api, setApi] = useState<CarouselApi | undefined>(undefined)
    const [selectedIndex, setSelectedIndex] = useState(0)
    const lastScrollTime = useRef(0)

    const quickAccessItems = [
        {
            id: 1,
            image: '/images/frame1.png',
            backgroundColor: '#046F86',
            badge: 'Signaler une panne / réclamation',
            description: 'Déclarez un problème avec votre service télécom et laissez-nous vous aider à obtenir une solution.',
            descriptionColor: '#FFF'
        },
        {
            id: 2,
            image: '/images/frame2.png',
            backgroundColor: '#b7c6c7ff',
            badge: 'Consulter la qualité des réseaux',
            description: 'Voyez en temps réel comment les réseaux des opérateurs se comportent près de chez vous.',
            descriptionColor: '#000'
        },
        {
            id: 3,
            image: '/images/frame3.png',
            backgroundColor: '#565D67',
            badge: 'Soumettre une demande d’autorisation',
            description: 'Déposez facilement vos demandes officielles si vous êtes un opérateur ou un fournisseur de services.',
            descriptionColor: '#FFF'
        },
        {
            id: 4,
            image: '/images/frame1.png',
            backgroundColor: '#784F60',
            badge: 'Soumettre une demande d’autorisation',
            description: 'Déposez facilement vos demandes officielles si vous êtes un opérateur ou un fournisseur de services.',
            descriptionColor: '#FFF'
        },
        {
            id: 5,
            image: '/images/frame2.png',
            backgroundColor: '#046F86',
            badge: 'Soumettre une demande d’autorisation',
            description: 'Déposez facilement vos demandes officielles si vous êtes un opérateur ou un fournisseur de services.',
            descriptionColor: '#FFF'
        }
    ]

    useEffect(() => {
        if (!api) return

        const onSelect = () => {
            setSelectedIndex(api.selectedScrollSnap())
        }

        const handleWheel = (e: WheelEvent) => {
            const now = Date.now();
            // Throttling pour éviter de défiler 10 cartes d'un coup (cooldown de 500ms)
            if (now - lastScrollTime.current < 700) return;

            if (Math.abs(e.deltaY) > 10 || Math.abs(e.deltaX) > 10) {
                // Si on est dans le carrousel, on intercepte le scroll pour le transformer en mouvement horizontal
                if (e.deltaY > 0 || e.deltaX > 0) {
                    if (api.canScrollNext()) {
                        e.preventDefault();
                        api.scrollNext();
                        lastScrollTime.current = now;
                    }
                } else {
                    if (api.canScrollPrev()) {
                        e.preventDefault();
                        api.scrollPrev();
                        lastScrollTime.current = now;
                    }
                }
            }
        };

        onSelect()
        api.on("select", onSelect)

        const root = api.rootNode();
        // On ajoute l'écouteur de wheel sur le noeud racine du carrousel
        root.addEventListener("wheel", handleWheel as any, { passive: false });

        return () => {
            api.off("select", onSelect)
            root.removeEventListener("wheel", handleWheel as any);
        }
    }, [api])

    return (
        <section
            className="py-24 bg-[#DAEEF2]"
        >
            <div className="container mx-auto px-4">
                <div className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-sans font-bold text-black mb-4">
                        Accès Rapide
                    </h2>
                    <p className="max-w-xl text-black/70 text-base md:text-lg">
                        Accédez en un clic aux services dont vous avez le plus souvent besoin.
                    </p>
                </div>
            </div>

            <Carousel
                className="w-full relative"
                setApi={setApi}
                opts={{
                    align: "start",
                    loop: false,
                }}
            >
                <CarouselContent className="ml-1 md:ml-[1%] xl:ml-[4%]">
                    {quickAccessItems.map((item) => (
                        <CarouselItem
                            key={item.id}
                            className="pl-4 md:pl-6 basis-[92%] sm:basis-[60%] lg:basis-[24%]"
                        >
                            <div className="h-full">
                                <DynamicCard
                                    image={item.image}
                                    backgroundColor={item.backgroundColor}
                                    badge={item.badge}
                                    description={item.description}
                                    descriptionColor={item.descriptionColor}
                                />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                <div className="container mx-auto px-4">
                    <div className="flex justify-end gap-3 mt-12">
                        <CarouselPrevious className="static translate-y-0" />
                        <CarouselNext className="static translate-y-0" />
                    </div>
                </div>
            </Carousel>
        </section>
    )
}
