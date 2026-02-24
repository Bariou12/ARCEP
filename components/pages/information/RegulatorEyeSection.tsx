"use client";

import {useState} from 'react';
import Image from 'next/image';

export default function RegulatorEyeSection() {
    const [activeYear, setActiveYear] = useState('Tous');
    const [visibleCount, setVisibleCount] = useState(6);

    const years = ['Tous', '2025', '2024', '2023', '2022', '2021'];

    const editions = [
        {
            id: 1,
            number: 8,
            period: "Janvier - Juin 2025",
            year: 2025,
            coverImage: "/images/regulator-eye-cover.png"
        },
        {
            id: 2,
            number: 7,
            period: "Juillet - Decembre 2024",
            year: 2024,
            coverImage: "/images/regulator-eye-cover.png"
        },
        {
            id: 3,
            number: 6,
            period: "Janvier - Juin 2024",
            year: 2024,
            coverImage: "/images/regulator-eye-cover.png"
        },
        {
            id: 4,
            number: 5,
            period: "Juillet - Decembre 2023",
            year: 2023,
            coverImage: "/images/regulator-eye-cover.png"
        },
        {
            id: 5,
            number: 4,
            period: "Janvier - Juin 2023",
            year: 2023,
            coverImage: "/images/regulator-eye-cover.png"
        },
        {
            id: 6,
            number: 3,
            period: "Juillet - Decembre 2022",
            year: 2022,
            coverImage: "/images/regulator-eye-cover.png"
        },
        {
            id: 7,
            number: 2,
            period: "Janvier - Juin 2022",
            year: 2022,
            coverImage: "/images/regulator-eye-cover.png"
        },
        {
            id: 8,
            number: 1,
            period: "Juillet - Decembre 2021",
            year: 2021,
            coverImage: "/images/regulator-eye-cover.png"
        }
    ];

    const filteredEditions = activeYear === 'Tous'
        ? editions
        : editions.filter(edition => edition.year.toString() === activeYear);

    const displayedEditions = filteredEditions.slice(0, visibleCount);
    const hasMore = visibleCount < filteredEditions.length;

    const handleLoadMore = () => {
        setVisibleCount(filteredEditions.length);
    };

    return (
        <section className="bg-white py-12 md:py-20">
            <div className="container mx-auto px-4">
                {/* Year Filter Tabs */}
                <div className="flex flex-wrap gap-6 mb-8">
                    {years.map((year) => (
                        <button
                            key={year}
                            onClick={() => {
                                setActiveYear(year);
                                setVisibleCount(6);
                            }}
                            className={`px-8 py-2.5 rounded-md font-medium text-[20px] transition-all ${
                                activeYear === year
                                    ? 'bg-[#00667E] text-white'
                                    : 'bg-white text-[#00667E] border-2 border-[#00667E] hover:bg-[#00667E]/10'
                            }`}
                        >
                            {year}
                        </button>
                    ))}
                </div>

                {/* Results Text */}
                <p className="text-gray-700 mb-6 font-medium">
                    Resultats : <span className="text-[#046F86]">{filteredEditions.length}</span>
                </p>

                {/* Editions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                    {displayedEditions.map((edition) => (
                        <div
                            key={edition.id}
                            className="group cursor-pointer"
                        >
                            <div
                                className="h-[400px] bg-[#D8F4F7] rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col">
                                <div className="flex-1 relative bg-gradient-to-br from-[#D8F4F7] to-[#B8E4E7]">
                                    <Image
                                        src={edition.coverImage}
                                        alt={`Edition #${edition.number}`}
                                        fill
                                        className="object-cover"
                                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                    />
                                </div>
                                <div className="p-4 bg-white">
                                    <p className="text-sm text-gray-600 mb-1">Edition
                                        #{edition.number.toString().padStart(2, '0')}</p>
                                    <p className="text-base font-medium text-gray-900 italic">{edition.period}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Load More Button */}
                {hasMore && (
                    <div className="text-center">
                        <button
                            onClick={handleLoadMore}
                            className="px-8 py-3 border-2 border-[#046F86] text-[#046F86] rounded-md font-medium hover:bg-[#046F86] hover:text-white transition-colors"
                        >
                            Charger plus
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
