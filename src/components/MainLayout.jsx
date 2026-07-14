import Header from './Header'
import Footer from './Footer'

// The site's "main" chrome — header + footer — around page content.
// Used by the primary site routes and by landing pages so they match.
export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen">
      <Header />
      {children}
      <Footer />
    </div>
  )
}
