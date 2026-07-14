import { useState, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import LanguageSelect from '../components/LanguageSelect'
import { createQuote } from '../lib/quotes'
import { collectBrowserContext } from '../lib/browserContext'
import { useLanguage } from '../context/LanguageContext'

/* ── Country codes ── */
const COUNTRY_CODES = [
  { code: 'MX', flag: '🇲🇽', dial: '+52' },
  { code: 'US', flag: '🇺🇸', dial: '+1'  },
  { code: 'CA', flag: '🇨🇦', dial: '+1'  },
  { code: 'ES', flag: '🇪🇸', dial: '+34' },
  { code: 'AR', flag: '🇦🇷', dial: '+54' },
  { code: 'CO', flag: '🇨🇴', dial: '+57' },
  { code: 'CL', flag: '🇨🇱', dial: '+56' },
  { code: 'PE', flag: '🇵🇪', dial: '+51' },
  { code: 'VE', flag: '🇻🇪', dial: '+58' },
  { code: 'GB', flag: '🇬🇧', dial: '+44' },
  { code: 'DE', flag: '🇩🇪', dial: '+49' },
  { code: 'FR', flag: '🇫🇷', dial: '+33' },
]

/* ── File type helpers ── */
function getFileCategory(file) {
  const ext = file.name.split('.').pop().toLowerCase()
  const mime = file.type
  if (mime === 'application/pdf' || ext === 'pdf') return 'pdf'
  if (['doc', 'docx'].includes(ext) || mime.includes('word')) return 'word'
  if (['xls', 'xlsx'].includes(ext) || mime.includes('excel') || mime.includes('spreadsheet')) return 'excel'
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext) || mime.startsWith('image/')) return 'image'
  return 'generic'
}

