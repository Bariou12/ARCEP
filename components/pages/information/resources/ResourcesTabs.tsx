"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const tabs = [
  { id: "simulateur", label: "Simulateur Tarifaire", slug: "simulateur-tarifaire" },
  { id: "myperf", label: "MyPerf", slug: "myperf" },
  { id: "services", label: "Services en ligne", slug: "services-en-ligne" },
  { id: "couverture", label: "Couverture du réseau mobile", slug: "couverture-reseau-mobile" },
];

interface ResourcesTabsProps {
  activeTab?: string;
}

export default function ResourcesTabs({ activeTab = "simulateur" }: ResourcesTabsProps) {
  const router = useRouter();
  const [currentTab, setCurrentTab] = useState(activeTab);

  useEffect(() => {
    setCurrentTab(activeTab);
  }, [activeTab]);

  const handleTabClick = (tabId: string, slug: string) => {
    setCurrentTab(tabId);
    router.push(`/information/resources/${slug}`);
  };

  return (
    <section className="bg-white py-2 border border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap gap-2 justify-between items-center">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id, tab.slug)}
              className={`py-2 px-2 rounded-lg font-medium text-sm md:text-base transition-colors duration-200 ${
                currentTab === tab.id
                  ? "bg-[#D6F1F3] text-lg text-[#046F86]"
                  : "bg-white text-lg text-tertiary font-bold hover:bg-white"
              } cursor-pointer`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

