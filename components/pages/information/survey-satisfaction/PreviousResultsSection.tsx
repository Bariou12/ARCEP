interface Metric {
  label: string;
  percentage: number;
}

interface StrengthPoint {
  title: string;
  description: string;
}

const metrics: Metric[] = [
  { label: "Satisfaction globale", percentage: 79 },
  { label: "Qualité des appels", percentage: 82 },
  { label: "Vitesse Internet", percentage: 71 },
  { label: "Service client", percentage: 65 }
];

const strengths: StrengthPoint[] = [
  {
    title: "Couverture réseau",
    description: "Expansion notable de la 4G dans les zones rurales"
  },
  {
    title: "Stabilité des coupures",
    description: "Moins de coupures signalées du 1er trimestre précédent"
  },
  {
    title: "Tarifs compétitifs",
    description: "Nouvelles offres promotionnelles appréciées"
  }
];

const improvements: StrengthPoint[] = [
  {
    title: "Service client",
    description: "Temps d'attente trop longs signalés par de nombreux utilisateurs"
  },
  {
    title: "Débit Internet",
    description: "Vitesses encore insuffisantes aux heures de pointe"
  },
  {
    title: "Transparence tarifaire",
    description: "Demande de clarification des frais et options"
  }
];

export default function PreviousResultsSection() {
  return (
    <section id="resultats-enquetes-precedentes" className="py-16 bg-[#D3E9EE] px-4">
      <div className="container mx-auto">
        <h2 className="md:text-4xl text-3xl text-center font-bold text-primary mb-8">
          Résultats des Enquêtes Précédentes
        </h2>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M2.5 2.5V15.8333C2.5 16.2754 2.67559 16.6993 2.98816 17.0118C3.30072 17.3244 3.72464 17.5 4.16667 17.5H17.5" stroke="#FF9D00" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M15 14.1667V7.5" stroke="#FF9D00" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10.833 14.166V4.16602" stroke="#FF9D00" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6.66699 14.166V11.666" stroke="#FF9D00" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h3 className="text-xl font-normal text-primary">Enquête Q4 2024</h3>
          </div>
          <p className="text-tertiary font-bold mb-6">2,847 participants</p>

          {/* Metrics with Progress Bars */}
          <div className="space-y-6">
            {metrics.map((metric, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-tertiary">
                    {metric.label}
                  </span>
                  <span className="font-normal text-primary">
                    {metric.percentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full transition-all duration-500"
                    style={{ width: `${metric.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths and Improvements */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Points Forts */}
          <div className="bg-white p-8 rounded-lg">
            <h3 className="text-xl font-semibold text-primary mb-6">
              Points Forts Identifiés
            </h3>
            <div className="space-y-4">
              {strengths.map((strength, index) => (
                <div
                  key={index}
                  className="flex gap-4 items-center"
                >
                  <div className="text-2xl flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M5.83301 8.33398V18.334" stroke="#00A63E" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12.5003 4.89935L11.667 8.33268H16.5253C16.7841 8.33268 17.0393 8.39292 17.2707 8.50864C17.5021 8.62435 17.7034 8.79236 17.8587 8.99935C18.0139 9.20634 18.1188 9.44664 18.1651 9.70121C18.2114 9.95577 18.1978 10.2176 18.1253 10.466L16.1837 17.1327C16.0827 17.4789 15.8722 17.783 15.5837 17.9993C15.2952 18.2157 14.9443 18.3327 14.5837 18.3327H3.33366C2.89163 18.3327 2.46771 18.1571 2.15515 17.8445C1.84259 17.532 1.66699 17.108 1.66699 16.666V9.99935C1.66699 9.55732 1.84259 9.1334 2.15515 8.82084C2.46771 8.50828 2.89163 8.33268 3.33366 8.33268H5.63366C5.94373 8.33252 6.24761 8.24586 6.51112 8.08245C6.77464 7.91904 6.98734 7.68536 7.12533 7.40768L10.0003 1.66602C10.3933 1.67088 10.7801 1.76449 11.1318 1.93985C11.4836 2.1152 11.7911 2.36777 12.0315 2.67868C12.2719 2.9896 12.4389 3.35082 12.5201 3.73535C12.6013 4.11989 12.5945 4.51779 12.5003 4.89935Z" stroke="#00A63E" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-normal text-primary text-lg">
                      {strength.title}
                    </h4>
                    <p className="text-sm text-tertiary">
                      {strength.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Aires d'Amélioration */}
          <div className="bg-white p-8 rounded-lg">
            <h3 className="text-xl font-semibold text-primary mb-6">
              Aires d'Amélioration
            </h3>
            <div className="space-y-4">
              {improvements.map((improvement, index) => (
                <div
                  key={index}
                  className="flex gap-4 items-center"
                >
                  <div className="text-2xl flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M14.167 11.666V1.66602" stroke="#FF7300" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M7.50026 15.0993L8.33359 11.666H3.47526C3.21652 11.666 2.96133 11.6058 2.7299 11.4901C2.49848 11.3743 2.29717 11.2063 2.14193 10.9993C1.98668 10.7924 1.88176 10.5521 1.83548 10.2975C1.78919 10.0429 1.80281 9.78107 1.87526 9.53268L3.81693 2.86602C3.9179 2.51982 4.12843 2.21572 4.41693 1.99935C4.70542 1.78298 5.05631 1.66602 5.41693 1.66602H16.6669C17.109 1.66602 17.5329 1.84161 17.8454 2.15417C18.158 2.46673 18.3336 2.89065 18.3336 3.33268V9.99935C18.3336 10.4414 18.158 10.8653 17.8454 11.1779C17.5329 11.4904 17.109 11.666 16.6669 11.666H14.3669C14.0569 11.6662 13.753 11.7528 13.4895 11.9162C13.2259 12.0797 13.0132 12.3133 12.8753 12.591L10.0003 18.3327C9.60728 18.3278 9.22048 18.2342 8.86876 18.0589C8.51704 17.8835 8.20949 17.6309 7.96909 17.32C7.72869 17.0091 7.56166 16.6479 7.48048 16.2633C7.3993 15.8788 7.40606 15.4809 7.50026 15.0993Z" stroke="#FF7300" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-normal text-primary text-lg">
                      {improvement.title}
                    </h4>
                    <p className="text-sm text-tertiary">
                      {improvement.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