function FileTypeIcon({ file }) {
  const cat = getFileCategory(file)
  if (cat === 'pdf') return (
    <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
      <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 7V3.5L18.5 9H13zM8.5 16.5h-1v-4H9c.8 0 1.3.5 1.3 1.3 0 .8-.5 1.3-1.3 1.3h-.5v1.4zm4.5 0h-1.5v-4H13c1.1 0 1.8.7 1.8 2s-.7 2-1.8 2zm4.2-3.3h-1.7v1h1.5v.7h-1.5v1.6H15v-4h2.2v.7zM9 14.1h-.5v-.8H9c.3 0 .5.1.5.4 0 .3-.2.4-.5.4zm3.5.1H12v-.9h.5c.5 0 .8.2.8.8 0 .6-.3.8-.8.8l-.5-.7z"/>
      </svg>
    </div>
  )
  if (cat === 'word') return (
    <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
      <svg className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 7V3.5L18.5 9H13zm-4 7l-1.5-5h1l1 3.4L9.9 11h1l-1.5 5H8zm4.5 0l-1.5-5h1l1 3.4 1-3.4h1l-1.5 5h-1z"/>
      </svg>
    </div>
  )
  if (cat === 'excel') return (
    <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
      <svg className="w-5 h-5 text-green-600" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 7V3.5L18.5 9H13zM7 13h2.5l1.5 2.3 1.5-2.3H15l-2.3 3.5L15 20h-2.5L11 17.7 9.5 20H7l2.3-3.5L7 13z"/>
      </svg>
    </div>
  )
  if (cat === 'image') return (
    <div className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
      <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    </div>
  )
  return (
    <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    </div>
  )
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/* ── Result Modal ── */
function ResultModal({ type, form, onClose, onRetry }) {
  const isSuccess = type === 'success'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 text-center">
        {/* Icon */}
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 ${
            isSuccess ? 'bg-green-50' : 'bg-red-50'
          }`}
        >
          {isSuccess ? (
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
          )}
        </div>

        {/* Title */}
        <h2 id="modal-title" className="text-xl font-black text-navy-900 mb-2">
          {isSuccess ? 'Quote Submitted!' : 'Something went wrong'}
        </h2>

        {/* Body */}
        {isSuccess ? (
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">
            Thank you{form.firstName ? `, ${form.firstName}` : ''}! We received your quote request
            {form.email ? (
              <> and will contact you at <strong className="text-navy-900">{form.email}</strong></>
            ) : null}{' '}
            shortly.
          </p>
        ) : (
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">
            We couldn't send your request. Please check your connection and try again.
          </p>
        )}

        {/* Actions */}
        {isSuccess ? (
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Back to Home
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-6 py-2.5 border-2 border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-semibold rounded-xl transition-colors"
            >
              New Quote
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Try Again
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-6 py-2.5 border-2 border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-semibold rounded-xl transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ── Submit: save to Supabase + sync to TSG ── */
// Files aren't uploaded here (that needs a Supabase Storage bucket); we keep
// their metadata in `details` so the quote request is fully traceable.
async function submitQuote({ form, files, siteLanguage }) {
  const browserInfo = collectBrowserContext()

  // The flat map that feeds `extra_values` (see TSG_KEY_VALUES in lib/quotes).
  const extraValues = {
    customer_email: form.email,
    customer_name: form.firstName,
    customer_lastname: form.lastName,
    customer_phone: form.phone,
    customer_lada: form.countryDial,
    customer_language: siteLanguage,
    pair_language: `${form.fromLang}-${form.toLang}`,
    origen: browserInfo.url,
    date: new Date().toISOString(),
    user_agent: browserInfo.user_agent,
  }

  return createQuote({
    customerName: `${form.firstName} ${form.lastName}`.trim(),
    customerEmail: form.email,
    customerPhone: `${form.countryDial}${form.phone}`.trim(),
    sourceLanguage: form.fromLang,
    targetLanguage: form.toLang,
    notes: form.comment,
    extraValues,
    browserInfo,
    details: {
      from_language: form.fromLang,
      to_language: form.toLang,
      comment: form.comment,
      files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })),
    },
  })
}

/* ── Main component ── */
const EMPTY = {
  fromLang: 'en',
  toLang: 'es',
  firstName: '',
  lastName: '',
  email: '',
  countryDial: '+52',
  phone: '',
  comment: '',
}

export default function QuotePage() {
  const { lang } = useLanguage()
  const [form, setForm] = useState(EMPTY)
  const [files, setFiles] = useState([])
  const [dragging, setDragging] = useState(false)
  const [modal, setModal] = useState(null) // null | 'success' | 'error'
  const fileInputRef = useRef(null)

  const set = (field) => (val) =>
    setForm((f) => ({ ...f, [field]: typeof val === 'string' ? val : val.target.value }))

  /* ── File handling ── */
  const addFiles = useCallback((incoming) => {
    const arr = Array.from(incoming)
    setFiles((prev) => {
      const existingNames = new Set(prev.map((f) => f.name))
      const fresh = arr.filter((f) => !existingNames.has(f.name))
      return [...prev, ...fresh]
    })
  }, [])

  const removeFile = (index) => setFiles((prev) => prev.filter((_, i) => i !== index))

  const onDragOver = (e) => { e.preventDefault(); setDragging(true) }
  const onDragLeave = () => setDragging(false)
  const onDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  /* ── Mutation ── */
  const mutation = useMutation({
    mutationFn: submitQuote,
    onSuccess: () => {
      setModal('success')
    },
    onError: () => {
      setModal('error')
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    mutation.mutate({ form, files, siteLanguage: lang })
  }

  const handleRetry = () => {
    setModal(null)
    mutation.mutate({ form, files, siteLanguage: lang })
  }

  const handleCloseModal = () => {
    setModal(null)
    if (mutation.isSuccess) {
      setForm(EMPTY)
      setFiles([])
      mutation.reset()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      {/* Modal overlay */}
      {modal && (
        <ResultModal
          type={modal}
          form={form}
          onClose={handleCloseModal}
          onRetry={handleRetry}
        />
      )}
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-black text-navy-900">Get a Free Quote</h1>
          <p className="text-sm text-gray-500 mt-1">
            Fill in your details and attach your documents. We'll get back to you right away.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 space-y-6">

            {/* ── Language pair ── */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-3">Translate From</p>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <LanguageSelect value={form.fromLang} onChange={set('fromLang')} />
                </div>

                {/* Arrow */}
                <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-brand-500 text-white">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>

                <div className="flex-1">
                  <LanguageSelect value={form.toLang} onChange={set('toLang')} />
                </div>
              </div>
            </div>

            {/* ── Name ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">First Name</label>
                <input
                  type="text"
                  placeholder="First Name"
                  value={form.firstName}
                  onChange={set('firstName')}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-200 text-sm text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">Last Name</label>
                <input
                  type="text"
                  placeholder="Last Name"
                  value={form.lastName}
                  onChange={set('lastName')}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-200 text-sm text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
                />
              </div>
            </div>

            {/* ── Email ── */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={set('email')}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-200 text-sm text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
              />
            </div>

            {/* ── Phone ── */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <div className="flex rounded-xl border-2 border-gray-200 overflow-hidden focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20 transition">
                {/* Country code select */}
                <select
                  value={form.countryDial}
                  onChange={set('countryDial')}
                  className="px-3 py-2.5 bg-gray-50 border-r border-gray-200 text-sm text-navy-900 focus:outline-none cursor-pointer"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={`${c.code}-${c.dial}`} value={c.dial}>
                      {c.flag} {c.dial}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={set('phone')}
                  className="flex-1 px-3.5 py-2.5 text-sm text-navy-900 placeholder-gray-400 focus:outline-none bg-white"
                />
              </div>
            </div>

            {/* ── File upload ── */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">
                Document(s) for Translation:
              </label>

              {/* Drop zone */}
              <div
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                className={`relative rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                  dragging
                    ? 'border-brand-500 bg-brand-500/5'
                    : 'border-gray-300 hover:border-brand-400 bg-gray-50'
                }`}
              >
                <svg className="mx-auto mb-2 w-8 h-8 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <p className="text-sm text-gray-500 mb-3">Drop files here or</p>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Select files
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  className="sr-only"
                  onChange={(e) => addFiles(e.target.files)}
                />
              </div>

              {/* File list */}
              {files.length > 0 && (
                <ul className="space-y-2">
                  {files.map((file, i) => (
                    <li
                      key={`${file.name}-${i}`}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-gray-200 bg-white"
                    >
                      <FileTypeIcon file={file} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-navy-900 truncate">{file.name}</p>
                        <p className="text-xs text-gray-400">{formatBytes(file.size)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(i)}
                        aria-label={`Remove ${file.name}`}
                        className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* ── Comment ── */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Question or Comment</label>
              <textarea
                rows={4}
                placeholder="Submit your question here"
                value={form.comment}
                onChange={set('comment')}
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-gray-200 text-sm text-navy-900 placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition resize-none"
              />
            </div>

            {/* ── Submit ── */}
            <button
              type="submit"
              disabled={mutation.isPending || !form.email}
              className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold rounded-xl transition-colors"
            >
              {mutation.isPending ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending…
                </>
              ) : (
                'Submit Quote Request'
              )}
            </button>

          </div>
        </form>
      </div>
    </div>
  )
}
