import { COMPONENT_REGISTRY, COMPONENT_MAP } from '../componentRegistry'

// Two-part selector:
//  · "Page structure" — the chosen blocks, in render order (click to edit / reorder / remove)
//  · "Available blocks" — everything not yet added
export default function ComponentPalette({ selectedKeys, selectedBlock, onSelect, onAdd, onRemove, onMove }) {
  const selectedSet = new Set(selectedKeys)
  const available = COMPONENT_REGISTRY.filter((c) => !selectedSet.has(c.key))

  return (
    <div className="space-y-6">
      {/* Selected / ordered */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-gray-800">Page structure</h3>
          <span className="text-xs text-gray-400">{selectedKeys.length} block(s)</span>
        </div>

        {selectedKeys.length === 0 ? (
          <p className="text-sm text-gray-400 border border-dashed border-gray-200 rounded-lg px-3 py-4 text-center">
            No blocks yet. Add some from the list below.
          </p>
        ) : (
          <ul className="space-y-2">
            {selectedKeys.map((key, i) => {
              const entry = COMPONENT_MAP[key]
              if (!entry) return null
              const isActive = key === selectedBlock
              return (
                <li
                  key={key}
                  onClick={() => onSelect(key)}
                  title="Click to configure"
                  className={`group flex items-center gap-2 rounded-lg border px-3 py-2 cursor-pointer transition-colors ${
                    isActive
                      ? 'border-brand-500 ring-1 ring-brand-500 bg-brand-50/40'
                      : 'border-gray-200 bg-white hover:border-brand-300'
                  }`}
                >
                  <span className="text-xs font-mono text-gray-400 w-5 text-right">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-gray-800 truncate">{entry.label}</p>
                    <p className="text-xs text-gray-400 truncate">{entry.category}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <IconBtn label="Move up" disabled={i === 0} onClick={(e) => { e.stopPropagation(); onMove(key, -1) }}>▲</IconBtn>
                    <IconBtn label="Move down" disabled={i === selectedKeys.length - 1} onClick={(e) => { e.stopPropagation(); onMove(key, 1) }}>▼</IconBtn>
                    <IconBtn label="Remove" onClick={(e) => { e.stopPropagation(); onRemove(key) }}>✕</IconBtn>
                    <svg className="w-4 h-4 text-gray-300 group-hover:text-brand-500 transition-colors" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                      <path fillRule="evenodd" d="M7.21 5.23a.75.75 0 011.06 0l4.24 4.24a.75.75 0 010 1.06l-4.24 4.24a.75.75 0 11-1.06-1.06L10.94 10 7.21 6.29a.75.75 0 010-1.06z" clipRule="evenodd" />
                    </svg>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {/* Available */}
      <section>
        <h3 className="text-sm font-bold text-gray-800 mb-2">Available blocks</h3>
        {available.length === 0 ? (
          <p className="text-sm text-gray-400">All blocks added.</p>
        ) : (
          <ul className="space-y-2">
            {available.map((entry) => (
              <li
                key={entry.key}
                className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-3 py-2 hover:border-brand-500 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-gray-800 truncate">{entry.label}</p>
                    <span className="text-[10px] font-medium uppercase tracking-wide text-gray-400">{entry.category}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{entry.description}</p>
                </div>
                <button
                  onClick={() => onAdd(entry.key)}
                  className="shrink-0 rounded-md bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold px-3 py-1.5 transition-colors"
                >
                  + Add
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

function IconBtn({ children, label, onClick, disabled }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="h-6 w-6 flex items-center justify-center rounded border border-gray-200 text-xs text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
    >
      {children}
    </button>
  )
}
