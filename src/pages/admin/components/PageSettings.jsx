import { LANGUAGES, STATUSES } from '../landingPages'

const inputCls =
  'w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition'

// Controlled form for a landing page's metadata: title, slug, language, status.
export default function PageSettings({ value, onChange }) {
  const set = (field) => (e) => onChange({ ...value, [field]: e.target.value })

  return (
    <div className="space-y-4">
      <Field label="Title">
        <input
          className={inputCls}
          placeholder="e.g. Certified Translation — Los Angeles"
          value={value.title}
          onChange={set('title')}
        />
      </Field>

      <Field label="Slug">
        <div className="flex items-center rounded-lg border border-gray-200 focus-within:ring-2 focus-within:ring-brand-500 overflow-hidden">
          <span className="px-3 py-2 text-sm text-gray-400 bg-gray-50 border-r border-gray-200 select-none">/</span>
          <input
            className="flex-1 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none font-mono"
            placeholder="page-slug"
            value={value.slug}
            onChange={set('slug')}
          />
        </div>
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Language">
          <select className={inputCls} value={value.language} onChange={set('language')}>
            {LANGUAGES.map((l) => (
              <option key={l.value} value={l.value}>{l.label}</option>
            ))}
          </select>
        </Field>

        <Field label="Status">
          <select className={inputCls} value={value.status} onChange={set('status')}>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </Field>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-gray-700">{label}</span>
      {children}
    </label>
  )
}
