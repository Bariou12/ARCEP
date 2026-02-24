import FilesIcon from "@/public/icons/FilesIcon";

interface Right {
  id: string;
  title: string;
  description: string;
}

const rights: Right[] = [
  {
    id: "1",
    title: "Droit à l'Information",
    description: "Vous avez le droit de recevoir des informations claires, complètes et transparentes sur les services, tarifs et conditions contractuelles."
  },
  {
    id: "2",
    title: "Droit à l'Information",
    description: "Vous avez le droit de recevoir des informations claires, complètes et transparentes sur les services, tarifs et conditions contractuelles."
  },
  {
    id: "3",
    title: "Droit à l'Information",
    description: "Vous avez le droit de recevoir des informations claires, complètes et transparentes sur les services, tarifs et conditions contractuelles."
  },
  {
    id: "4",
    title: "Droit à l'Information",
    description: "Vous avez le droit de recevoir des informations claires, complètes et transparentes sur les services, tarifs et conditions contractuelles."
  }
];

export default function FundamentalRightsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-bold text-primary mb-12">
          Vos Droits Fondamentaux
        </h2>

        <div className="grid md:grid-cols-2 gap-6 ">
          {rights.map((right) => (
            <div
              key={right.id}
              className="bg-[#D6F1F3] rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 py-8 px-16"
            >
              <div className="mb-4 bg-[#00A5D4] w-12 h-12 rounded flex items-center justify-center py-2">
                <FilesIcon />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                {right.title}
              </h3>
              <p className="text-tertiary text-lg leading-relaxed">
                {right.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
