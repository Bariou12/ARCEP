"use client";

import { useState } from "react";
import NextPageLink from "@/components/shared/NextPageLink";

export default function CandidatureSpontaneeSection() {
    const [formData, setFormData] = useState({
        nom: "",
        prenoms: "",
        email: "",
        cv: null as File | null,
        lettreMotivation: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Logique de soumission du formulaire
        console.log("Form submitted:", formData);
        // Vous pouvez ajouter ici l'appel API pour envoyer les données
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, cv: e.target.files[0] });
        }
    };

    return (
        <section className="">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row gap-8 md:gap-12">
                    {/* Left Side - Title and Description */}
                    <div className="w-full md:w-1/3">
                        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-6">
                            Candidature Spontanée
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                            Déposez ici votre curriculum-vitae accompagnée d'une lettre de candidature spontanée.
                        </p>
                    </div>

                    {/* Right Side - Form */}
                    <div className="w-full md:w-2/3">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Form Header */}
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">
                                Entrez vos informations personnelles
                            </h3>

                            {/* Name and Surname */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Nom"
                                    value={formData.nom}
                                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#046F86] focus:border-transparent"
                                />
                                <input
                                    type="text"
                                    placeholder="Prénoms"
                                    value={formData.prenoms}
                                    onChange={(e) => setFormData({ ...formData, prenoms: e.target.value })}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#046F86] focus:border-transparent"
                                />
                            </div>

                            {/* Email */}
                            <input
                                type="email"
                                placeholder="E-mail"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#046F86] focus:border-transparent"
                            />

                            {/* Motivation Letter Header */}
                            <h3 className="text-lg font-semibold text-gray-800 mt-8 mb-4">
                                Rédiger votre lettre de motivation ici
                            </h3>

                            {/* CV Upload */}
                            <div className="relative">
                                <input
                                    type="file"
                                    id="cv-upload"
                                    accept=".pdf,.doc,.docx"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                                <label
                                    htmlFor="cv-upload"
                                    className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#046F86] transition-colors flex items-center justify-center text-gray-600 hover:text-[#046F86]"
                                >
                                    {formData.cv ? (
                                        <span className="text-sm">
                                            📄 {formData.cv.name}
                                        </span>
                                    ) : (
                                        <span className="text-sm">
                                            Déposer un curriculum vitae
                                        </span>
                                    )}
                                </label>
                            </div>

                            {/* Motivation Letter Textarea */}
                            <textarea
                                placeholder="Lettre de motivation"
                                value={formData.lettreMotivation}
                                onChange={(e) => setFormData({ ...formData, lettreMotivation: e.target.value })}
                                required
                                rows={8}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#046F86] focus:border-transparent resize-none"
                            />

                            {/* Submit Button */}
                            <div className="flex justify-center pt-4">
                                <button
                                    type="submit"
                                    className="bg-[#046F86] hover:bg-[#035666] text-white font-medium px-24 py-3 rounded-lg transition-colors duration-300"
                                >
                                    Envoyer
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <NextPageLink href="/the-arcep/partners" label="Partenaires Institutionnels de l'ARCEP" />
        </section>
    );
}
