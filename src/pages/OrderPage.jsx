import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { createOrder } from '../lib/orders'

const STEPS = ['Document', 'Delivery', 'Contact', 'Review']

const DOC_TYPES = [
  'Birth Certificate',
  'Marriage Certificate',
  'Diploma / Transcript',
  'Passport / ID',
  'Legal Contract',
  'Medical Record',
  'Immigration Document',
  'Other',
]

const LANGUAGES = [
  'English', 'Spanish', 'French', 'German', 'Italian',
  'Portuguese', 'Mandarin', 'Japanese', 'Korean', 'Arabic',
  'Russian', 'Tagalog', 'Vietnamese', 'Armenian', 'Farsi',
]

const DELIVERY_OPTIONS = [
  {
    id: 'standard',
    label: 'Standard',
    time: '3–5 Business Days',
    price: '$0.10 / word',
    description: 'Best for non-urgent documents.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 'express',
    label: 'Express',
    time: '1–2 Business Days',
    price: '$0.15 / word',
    description: 'Faster turnaround for time-sensitive needs.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 'rush',
    label: 'Rush',
    time: 'Same Day',
    price: '$0.20 / word',
    description: 'For urgent deadlines — delivered today.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
  },
]

const empty = { docType: '', sourceLang: 'Spanish', targetLang: 'English', pages: '1', notes: '', delivery: 'standard', firstName: '', lastName: '', email: '', phone: '' }

