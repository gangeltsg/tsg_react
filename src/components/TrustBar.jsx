import { useLanguage } from '../context/LanguageContext'
import TranslatorMap from './TranslatorMap'

const StarIcon = () => (
  <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

// `config` is supplied by the landing builder; on HomePage it is undefined,
// so the title/description/map extras stay hidden and behavior is unchanged.
export default function TrustBar({ config = {} }) {
  const { t } = useLanguage()
  const { title = '', description = '', showMap = false } = config

  return (
    <div className="bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        {(title || description) && (
          <div className="text-center mb-5">
            {title && <h2 className="text-xl font-bold text-navy-900">{title}</h2>}
            {description && <p className="mt-1 text-sm text-gray-500 max-w-2xl mx-auto">{description}</p>}
          </div>
        )}

        <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-12">
          {/* ATA Member */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center">
              <span className="text-white font-black text-xs">ATA</span>
            </div>
            <div>
              <p className="text-xs font-bold text-navy-900">{t('trustBar.ata')}</p>
              <p className="text-xs text-gray-500">American Translators Assoc.</p>
            </div>
          </div>

          <div className="hidden sm:block w-px h-10 bg-gray-200" />

          {/* Rating */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-800">{t('trustBar.rating')}</p>
              <p className="text-xs text-gray-500">{t('trustBar.ratingLabel')}</p>
            </div>
          </div>

          <div className="hidden sm:block w-px h-10 bg-gray-200" />

          {/* Acceptance rate */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-800">{t('trustBar.acceptance')}</p>
              <p className="text-xs text-gray-500">{t('trustBar.acceptanceLabel')}</p>
            </div>
          </div>

          <div className="hidden sm:block w-px h-10 bg-gray-200" />

          {/* Delivery */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-800">{t('trustBar.delivery')}</p>
              <p className="text-xs text-gray-500">{t('trustBar.deliveryLabel')}</p>
            </div>
          </div>
        </div>

        {showMap && (
          <div className="mt-6 rounded-xl overflow-hidden border border-gray-200">
            <TranslatorMap />
          </div>
        )}
      </div>
    </div>
  )
}
