import { SecondBanner } from "@/components/banners/SecondBanner";
import { 
    RegulatedMarketsIntro, 
    OperatorSection, 
    PostalOperatorSection 
} from "@/components/pages/regulation/regulated-markets";
import FooterWaveColor from "@/components/ui/FooterWaveColor";

export default function RegulatedMarketsPage() {
    return (
        <main>
            <SecondBanner
                title="Marchés régulés"
                description="Autorité de Régulation des Communications Électroniques et des Postes"
                imageSrc="/images/axe1.jpg"
            />

            <RegulatedMarketsIntro />

            <OperatorSection />

            <PostalOperatorSection />
            <FooterWaveColor color="#D3E9EE" />
        </main>
    );
}
