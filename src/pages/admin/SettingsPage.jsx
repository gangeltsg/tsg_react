import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { PageHeader, Card } from '../../components/admin/ui'

function Field({ label, children, hint }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  )
}

const inputCls =
  'w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-200 focus:border-brand-400'

function Toggle({ label, description, defaultOn = false }) {
  const [on, setOn] = useState(defaultOn)
  return (
    <div className="flex items-center justify-between py-3">
      <div className="pr-4">
        <p className="text-sm font-medium text-gray-800">{label}</p>
        {description && <p className="text-xs text-gray-500">{description}</p>}
      </div>
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          on ? 'bg-brand-500' : 'bg-gray-300'
        }`}
        aria-pressed={on}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            on ? 'translate-x-5' : ''
          }`}
        />
      </button>
    </div>
  )
}

export default function SettingsPage() {
  const { user } = useAuth()

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your account and workspace preferences." />

      <div className="space-y-6 max-w-3xl">
        {/* Profile */}
        <Card className="p-6">
          <h2 className="font-bold text-gray-900 mb-4">Profile</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full name">
              <input className={inputCls} defaultValue={user?.name ?? 'Admin'} />
            </Field>
            <Field label="Email">
              <input className={inputCls} type="email" defaultValue={user?.email ?? ''} />
            </Field>
            <Field label="Role">
              <input className={`${inputCls} bg-gray-50 text-gray-500`} defaultValue={user?.role ?? 'Administrator'} disabled />
            </Field>
            <Field label="Phone">
              <input className={inputCls} placeholder="+1 (555) 000-0000" />
            </Field>
          </div>
        </Card>

        {/* Workspace */}
        <Card className="p-6">
          <h2 className="font-bold text-gray-900 mb-4">Workspace</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Company name">
              <input className={inputCls} defaultValue="The Spanish Group" />
            </Field>
            <Field label="Support email">
              <input className={inputCls} type="email" defaultValue="media@thespanishgroup.org" />
            </Field>
            <Field label="Default language" hint="Used for new landing pages.">
              <select className={inputCls} defaultValue="en">
                <option value="en">English</option>
                <option value="es">Español</option>
              </select>
            </Field>
            <Field label="Timezone">
              <select className={inputCls} defaultValue="pt">
                <option value="pt">Pacific Time (PT)</option>
                <option value="et">Eastern Time (ET)</option>
                <option value="cet">Central European Time (CET)</option>
              </select>
            </Field>
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-6">
          <h2 className="font-bold text-gray-900 mb-1">Notifications</h2>
          <div className="divide-y divide-gray-100">
            <Toggle label="New order alerts" description="Email me when a new order comes in." defaultOn />
            <Toggle label="New quote requests" description="Email me when a client requests a quote." defaultOn />
            <Toggle label="Weekly summary" description="A digest of activity every Monday." />
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <button className="rounded-full border border-gray-200 bg-white text-gray-700 text-sm font-semibold px-5 py-2 hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button className="rounded-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold px-5 py-2 transition-colors">
            Save changes
          </button>
        </div>
      </div>
    </>
  )
}
