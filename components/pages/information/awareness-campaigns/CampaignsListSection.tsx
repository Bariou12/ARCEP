"use client";

import KnowMore from "@/public/icons/KnowMore";
import { useState, useEffect, useRef } from "react";

interface Campaign {
  id: string;
  title: string;
  description: string;
  image: string;
  status: "Actif" | "A venir";
  startDate: string;
  endDate: string;
  duration: string;
  target: string;
  tags: string[];
  year: number;
}

const campaigns: Campaign[] = [
  {
    id: "1",
    title: "Protection des Données Personnelles",
    description: "Campagne nationale de sensibilisation sur la protection des données personnelles et les bonnes pratiques numériques.",
    image: "/images/campaigns/campaign1.jpg",
    status: "Actif",
    startDate: "15 Jan 2025",
    endDate: "15 Mars 2025",
    duration: "60 Jours",
    target: "250,000+ citoyens",
    tags: ["Ateliers en ligne", "Affiches", "Spots TV/Radio"],
    year: 2025
  },
  {
    id: "2",
    title: "Lutte Contre les Arnaques Téléphoniques",
    description: "Informer et protéger les consommateurs contre les fraudes et arnaques par téléphone et SMS.",
    image: "/images/campaigns/campaign1.jpg",
    status: "Actif",
    startDate: "11 Fév 2025",
    endDate: "30 Avr 2025",
    duration: "79 Jours",
    target: "Tout le territoire",
    tags: ["Guide pratique", "Numéro vert", "Campagne médias"],
    year: 2025
  },
  {
    id: "3",
    title: "Utilisation Responsable d'Internet",
    description: "Promouvoir l'usage responsable et sécurisé d'Internet, notamment auprès des jeunes et des familles.",
    image: "/images/campaigns/campaign1.jpg",
    status: "A venir",
    startDate: "1 Mai 2025",
    endDate: "31 Juil 2025",
    duration: "92 Jours",
    target: "100+ écoles",
    tags: ["Tournée scolaire", "Webinaires", "Contenus pédagogiques"],
    year: 2025
  }
];

type FilterType = "all" | "en-cours" | "a-venir";

