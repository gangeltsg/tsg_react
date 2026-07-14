import { Icon } from './icons'

// Consistent page header used at the top of every admin page: title,
// optional subtitle, and an actions slot (buttons, etc.) on the right.
export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  )
}

// Colored pill for statuses. Pass a Tailwind class pair via `tone`.
export function Badge({ children, tone = 'bg-gray-100 text-gray-600' }) {
  return (
    <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${tone}`}>
      {children}
    </span>
  )
}

export function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 ${className}`}>{children}</div>
  )
}

// Small labelled metric card for stat rows.
export function StatCard({ label, value, delta, up }) {
  return (
    <Card className="p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <div className="mt-2 flex items-end justify-between">
        <span className="text-2xl font-extrabold text-gray-900">{value}</span>
        {delta && (
          <span className={`text-xs font-semibold ${up ? 'text-green-600' : 'text-red-500'}`}>
            {delta}
          </span>
        )}
      </div>
    </Card>
  )
}

// Search input with a leading icon, used above tables.
export function SearchInput({ value, onChange, placeholder = 'Search…' }) {
  return (
    <div className="relative">
      <Icon name="search" className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full sm:w-64 pl-9 pr-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400"
      />
    </div>
  )
}

// Empty-state block for tables with no rows.
export function EmptyState({ title, hint }) {
  return (
    <div className="text-center border border-dashed border-gray-300 rounded-xl bg-white py-16">
      <p className="font-bold text-gray-800">{title}</p>
      {hint && <p className="mt-1 text-sm text-gray-500">{hint}</p>}
    </div>
  )
}
