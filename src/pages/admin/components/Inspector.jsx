import { COMPONENT_MAP } from '../componentRegistry'
import { CONFIG_SCHEMA } from '../configSchema'
import { CONTENT_SCHEMA } from '../contentSchema'
import { getBaseValue } from '../previewTranslate'

const inputCls =
  'w-full px-2.5 py-1.5 rounded-md border border-gray-200 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition'

// Edits the currently selected block: its structural settings (CONFIG_SCHEMA)
// and its text content (CONTENT_SCHEMA). Nothing selected → a hint.
export default function Inspector({
  blockKey,
  config,
  content,
  language,
  onConfigChange,
  onContentChange,
}) {
  if (!blockKey) {
    return (
      <p className="text-sm text-gray-400">
        Select a block in “Page structure” above to edit its settings and content.
      </p>
    )
  }

  const entry = COMPONENT_MAP[blockKey]
  const settings = CONFIG_SCHEMA[blockKey] ?? []
  const contentFields = CONTENT_SCHEMA[blockKey] ?? []
  const blockConfig = config[blockKey] ?? {}

  const setConfig = (fieldKey, value) =>
    onConfigChange({ ...config, [blockKey]: { ...config[blockKey], [fieldKey]: value } })
  const setContent = (key, value) => onContentChange({ ...content, [key]: value })

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-bold text-gray-800">{entry?.label ?? blockKey}</h3>
        {entry?.description && <p className="text-xs text-gray-400">{entry.description}</p>}
      </div>

      {settings.length > 0 && (
        <Section title="Settings">
          {settings.map((field) => {
            const value = blockConfig[field.key] ?? field.default
            if (field.type === 'boolean') {
              return (
                <label key={field.key} className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-sm text-gray-700">{field.label}</span>
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500"
                    checked={!!value}
                    onChange={(e) => setConfig(field.key, e.target.checked)}
                  />
                </label>
              )
            }
            return (
              <FieldInput
                key={field.key}
                field={field}
                value={value}
                onChange={(v) => setConfig(field.key, v)}
              />
            )
          })}
        </Section>
      )}

      {contentFields.length > 0 && (
        <Section title="Content">
          {contentFields.map((field) => (
            <FieldInput
              key={field.key}
              field={field}
              value={content[field.key] ?? getBaseValue(language, field.key)}
              onChange={(v) => setContent(field.key, v)}
            />
          ))}
        </Section>
      )}

      {settings.length === 0 && contentFields.length === 0 && (
        <p className="text-sm text-gray-400">This block has no editable options yet.</p>
      )}
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">{title}</h4>
      {children}
    </section>
  )
}

function FieldInput({ field, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-gray-600">{field.label}</span>
      {field.type === 'area' ? (
        <textarea
          rows={2}
          className={`${inputCls} resize-y`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  )
}
