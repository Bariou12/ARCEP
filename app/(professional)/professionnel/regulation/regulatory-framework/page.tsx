import { FullWidthBanner } from "@/components/banners/FullWidthBanner";
import { SecondBanner } from "@/components/banners/SecondBanner";
import RegulatoryFrameworkPage from "@/components/pages/regulation/RegulatoryFrameworkPage";

export const metadata = {
  title: "Cadre réglementaire | ARCEP",
  description: "Toutes les dispositions légales et réglementaires encadrant le secteur des communications électroniques, des postes et des services de confiance.",
};

export default function Page() {
  return (
    <main>
      <SecondBanner
              title="Cadre réglementaire"
              description="Toutes les dispositions légales et réglementaires encadrant le secteur des communications électroniques, des postes et des services de confiance."
              imageSrc="/images/axe3.jpg"
              breadcrumb={[
                { label: 'Accueil', href: '/' },
                { label: 'Régulation' },
                { label: 'Cadre réglementaire' }
              ]}
            />
      <RegulatoryFrameworkPage />
    </main>
  )
}
