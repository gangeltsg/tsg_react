import { LanguageProvider } from './context/LanguageContext'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import LanguagesSection from './components/LanguagesSection'
import RatingsSection from './components/RatingsSection'
import FeaturesSection from './components/FeaturesSection'
import Testimonials from './components/Testimonials'
import CTABanner from './components/CTABanner'
import TopServices from './components/TopServices'
import TranslationProcess from './components/TranslationProcess'
import FAQ from './components/FAQ'
import AboutSection from './components/AboutSection'
import WhyChooseUs from './components/WhyChooseUs'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Header />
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
        <Footer />
      </div>
    </LanguageProvider>
  )
}

export default App
