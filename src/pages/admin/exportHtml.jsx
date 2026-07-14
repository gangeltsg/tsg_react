import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { LanguageContext } from '../../context/LanguageContext'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { COMPONENT_MAP } from './componentRegistry'
import { makeT } from './previewTranslate'
import { getBlockConfig } from './configSchema'

// Brand palette from src/index.css (@theme) — re-declared so the exported
// page can generate the same `brand-*` / `navy-*` utilities via Tailwind CDN.
const TAILWIND_CONFIG = {
  theme: {
    extend: {
      colors: {
        brand: { 50: '#E2E2E2', 100: '#BBBAC6', 400: '#B7CECE', 500: '#166088', 600: '#0F4E70' },
        navy: { 800: '#2E1A1F', 900: '#1C0F13' },
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
}

// Rewrite root-relative asset URLs (/assets/…, /src/…) to absolute so images
// load when the exported file is opened while the site origin is reachable.
function absolutizeAssets(html, origin) {
  return html
    .replace(/(src|href)="\/(?!\/)/g, `$1="${origin}/`)
    .replace(/srcset="([^"]*)"/g, (_m, set) =>
      `srcset="${set.replace(/(^|,\s*)\/(?!\/)/g, `$1${origin}/`)}"`,
    )
}

// Render one element (a block or the header/footer) in isolation so a single
// failure (e.g. the live Leaflet map) can't break the whole export.
function renderIsolated(element, value, label) {
  try {
    return renderToStaticMarkup(
      <MemoryRouter>
        <LanguageContext.Provider value={value}>{element}</LanguageContext.Provider>
      </MemoryRouter>,
    )
  } catch {
    return `<!-- "${label}" skipped: not renderable to static HTML -->`
  }
}

function renderBlock(blockKey, value, config) {
  const entry = COMPONENT_MAP[blockKey]
  if (!entry) return ''
  const Block = entry.Component
  return renderIsolated(<Block config={getBlockConfig(blockKey, config)} />, value, blockKey)
}

export function buildHtml({ title, language, selectedKeys, content, config }) {
  const value = {
    lang: language,
    setLang: () => {},
    toggleLang: () => {},
    t: makeT(language, content),
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : ''
  // Wrap the blocks in the site's main layout (header + footer) so the export
  // matches the builder preview and the public page.
  const parts = [
    renderIsolated(<Header />, value, 'header'),
    ...selectedKeys.map((key) => renderBlock(key, value, config)),
    renderIsolated(<Footer />, value, 'footer'),
  ]
  const body = parts.map((html) => absolutizeAssets(html, origin)).join('\n')

  const safeTitle = (title || 'Landing page').replace(/</g, '&lt;').replace(/>/g, '&gt;')

  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>tailwind.config = ${JSON.stringify(TAILWIND_CONFIG)}</script>
  <style>body{font-family:'Inter',system-ui,sans-serif;color:#1C0F13}</style>
</head>
<body>
${body}
</body>
</html>`
}

export function downloadHtml(filename, html) {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
}
