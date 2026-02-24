"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
    question: string;
    answer: string;
}

const faqs: FAQItem[] = [
    {
        question: "Comment suivre ma réclamation ?",
        answer: "Vous pouvez suivre l'état de votre réclamation en vous connectant à votre espace personnel ou en utilisant le numéro de suivi qui vous a été communiqué lors du dépôt."
    },
    {
        question: "Quels sont les délais pour obtenir une réponse ?",
        answer: "Les délais varient selon la nature de la demande. En général, un accusé de réception est envoyé sous 48h et une réponse détaillée sous 30 jours."
    },
    {
        question: "Qui peut formuler un recours à l'ARCEP ?",
        answer: "Tout consommateur, opérateur ou prestataire de services postaux et de télécommunications peut saisir l'ARCEP en cas de litige ou de non-respect de la réglementation."
    },
    {
        question: "Où trouver les textes réglementaires ?",
        answer: "L'ensemble des textes réglementaires est disponible dans la section 'Documentation' de notre site web, classés par catégorie et par date."
    },
    {
        question: "Comment contacter le service consommateurs ?",
        answer: "Le service consommateurs est joignable par téléphone au 8000, par email à consommateurs@arcep.tg ou via le formulaire de contact en ligne."
    },
    {
        question: "La procédure est-elle payante ?",
        answer: "La saisine de l'ARCEP est gratuite pour les consommateurs. Certaines procédures d'agrément pour les opérateurs peuvent être soumises à des frais de dossier."
    }
];

export default function FAQSection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-4xl">
                <h2 className="text-4xl font-bold text-center text-[#004E5F] mb-12">
                    Questions fréquentes
                </h2>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md bg-white"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                            >
                                <span className={`font-semibold text-lg transition-colors ${activeIndex === index ? 'text-[#004E5F]' : 'text-[#00667E]'}`}>
                                    {faq.question}
                                </span>
                                <ChevronDown
                                    className={`w-5 h-5 text-[#00667E] transition-transform duration-300 ${activeIndex === index ? 'transform rotate-180' : ''}`}
                                />
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
