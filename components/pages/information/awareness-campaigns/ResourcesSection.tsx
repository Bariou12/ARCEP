import Spots from "@/public/icons/ressources/spots";
import Affiche from "@/public/icons/ressources/affiche";
import Guide from "@/public/icons/ressources/guide";

interface Resource {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
}

const resources: Resource[] = [
  {
    id: "1",
    icon: <Spots />,
    title: "Spots Vidéo",
    description: "Clips de sensibilisation diffusés sur les médias traditionnels.",
    buttonText: "Voir les vidéos"
  },
  {
    id: "2",
    icon: <Affiche />,
    title: "Affiches & Flyers",
    description: "Supports visuels téléchargeables pour une diffusion locale.",
    buttonText: "Télécharger les affiches"
  },
  {
    id: "3",
    icon: <Guide />,
    title: "Guides Pratiques",
    description: "Manuels et fiches conseils pour naviguer en toute sécurité.",
    buttonText: "Consulter les guides"
  }
];

export default function ResourcesSection() {
  return (
    <section className="py-24 bg-[#D6F1F3] px-6">
      <div className="container mx-auto">
        <h2 className="md:text-5xl text-3xl text-center md:text-start text-primary font-bold mb-8">
          Ressources Disponibles
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-4"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center text-3xl mb-4">
                {resource.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                {resource.title}
              </h3>
              <p className="text-tertiary mb-6 leading-relaxed">
                {resource.description}
              </p>
              <button className="bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary transition-colors duration-200 w-64 cursor-pointer">
                {resource.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
