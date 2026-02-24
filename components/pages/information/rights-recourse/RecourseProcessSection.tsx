interface ProcessStep {
  id: number;
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    id: 1,
    title: "Contactez votre opérateur",
    description: "Déposez une réclamation auprès du service client de votre opérateur par téléphone, email ou guichet."
  },
  {
    id: 2,
    title: "Délai de réponse : 15 jours",
    description: "L'opérateur dispose de 15 jours maximum pour vous répondre et proposer une solution adaptée."
  },
  {
    id: 3,
    title: "Saisine de l'ARCEP",
    description: "Si aucune solution satisfaisante n'est trouvée, vous pouvez saisir l'ARCEP qui étudiera votre dossier impartialement."
  },
  {
    id: 4,
    title: "Recours juridique",
    description: "En dernier recours, vous pouvez saisir la justice pour faire valoir vos droits."
  }
];

export default function RecourseProcessSection() {
  return (
    <section className="py-16 bg-[#D6F1F3]">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-5xl font-bold text-center text-primary mb-12">
          Procédure de Recours
        </h2>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-[#00A5D4] rounded-full flex items-center justify-center text-white font-bold">
                    {step.id}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-0.5 h-16 bg-[#00A5D4] mx-auto mt-2"></div>
                  )}
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-tertiary leading-relaxed text-lg">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
