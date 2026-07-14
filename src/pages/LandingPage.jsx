import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPageBySlug } from './admin/landingPages'
import LivePreview from './admin/components/LivePreview'

// Public renderer: fetches a landing page by slug from Supabase and renders
// its blocks with the saved content + config.
export default function LandingPage() {
  const { slug } = useParams()
  // `slug` is tracked in state so a slug change shows loading until the fetch
  // for the new slug resolves — without a synchronous setState in the effect.
  const [state, setState] = useState({ status: 'loading', page: null, error: '', slug: null })

  useEffect(() => {
    let active = true
    getPageBySlug(slug)
      .then((page) => {
        if (active) setState({ status: page ? 'ready' : 'notfound', page, error: '', slug })
      })
      .catch((err) => {
        if (active) setState({ status: 'error', page: null, error: err.message, slug })
      })
    return () => {
      active = false
    }
  }, [slug])

  if (state.status === 'loading' || state.slug !== slug) {
    return <Centered>Loading…</Centered>
  }

  if (state.status === 'error') {
    return <Centered>Couldn’t load this page: {state.error}</Centered>
  }

  if (state.status === 'notfound') {
    return (
      <Centered>
        <p className="text-lg font-bold text-gray-800">Page not found</p>
        <p className="mt-1 text-sm text-gray-500">No landing page exists at “/{slug}”.</p>
        <Link to="/" className="mt-4 text-sm font-semibold text-brand-500 hover:underline">
          Go home
        </Link>
      </Centered>
    )
  }

  const { page } = state
  return (
    <LivePreview
      selectedKeys={page.components}
      language={page.language}
      content={page.content}
      config={page.config}
      withLayout
    />
  )
}

function Centered({ children }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 text-gray-600">
      {children}
    </div>
  )
}
