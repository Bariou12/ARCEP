import HeroSectionPro from '@/components/sections/professional/HeroSectionPro'
import LatestNewsPro from '@/components/sections/professional/LatestNewsPro'
import MarketIndicatorsPro from '@/components/sections/professional/MarketIndicatorsPro'
import DecisionsSanctionsPro from '@/components/sections/professional/DecisionsSanctionsPro'
import ProfessionalResources from '@/components/sections/professional/ProfessionalResources'
import ElectronicCertification from '@/components/sections/professional/ElectronicCertification'
import InstitutionalPartners from '@/components/sections/professional/InstitutionalPartners'
import FooterWaveColor from '@/components/ui/FooterWaveColor'

export default function ProfessionalPage() {
    return (
        <main>
            <HeroSectionPro />
            <LatestNewsPro />
            <MarketIndicatorsPro />
            <DecisionsSanctionsPro />
            <ProfessionalResources />
            <ElectronicCertification />
            <InstitutionalPartners />
            <FooterWaveColor color="#ffffff" />
        </main>
    )
}