export default function CampaignsListSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [selectedYear, setSelectedYear] = useState<number | "all">("all");
  const [isYearDropdownOpen, setIsYearDropdownOpen] = useState(false);
  const yearDropdownRef = useRef<HTMLDivElement>(null);

  const filters = [
    { id: "all" as const, label: "Tous" },
    { id: "en-cours" as const, label: "En cours" },
    { id: "a-venir" as const, label: "A venir" }
  ];

  // Extract unique years from campaigns
  const availableYears = Array.from(new Set(campaigns.map(c => c.year))).sort((a, b) => b - a);

  // Filter campaigns based on active filter and selected year
  const filteredCampaigns = campaigns.filter((campaign) => {
    // Status filter
    const statusMatch =
      activeFilter === "all" ||
      (activeFilter === "en-cours" && campaign.status === "Actif") ||
      (activeFilter === "a-venir" && campaign.status === "A venir") 

    // Year filter
    const yearMatch = selectedYear === "all" || campaign.year === selectedYear;

    return statusMatch && yearMatch;
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (yearDropdownRef.current && !yearDropdownRef.current.contains(event.target as Node)) {
        setIsYearDropdownOpen(false);
      }
    };

    if (isYearDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isYearDropdownOpen]);

  // Get status display label and color
  const getStatusDisplay = (status: Campaign["status"]) => {
    switch (status) {
      case "Actif":
        return { label: "En cours", color: "bg-orange-500" };
      case "A venir":
        return { label: "A venir", color: "bg-[#B9EFF9]" };
      default:
        return { label: status, color: "bg-gray-500" };
    }
  };

  return (
    <section id="campagnes" className="py-16 bg-[#F8FCFF] px-6">
      <div className="container mx-auto">
        <h2 className="md:text-5xl text-3xl text-center md:text-start text-primary font-bold mb-8">
          Nos campagnes
        </h2>

        {/* Filters */}
        <div className="flex gap-3 mb-8 flex-wrap items-center">
          <div className="flex items-center gap-2">
            <span className="text-black flex gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8.33238 16.6667C8.33231 16.8215 8.37539 16.9733 8.45679 17.1051C8.53819 17.2368 8.65469 17.3433 8.79322 17.4125L10.4599 18.2458C10.587 18.3093 10.7282 18.3393 10.8701 18.3329C11.012 18.3264 11.1499 18.2838 11.2707 18.2091C11.3916 18.1344 11.4913 18.03 11.5604 17.9059C11.6295 17.7818 11.6658 17.6421 11.6657 17.5V11.6667C11.6659 11.2537 11.8194 10.8554 12.0965 10.5492L18.1157 3.89167C18.2236 3.77213 18.2945 3.6239 18.32 3.4649C18.3454 3.3059 18.3242 3.14294 18.259 2.99573C18.1937 2.84851 18.0872 2.72335 17.9524 2.63538C17.8175 2.5474 17.6601 2.50038 17.499 2.5H2.49905C2.33789 2.50006 2.1802 2.54685 2.04509 2.6347C1.90998 2.72255 1.80324 2.84769 1.7378 2.99497C1.67237 3.14225 1.65104 3.30534 1.6764 3.46449C1.70177 3.62364 1.77274 3.77203 1.88072 3.89167L7.90155 10.5492C8.17866 10.8554 8.33219 11.2537 8.33238 11.6667V16.6667Z" stroke="#4A5565" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-lg">Campagne</p>
            </span>
          </div>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 cursor-pointer rounded-lg font-medium transition-colors duration-200 text-sm ${activeFilter === filter.id
                ? "bg-primary text-white"
                : "bg-[#E5E7EB] text-black hover:bg-gray-300"
                }`}
            >
              {filter.label}
            </button>
          ))}

          {/* Year Filter */}
          <div className="relative" ref={yearDropdownRef}>
            <button
              type="button"
              onClick={() => setIsYearDropdownOpen(!isYearDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 text-sm bg-[#E5E7EB] text-black hover:bg-gray-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M5.33203 1.33398V4.00065" stroke="#4A5565" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10.668 1.33398V4.00065" stroke="#4A5565" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12.6667 2.66602H3.33333C2.59695 2.66602 2 3.26297 2 3.99935V13.3327C2 14.0691 2.59695 14.666 3.33333 14.666H12.6667C13.403 14.666 14 14.0691 14 13.3327V3.99935C14 3.26297 13.403 2.66602 12.6667 2.66602Z" stroke="#4A5565" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 6.66602H14" stroke="#4A5565" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Années</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className={`transition-transform duration-200 ${isYearDropdownOpen ? "rotate-180" : ""}`}
              >
                <path d="M3 4.5L6 7.5L9 4.5" stroke="#4A5565" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {isYearDropdownOpen && (
              <div className="absolute left-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-50 min-w-[120px]">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedYear("all");
                    setIsYearDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg ${
                    selectedYear === "all" ? "bg-gray-100 font-semibold" : ""
                  }`}
                >
                  Tous
                </button>
                {availableYears.map((year) => (
                  <button
                    key={year}
                    type="button"
                    onClick={() => {
                      setSelectedYear(year);
                      setIsYearDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg ${
                      selectedYear === year ? "bg-gray-100 font-semibold" : ""
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Campaigns Grid */}
        <div className="space-y-6">
          {filteredCampaigns.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>Aucune campagne trouvée avec les filtres sélectionnés.</p>
            </div>
          ) : (
            filteredCampaigns.map((campaign) => {
              const statusDisplay = getStatusDisplay(campaign.status);
              return (
                <div
                  key={campaign.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col md:flex-row"
                >
                  {/* Image */}
                  <div className="md:w-2/5 relative h-64 md:h-auto">
                    <div className={`absolute top-4 right-4 ${statusDisplay.color} text-white px-3 py-1 rounded text-sm font-semibold`}>
                      {statusDisplay.label}
                    </div>
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = '/images/placeholder.jpg';
                  }}
                />
              </div>

              {/* Content */}
              <div className="md:w-3/5 p-6">
                <h3 className="text-2xl font-normal text-primary mb-3">
                  {campaign.title}
                </h3>
                <p className="text-tertiary mb-4 leading-relaxed">
                  {campaign.description}
                </p>

                {/* Meta Info */}
                <div className="space-y-2 mb-4 text-sm flex items-center">
                  <div className="flex items-center gap-2 text-gray-600">
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M5.33203 1.33398V4.00065" stroke="#00667E" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M10.668 1.33398V4.00065" stroke="#00667E" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M12.6667 2.66602H3.33333C2.59695 2.66602 2 3.26297 2 3.99935V13.3327C2 14.0691 2.59695 14.666 3.33333 14.666H12.6667C13.403 14.666 14 14.0691 14 13.3327V3.99935C14 3.26297 13.403 2.66602 12.6667 2.66602Z" stroke="#00667E" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M2 6.66602H14" stroke="#00667E" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>
                      {campaign.startDate} - {campaign.endDate}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 ml-2 mb-2">
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M10.6654 14V12.6667C10.6654 11.9594 10.3844 11.2811 9.88432 10.781C9.38422 10.281 8.70594 10 7.9987 10H3.9987C3.29145 10 2.61318 10.281 2.11308 10.781C1.61298 11.2811 1.33203 11.9594 1.33203 12.6667V14" stroke="#00667E" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M10.668 2.08594C11.2398 2.23418 11.7462 2.56811 12.1078 3.03531C12.4693 3.50251 12.6654 4.07653 12.6654 4.66727C12.6654 5.25801 12.4693 5.83203 12.1078 6.29923C11.7462 6.76643 11.2398 7.10036 10.668 7.2486" stroke="#00667E" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M14.668 13.9993V12.6659C14.6675 12.0751 14.4709 11.5011 14.1089 11.0341C13.7469 10.5672 13.2401 10.2336 12.668 10.0859" stroke="#00667E" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M5.9987 7.33333C7.47146 7.33333 8.66536 6.13943 8.66536 4.66667C8.66536 3.19391 7.47146 2 5.9987 2C4.52594 2 3.33203 3.19391 3.33203 4.66667C3.33203 6.13943 4.52594 7.33333 5.9987 7.33333Z" stroke="#00667E" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>{campaign.target}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {campaign.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-green-100 text-[#008236] px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <button className="bg-primary flex gap-2 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200 cursor-pointer">
                  <KnowMore/> En savoir plus
                </button>
              </div>
            </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