export default function OrderPage() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(empty)
  const [submitted, setSubmitted] = useState(false)
  const [fileName, setFileName] = useState('')

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const selectedDelivery = DELIVERY_OPTIONS.find((d) => d.id === form.delivery)

  // Save to Supabase (traceability) + best-effort sync to TSG.
  const mutation = useMutation({
    mutationFn: createOrder,
    onSuccess: () => setSubmitted(true),
  })

  const canNext = () => {
    if (step === 0) return form.docType && form.sourceLang && form.targetLang && form.pages
    if (step === 1) return !!form.delivery
    if (step === 2) return form.firstName && form.lastName && form.email
    return true
  }

  const next = () => { if (canNext()) setStep((s) => s + 1) }
  const back = () => setStep((s) => s - 1)

  const submit = (e) => {
    e.preventDefault()
    mutation.mutate({
      customerName: `${form.firstName} ${form.lastName}`.trim(),
      customerEmail: form.email,
      customerPhone: form.phone,
      speed: form.delivery,
      customerNote: form.notes,
      lineItems: [
        {
          item_name: form.docType,
          quantity: Number(form.pages) || 1,
          source_language: form.sourceLang,
          target_language: form.targetLang,
          delivery: form.delivery,
          rate: selectedDelivery?.price ?? null,
          file: fileName || null,
        },
      ],
    })
  }

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-brand-50 flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-brand-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-navy-900 mb-2">Order Submitted!</h2>
          <p className="text-gray-500 text-sm mb-6">
            Thank you, <strong>{form.firstName}</strong>. We received your order for a <strong>{form.docType}</strong> translation.
            We'll contact you at <strong>{form.email}</strong> shortly.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600 text-left space-y-1.5 mb-6">
            <div className="flex justify-between"><span className="text-gray-400">Document</span><span className="font-medium text-navy-900">{form.docType}</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Languages</span><span className="font-medium text-navy-900">{form.sourceLang} → {form.targetLang}</span></div>
            <div className="flex justify-between"><span className="text-gray-400">Delivery</span><span className="font-medium text-navy-900">{selectedDelivery?.label} · {selectedDelivery?.time}</span></div>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-lg transition-colors">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-2xl font-black text-navy-900">New Translation Order</h1>
          <p className="text-sm text-gray-500 mt-1">Fill in the details below and we'll get started right away.</p>
        </div>

        {/* Stepper */}
        <div className="flex items-center mb-8">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    i < step
                      ? 'bg-brand-500 text-white'
                      : i === step
                      ? 'bg-navy-900 text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {i < step ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-navy-900' : 'text-gray-400'}`}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-px mx-2 mb-4 ${i < step ? 'bg-brand-500' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <form onSubmit={submit}>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">

            {/* ── Step 0: Document ── */}
            {step === 0 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Document Details</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Document type */}
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700">Document Type</label>
                    <select
                      value={form.docType}
                      onChange={set('docType')}
                      required
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-navy-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
                    >
                      <option value="">Select document type…</option>
                      {DOC_TYPES.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>

                  {/* Source language */}
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700">Source Language</label>
                    <select value={form.sourceLang} onChange={set('sourceLang')} className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-navy-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 transition">
                      {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
                    </select>
                  </div>

                  {/* Target language */}
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700">Target Language</label>
                    <select value={form.targetLang} onChange={set('targetLang')} className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-navy-900 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 transition">
                      {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
                    </select>
                  </div>

                  {/* Pages */}
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700">Number of Pages</label>
                    <input
                      type="number"
                      min="1"
                      value={form.pages}
                      onChange={set('pages')}
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
                    />
                  </div>

                  {/* Upload */}
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700">Upload Document <span className="text-gray-400 font-normal">(optional)</span></label>
                    <label className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg border border-dashed border-gray-300 hover:border-brand-400 cursor-pointer transition-colors group">
                      <svg className="w-4 h-4 text-gray-400 group-hover:text-brand-500 transition-colors shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                      <span className="text-sm text-gray-400 group-hover:text-brand-500 transition-colors truncate">
                        {fileName || 'Choose file…'}
                      </span>
                      <input type="file" className="sr-only" onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
                    </label>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700">Additional Notes <span className="text-gray-400 font-normal">(optional)</span></label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={set('notes')}
                    placeholder="Any special instructions or context for the translator…"
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-navy-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition resize-none"
                  />
                </div>
              </div>
            )}

            {/* ── Step 1: Delivery ── */}
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Delivery Speed</h2>
                <div className="space-y-3">
                  {DELIVERY_OPTIONS.map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                        form.delivery === opt.id
                          ? 'border-brand-500 bg-brand-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="delivery"
                        value={opt.id}
                        checked={form.delivery === opt.id}
                        onChange={set('delivery')}
                        className="sr-only"
                      />
                      <div className={`mt-0.5 shrink-0 ${form.delivery === opt.id ? 'text-brand-500' : 'text-gray-400'}`}>
                        {opt.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-navy-900">{opt.label}</span>
                          <span className="text-sm font-bold text-brand-500 shrink-0">{opt.price}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{opt.time} · {opt.description}</p>
                      </div>
                      {form.delivery === opt.id && (
                        <div className="shrink-0 w-5 h-5 rounded-full bg-brand-500 flex items-center justify-center mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* ── Step 2: Contact ── */}
            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Contact Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { field: 'firstName', label: 'First Name', type: 'text', placeholder: 'John', col: 1 },
                    { field: 'lastName',  label: 'Last Name',  type: 'text', placeholder: 'Doe',  col: 1 },
                    { field: 'email',     label: 'Email',      type: 'email', placeholder: 'john@email.com', col: 2 },
                    { field: 'phone',     label: 'Phone',      type: 'tel',  placeholder: '+1 (555) 000-0000', col: 1 },
                  ].map(({ field, label, type, placeholder, col }) => (
                    <div key={field} className={`space-y-1.5 ${col === 2 ? 'sm:col-span-2' : ''}`}>
                      <label className="block text-sm font-medium text-gray-700">{label}</label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={form[field]}
                        onChange={set(field)}
                        required={field !== 'phone'}
                        className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm text-navy-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Step 3: Review ── */}
            {step === 3 && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-navy-900">Review Your Order</h2>
                <div className="divide-y divide-gray-100 rounded-xl border border-gray-100 overflow-hidden">
                  {[
                    { label: 'Document Type',   value: form.docType },
                    { label: 'Languages',        value: `${form.sourceLang} → ${form.targetLang}` },
                    { label: 'Pages',            value: form.pages },
                    { label: 'Delivery',         value: `${selectedDelivery?.label} · ${selectedDelivery?.time}` },
                    { label: 'Rate',             value: selectedDelivery?.price },
                    { label: 'Name',             value: `${form.firstName} ${form.lastName}` },
                    { label: 'Email',            value: form.email },
                    { label: 'Phone',            value: form.phone || '—' },
                    ...(form.notes ? [{ label: 'Notes', value: form.notes }] : []),
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-start justify-between px-4 py-3 text-sm">
                      <span className="text-gray-400 font-medium w-36 shrink-0">{label}</span>
                      <span className="text-navy-900 font-semibold text-right">{value}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-400">
                  By submitting you agree to our{' '}
                  <a href="#" className="underline hover:text-brand-500 transition-colors">Terms of Service</a>
                  {' '}and{' '}
                  <a href="#" className="underline hover:text-brand-500 transition-colors">Privacy Policy</a>.
                </p>

                {mutation.isError && (
                  <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600">
                    We couldn't submit your order: {mutation.error?.message || 'please try again.'}
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-6">
            {step > 0 ? (
              <button
                type="button"
                onClick={back}
                className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:text-navy-900 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back
              </button>
            ) : (
              <Link to="/" className="text-sm font-medium text-gray-400 hover:text-gray-600 transition-colors">
                Cancel
              </Link>
            )}

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={next}
                disabled={!canNext()}
                className="flex items-center gap-1.5 px-6 py-2.5 bg-brand-500 hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
              >
                Continue
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            ) : (
              <button
                type="submit"
                disabled={mutation.isPending}
                className="flex items-center gap-1.5 px-6 py-2.5 bg-brand-500 hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
              >
                {mutation.isPending ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={4} />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting…
                  </>
                ) : (
                  <>
                    Submit Order
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </>
                )}
              </button>
            )}
          </div>
        </form>

      </div>
    </div>
  )
}
