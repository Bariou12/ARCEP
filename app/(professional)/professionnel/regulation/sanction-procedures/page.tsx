import { SecondBanner } from "@/components/banners/SecondBanner";
import SanctionProceduresPage from "@/components/pages/information/sanction-procedures/SanctionProceduresPage";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function Page() {
  return (
    <main>
      <SecondBanner
        title="Procédure de sanction"
        description="Découvrez les mécanismes de contrôle et les sanctions appliquées aux opérateurs pour garantir la conformité réglementaire et la protection des consommateurs."
        imageSrc="/images/axe2.jpg"
      />

      <SanctionProceduresPage />
      <FooterWaveColor color="white" />
    </main>
  )
}
