"use client";

import { useState } from "react";

export default function SurveyFormSection() {
  const [formData, setFormData] = useState({
    operator: "",
    quality: "",
    usage: "",
    email: "",
    suggestions: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Survey submitted:", formData);
  };

  return (
    <section id="enquete-en-cours" className="py-16 bg-[#D3E9EE] px-4">
      <div className="container mx-auto">
        <h2 className="md:text-4xl text-3xl text-center font-bold text-primary mb-8">
          Enquête en Cours
        </h2>

        <div className="bg-white rounded-lg p-8 shadow-md">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-2xl font-bold text-primary">
              Enquête de Satisfaction T1 2025
            </h3>
          </div>
          <p className="text-tertiary mb-4">
            Aidez-nous à améliorer la qualité des services de télécommunications au Togo
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Question 1 */}
            <div>
              <label className="block font-semibold text-primary mb-3 text-lg">
                1. Quel est votre opérateur principal ?
              </label>
              <div className="space-y-2">
                {["Togocom", "Moov Africa", "MTN"].map((operator) => (
                  <label
                    key={operator}
                    className="flex items-center gap-3 cursor-pointer hover:bg-white p-2 rounded transition-colors"
                  >
                    <input
                      type="radio"
                      name="operator"
                      value={operator}
                      checked={formData.operator === operator}
                      onChange={(e) =>
                        setFormData({ ...formData, operator: e.target.value })
                      }
                      className="w-4 h-4 appearance-none rounded-full border-2 border-gray-300 checked:bg-primary focus:ring-primary cursor-pointer"
                    />
                    <span className="text-text text-lg">{operator}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Question 2 */}
            <div>
              <label className="block font-semibold text-primary mb-1 text-lg">
                2. Comment évaluez-vous la qualité globale des services ?
              </label>
              <div className="space-y-2">
                {["Excellente", "Bonne", "Moyenne", "Médiocre"].map((quality) => (
                  <label
                    key={quality}
                    className="flex items-center gap-3 cursor-pointer hover:bg-white px-2 rounded transition-colors"
                  >
                    <input
                      type="radio"
                      name="quality"
                      value={quality}
                      checked={formData.quality === quality}
                      onChange={(e) =>
                        setFormData({ ...formData, quality: e.target.value })
                      }
                      className="w-4 h-4 appearance-none rounded-full border-2 border-gray-300 checked:bg-primary focus:ring-primary cursor-pointer"
                    />
                    <span className="text-text text-lg">{quality}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Question 3 */}
            <div>
              <label className="block font-semibold text-primary mb-3 text-lg">
                3. Quelle est votre principale utilisation ?
              </label>
              <div className="space-y-2">
                {["Appels vocaux", "Internet mobile", "SMS", "Tous les services"].map(
                  (usage) => (
                    <label
                      key={usage}
                      className="flex items-center gap-3 cursor-pointer hover:bg-white px-2 rounded transition-colors"
                    >
                      <input
                        type="radio"
                        name="usage"
                        value={usage}
                        checked={formData.usage === usage}
                        onChange={(e) =>
                          setFormData({ ...formData, usage: e.target.value })
                        }
                        className="w-4 h-4 appearance-none rounded-full border-2 border-gray-300 checked:bg-primary focus:ring-primary cursor-pointer"
                      />
                      <span className="text-text text-lg">{usage}</span>
                    </label>
                  )
                )}
              </div>
            </div>

            {/* Question 4 */}
            <div>
              <label className="block font-semibold text-primary mb-3 text-lg">
                4. Votre email (optionnel)
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="votre.email@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              />
            </div>

            {/* Question 5 */}
            <div>
              <label className="block font-semibold text-primary mb-3 text-lg">
                5. Suggestions ou commentaires
              </label>
              <textarea
                value={formData.suggestions}
                onChange={(e) =>
                  setFormData({ ...formData, suggestions: e.target.value })
                }
                placeholder="Partagez vos suggestions pour améliorer les services..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold cursor-pointer transition-colors duration-200"
            >
              Soumettre mes réponses
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
