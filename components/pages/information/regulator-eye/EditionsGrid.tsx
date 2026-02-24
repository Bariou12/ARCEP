"use client";

import { Download } from "lucide-react";

export default function EditionsGrid() {
    const editions = [
        { title: "Edition 5", date: "Janvier 2025" },
        { title: "Edition 4", date: "Juillet 2024" },
        { title: "Edition 3", date: "Janvier 2024" },
        { title: "Edition 2", date: "Juillet 2023" },
        { title: "Edition 1", date: "Janvier 2023" },
        // Add more as needed
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-extrabold text-[#00667E] mb-12 text-center">
                    Découvrez tous les autres éditions
                </h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {editions.map((edition, index) => (
                        <div key={index} className="bg-[#004E5F] text-white p-6 rounded-lg flex items-center justify-between group hover:bg-[#003B49] transition-colors cursor-pointer">
                            <div>
                                <h3 className="font-bold text-lg">{edition.title}</h3>
                                <p className="text-sm text-gray-300">{edition.date}</p>
                            </div>
                            <div className="bg-white/10 p-3 rounded-full group-hover:bg-white/20 transition-colors">
                                <Download className="w-6 h-6" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
