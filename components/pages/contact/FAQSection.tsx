'use client';

import { useState } from 'react';

const faqs = [
    {
        id: '1',
        question: "Comment soumettre une réclamation ?",
        answer: "Vous pouvez soumettre une réclamation via notre formulaire de contact en ligne, par email à contact@arcep.tg, ou en vous rendant directement à notre siège situé au 637 Rue de la Kora (Agoè) Lomé. Assurez-vous d'inclure tous les détails pertinents concernant votre réclamation."
    },
    {
        id: '2',
        question: "Quels documents fournir pour une demande d'information ?",
        answer: "Pour une demande d'information, vous devez fournir une pièce d'identité valide, un justificatif de domicile, et tout document pertinent lié à votre demande. Les documents peuvent être envoyés par email ou déposés à notre siège."
    },
    {
        id: '3',
        question: "Quels sont les horaires d'ouverture de l'ARCEP ?",
        answer: "L'ARCEP est ouverte du lundi au vendredi de 8h à 17h. Nous sommes fermés les weekends et jours fériés. Pour les urgences, vous pouvez nous contacter par email à contact@arcep.tg."
    },
    {
        id: '4',
        question: "Où trouver les décisions publiées par l'ARCEP ?",
        answer: "Toutes les décisions officielles de l'ARCEP sont publiées sur notre site web dans la section 'Actualités' et 'Publications & Rapports'. Vous pouvez également les consulter directement à notre siège ou les demander par email."
    },
    {
        id: '5',
        question: "Comment contacter le service communication pour les médias ?",
        answer: "Les médias peuvent contacter notre service de communication par email à contact@arcep.tg en mentionnant 'Service Communication' dans l'objet. Vous pouvez également appeler au (+229) 22 21 57 00 du lundi au vendredi de 8h à 17h."
    },
    {
        id: '6',
        question: "Quel est le délai de réponse de l'ARCEP ?",
        answer: "L'ARCEP s'engage à répondre à toutes les demandes dans un délai maximum de 15 jours ouvrables. Pour les réclamations urgentes, nous nous efforçons de répondre dans les 48 heures. Les demandes complexes peuvent nécessiter un délai supplémentaire."
    }
];

export function FAQSection() {
    const [openItems, setOpenItems] = useState<string[]>([]);

    const toggleItem = (id: string) => {
        setOpenItems(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );
    };

    return (
        <section className="mb-16">
            <div className="container mx-auto px-4 py-16 max-w-6xl">
                <div className="mb-12 text-center">
                    <h2 className="md:text-5xl text-4xl font-bold text-primary mb-2">
                        Questions fréquentes
                    </h2>
                    <p className="text-lg">
                        Retrouvez les réponses aux questions les plus courantes
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq) => (
                        <div
                            key={faq.id}
                            className="bg-gray-100 rounded-lg border border-gray-200"
                        >
                            <button
                                type="button"
                                onClick={() => toggleItem(faq.id)}
                                className="w-full flex items-center justify-between p-6 text-left transition-colors rounded-lg cursor-pointer"
                            >
                                <span className="text-lg font-semibold text-primary pr-4">
                                    {faq.question}
                                </span>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className={`text-primary transition-transform duration-200 flex-shrink-0 ${openItems.includes(faq.id) ? 'rotate-180' : ''
                                        }`}
                                >
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </button>
                            {openItems.includes(faq.id) && (
                                <div className="px-6 pb-6">
                                    <p className="text-tertiary leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

