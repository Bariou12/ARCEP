"use client";

import { useEffect, useRef, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import StatCard from "@/components/ui/StatCard";

interface Stat {
  title: string;
  value1: string;
  content:string;
  value2: string;
  variant?: "primary" | "orange";
}

interface StatsTimelineProps {
  stats: Stat[];
}

export default function StatsTimeline({ stats }: StatsTimelineProps) {

  const [api, setApi] = useState<CarouselApi | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);


  return (
    <div
      ref={containerRef}
      className="relative h-[80vh] w-full mx-auto overflow-hidden"
    >
      {/* Ligne verticale centrale */}
      <div className="pointer-events-none absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[#CDEFF2]" />

      <Carousel
        className="h-full"
        orientation="vertical"
        opts={{ loop: false }}
        setApi={setApi}
      >
        <CarouselContent className="h-full flex-col">
          {stats.map((stat, index) => (
            <CarouselItem
              key={index}
              className="flex h-full basis-full items-center justify-center"
            >
              <div className="flex h-full flex-col items-stretch justify-center gap-10">
                <StatCardPanel stat={stat} />

              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}

function StatCardPanel({ stat }: { stat: Stat }) {
  return (
    <div className="w-full rounded-xl bg-white px-10 py-4 shadow-md">
      <StatCard title={stat.title} value1={stat.value1} value2={stat.value2} content={stat.content} />
    </div>
  );
}
