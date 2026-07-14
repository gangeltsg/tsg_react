import { LanguageContext } from '../../../context/LanguageContext'
import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import { COMPONENT_MAP } from '../componentRegistry'
import { makeT } from '../previewTranslate'
import { getBlockConfig } from '../configSchema'
import BlockBoundary from './BlockBoundary'

// Renders the selected blocks in order, exactly as the real site would.
// Provides LanguageContext directly with an override-aware `t()` so edited
// content shows live. `key={language}` remounts on language change.
// `withLayout` wraps the blocks in the site header/footer so the preview and
// the public page match the main layout.
export default function LivePreview({ selectedKeys, language, content, config, withLayout = false }) {
  if (selectedKeys.length === 0) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center text-center text-sm text-gray-400 px-8">
        Add blocks to see the live preview of your landing page.
      </div>
    )
  }

  const value = {
    lang: language,
    setLang: () => {},
    toggleLang: () => {},
    t: makeT(language, content),
  }

  const blocks = selectedKeys.map((key) => {
    const entry = COMPONENT_MAP[key]
    if (!entry) return null
    const Block = entry.Component
    return (
      <BlockBoundary key={key} label={entry.label} resetKey={key}>
        <Block config={getBlockConfig(key, config)} />
      </BlockBoundary>
    )
  })

  return (
    <LanguageContext.Provider key={language} value={value}>
      {withLayout ? (
        <div className="min-h-screen">
          <Header />
          <main>{blocks}</main>
          <Footer />
        </div>
      ) : (
        <div>{blocks}</div>
      )}
    </LanguageContext.Provider>
  )
}
