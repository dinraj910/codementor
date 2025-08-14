import HeroSection from '@/components/HeroSection'
import FeaturedLanguages from '@/components/FeaturedLanguages'
import WhyChooseUs from '@/components/WhyChooseUs'
import SearchSection from '@/components/SearchSection'

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <SearchSection />
      <FeaturedLanguages />
      <WhyChooseUs />
    </div>
  )
}
