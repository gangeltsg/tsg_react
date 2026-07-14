// Editable text fields exposed per block, mapped to the translation key
// each component reads. List-type content (features.items, faq.items, …)
// is intentionally omitted — it renders from defaults.
// `type` drives the input: 'text' (single line) or 'area' (multiline).

export const CONTENT_SCHEMA = {
  hero: [
    { key: 'hero.title', label: 'Title', type: 'area' },
    { key: 'hero.subtitle', label: 'Subtitle', type: 'area' },
    { key: 'hero.badge1', label: 'Badge 1', type: 'text' },
    { key: 'hero.badge2', label: 'Badge 2', type: 'text' },
    { key: 'hero.badge3', label: 'Badge 3', type: 'text' },
    { key: 'hero.btn1', label: 'Primary button', type: 'text' },
    { key: 'hero.btn2', label: 'Secondary button', type: 'text' },
  ],
  trustBar: [
    { key: 'trustBar.acceptance', label: 'Acceptance value', type: 'text' },
    { key: 'trustBar.acceptanceLabel', label: 'Acceptance label', type: 'text' },
    { key: 'trustBar.delivery', label: 'Delivery value', type: 'text' },
    { key: 'trustBar.deliveryLabel', label: 'Delivery label', type: 'text' },
    { key: 'trustBar.rating', label: 'Rating value', type: 'text' },
    { key: 'trustBar.ratingLabel', label: 'Rating label', type: 'text' },
    { key: 'trustBar.ata', label: 'ATA text', type: 'text' },
  ],
  languages: [
    { key: 'languages.title', label: 'Title', type: 'text' },
    { key: 'languages.number', label: 'Number', type: 'text' },
    { key: 'languages.subtitle', label: 'Subtitle', type: 'area' },
  ],
  ratings: [
    { key: 'ratings.title', label: 'Title', type: 'text' },
    { key: 'ratings.subtitle', label: 'Subtitle', type: 'area' },
    { key: 'ratings.reviews', label: 'Reviews text', type: 'text' },
  ],
  features: [
    { key: 'features.title', label: 'Title', type: 'text' },
    { key: 'features.titleBold', label: 'Title (bold part)', type: 'text' },
    { key: 'features.btn1', label: 'Primary button', type: 'text' },
    { key: 'features.btn2', label: 'Secondary button', type: 'text' },
  ],
  testimonials: [
    { key: 'testimonials.title', label: 'Title', type: 'text' },
    { key: 'testimonials.subtitle', label: 'Subtitle', type: 'area' },
    { key: 'testimonials.quote', label: 'Quote', type: 'area' },
    { key: 'testimonials.author', label: 'Author', type: 'text' },
    { key: 'testimonials.viewMore', label: 'View more label', type: 'text' },
  ],
  ctaBanner: [
    { key: 'ctaBanner.title', label: 'Title', type: 'text' },
    { key: 'ctaBanner.subtitle', label: 'Subtitle', type: 'area' },
    { key: 'ctaBanner.btn1', label: 'Primary button', type: 'text' },
    { key: 'ctaBanner.btn2', label: 'Secondary button', type: 'text' },
  ],
  topServices: [
    { key: 'services.title', label: 'Title', type: 'text' },
  ],
  translationProcess: [
    { key: 'process.title', label: 'Title', type: 'text' },
  ],
  faq: [
    { key: 'faq.title', label: 'Title', type: 'text' },
    { key: 'faq.formTitle', label: 'Form title', type: 'text' },
    { key: 'faq.formLabel', label: 'Form label', type: 'text' },
    { key: 'faq.formBtn', label: 'Form button', type: 'text' },
  ],
  about: [
    { key: 'about.title', label: 'Title', type: 'text' },
    { key: 'about.description1', label: 'Description 1', type: 'area' },
    { key: 'about.description2', label: 'Description 2', type: 'area' },
    { key: 'about.btn1', label: 'Primary button', type: 'text' },
    { key: 'about.btn2', label: 'Secondary button', type: 'text' },
    { key: 'about.form.title', label: 'Form title', type: 'text' },
    { key: 'about.form.submit', label: 'Form submit', type: 'text' },
  ],
  whyChooseUs: [
    { key: 'whyChooseUs.title', label: 'Title', type: 'text' },
    { key: 'translationServices.title', label: 'Services title', type: 'text' },
    { key: 'translationServices.description', label: 'Services description', type: 'area' },
    { key: 'whyChooseUs.btn1', label: 'Button 1', type: 'text' },
    { key: 'whyChooseUs.btn2', label: 'Button 2', type: 'text' },
    { key: 'whyChooseUs.btn3', label: 'Button 3', type: 'text' },
  ],
}
