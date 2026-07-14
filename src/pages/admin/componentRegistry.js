// ─────────────────────────────────────────────────────────────
// Catalog of the building blocks a landing page can be made of.
// These are the same components that compose HomePage.jsx — the
// landing builder lets an admin pick, order and preview them.
// To expose a new block, import it and add an entry here.
// ─────────────────────────────────────────────────────────────
import Hero from '../../components/Hero'
import TrustBar from '../../components/TrustBar'
import LanguagesSection from '../../components/LanguagesSection'
import RatingsSection from '../../components/RatingsSection'
import FeaturesSection from '../../components/FeaturesSection'
import Testimonials from '../../components/Testimonials'
import CTABanner from '../../components/CTABanner'
import TopServices from '../../components/TopServices'
import TranslationProcess from '../../components/TranslationProcess'
import FAQ from '../../components/FAQ'
import AboutSection from '../../components/AboutSection'
import WhyChooseUs from '../../components/WhyChooseUs'

export const COMPONENT_REGISTRY = [
  { key: 'hero', label: 'Hero', category: 'Header', description: 'Main headline, subtitle and lead form.', Component: Hero },
  { key: 'trustBar', label: 'Trust Bar', category: 'Social proof', description: 'Logos and trust badges strip.', Component: TrustBar },
  { key: 'languages', label: 'Languages', category: 'Content', description: 'Supported languages showcase.', Component: LanguagesSection },
  { key: 'ratings', label: 'Ratings', category: 'Social proof', description: 'Star ratings and review scores.', Component: RatingsSection },
  { key: 'features', label: 'Features', category: 'Content', description: 'Key value propositions grid.', Component: FeaturesSection },
  { key: 'testimonials', label: 'Testimonials', category: 'Social proof', description: 'Customer quotes carousel.', Component: Testimonials },
  { key: 'ctaBanner', label: 'CTA Banner', category: 'Conversion', description: 'Call-to-action banner.', Component: CTABanner },
  { key: 'topServices', label: 'Top Services', category: 'Content', description: 'Most popular services cards.', Component: TopServices },
  { key: 'translationProcess', label: 'Translation Process', category: 'Content', description: 'Step-by-step how-it-works.', Component: TranslationProcess },
  { key: 'faq', label: 'FAQ', category: 'Content', description: 'Frequently asked questions.', Component: FAQ },
  { key: 'about', label: 'About', category: 'Content', description: 'About-us section.', Component: AboutSection },
  { key: 'whyChooseUs', label: 'Why Choose Us', category: 'Conversion', description: 'Reasons to pick the service.', Component: WhyChooseUs },
]

// Fast lookup: key -> registry entry.
export const COMPONENT_MAP = Object.fromEntries(
  COMPONENT_REGISTRY.map((entry) => [entry.key, entry]),
)

// Default page = the full HomePage composition, in order.
export const DEFAULT_COMPONENT_KEYS = COMPONENT_REGISTRY.map((entry) => entry.key)
