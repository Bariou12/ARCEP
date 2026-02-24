import HeroSection from '@/components/sections/HeroSection'
import FeaturedArticles from '@/components/sections/FeaturedArticles'
import QuickAccess from '@/components/sections/QuickAccess'
import Statistics from '@/components/sections/Statistics'
import NetworkTest from '@/components/sections/NetworkTest'
import Resources from '@/components/sections/Resources'
import LatestNews from '@/components/sections/LatestNews'
import UsersVoice from '@/components/sections/UsersVoice'

export default async function HomePage() {
    return (
        <main>
            <HeroSection/>
            <FeaturedArticles/>
            <QuickAccess/>
            <Statistics/>
            <NetworkTest/>
            <Resources/>
            <LatestNews/>
            <UsersVoice/>
        </main>
    )
}
