import ResourcesDetailHeader from "@/components/pages/information/resources/ResourcesDetailHeader";
import ResourcesTabs from "@/components/pages/information/resources/ResourcesTabs";
import ResourceCardSection from "@/components/pages/information/resources/ResourceCardSection";
import CallToActionSection from "@/components/pages/information/resources/CallToActionSection";
import HowItWorksSection from "@/components/pages/information/resources/HowItWorksSection";
import OtherResourcesSection from "@/components/pages/information/resources/OtherResourcesSection";
import { ResourceDetailData } from "@/types/resources";
import { SecondBanner } from "@/components/banners/SecondBanner";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

const resourcesData: Record<string, ResourceDetailData> = {
  "simulateur-tarifaire": {
    id: 1,
    slug: "simulateur-tarifaire",
    title: "Simulateur tarifaire",
    description:
      "Estimez vos coûts, mesurez la performance de votre connexion. Comparez les offres mobiles et internet. Les données sont mises à jour régulièrement.",
    tabId: "simulateur",
    imageBg: 'bg-[#FFCECE]',
    image: "/images/bceao.png",
  },
  "myperf": {
    id: 2,
    slug: "myperf",
    title: "MyPerf",
    description:
      "Mesurez et suivez la performance de votre connexion internet et mobile en temps réel. Obtenez des statistiques détaillées sur votre réseau.",
    tabId: "myperf",
    imageBg: 'bg-[#DFE6FC]',
    image: '/images/qr.png',
  },
  "services-en-ligne": {
    id: 3,
    slug: "services-en-ligne",
    title: "Services en ligne",
    description:
      "Accédez à tous nos services numériques en ligne. Gérez vos demandes, consultez vos dossiers et effectuez vos démarches en toute simplicité.",
    tabId: "services",
    imageBg: 'bg-[#C8E8FA]',
    image: '/images/qr.png'
  },
  "couverture-reseau-mobile": {
    id: 4,
    slug: "couverture-reseau-mobile",
    title: "Couverture réseau mobile",
    description:
      "Consultez la couverture réseau mobile des différents opérateurs. Trouvez la meilleure couverture pour votre zone géographique.",
    tabId: "couverture",
    imageBg: 'bg-[#CEF3CC]',
    image: '/images/bceao.png'
  },
};

interface ResourcesDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ResourcesDetailPage({
  params,
}: ResourcesDetailPageProps) {
  const { slug } = await params;
  const resource = resourcesData[slug];

  // If resource not found, redirect or show 404
  if (!resource) {
    return (
      <main>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Ressource non trouvée
          </h1>
          <p className="text-gray-600">
            La ressource que vous recherchez n'existe pas.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main>
      <SecondBanner
        title="Outils mis à disposition du consommateur"
        description="Indicateurs de performance des opérateurs de télécommunications"
        imageSrc="/images/axe1.jpg"
      />

      <ResourcesTabs activeTab={resource.tabId} /> 

      <ResourceCardSection
        title={resource.title}
        description={resource.description}
        image={resource.image}
        imageBg={resource.imageBg}
      />

      <HowItWorksSection />

      <CallToActionSection />

      <OtherResourcesSection currentSlug={slug} />
      <FooterWaveColor color="#E8F8F9" />
    </main>
  );
}

