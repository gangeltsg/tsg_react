import { PageNamespaceProvider } from '../context/PageNamespaceProvider'
import Hero from '../components/Hero'
import TrustBar from '../components/TrustBar'
import LanguagesSection from '../components/LanguagesSection'
import RatingsSection from '../components/RatingsSection'
import FeaturesSection from '../components/FeaturesSection'
import Testimonials from '../components/Testimonials'
import CTABanner from '../components/CTABanner'
import TopServices from '../components/TopServices'
import TranslationProcess from '../components/TranslationProcess'
import FAQ from '../components/FAQ'
import AboutSection from '../components/AboutSection'
import WhyChooseUs from '../components/WhyChooseUs'

export default function LosAngelesPage() {
  return (
    <PageNamespaceProvider namespace="losAngeles">
      <main>
        <Hero />
        <TrustBar />
        <LanguagesSection />
        <RatingsSection />
        <FeaturesSection />
        <Testimonials />
        <CTABanner />
        <TopServices />
        <TranslationProcess />
        <FAQ />
        <AboutSection />
        <WhyChooseUs />
      </main>
    </PageNamespaceProvider>
  )
}
