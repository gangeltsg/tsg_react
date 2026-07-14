import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

export default function LocationPermissionModal({ onAllow, onSkip }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 40)
    return () => clearTimeout(t)
  }, [])

  return createPortal(
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(15, 23, 42, 0.60)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 16,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.22s ease',
      }}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: 24,
          padding: '44px 32px 32px',
          maxWidth: 400,
          width: '100%',
          boxShadow: '0 32px 72px rgba(0,0,0,0.22)',
          textAlign: 'center',
          fontFamily: 'Inter, system-ui, sans-serif',
          transform: visible ? 'translateY(0) scale(1)' : 'translateY(18px) scale(0.97)',
          transition: 'transform 0.32s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {/* Animated icon */}
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
          <div
            style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'linear-gradient(135deg, #166088 0%, #0F4E70 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 10px 32px rgba(22,96,136,0.42)',
              position: 'relative', zIndex: 1,
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <div style={{ position: 'absolute', inset: -10, borderRadius: '50%', border: '2px solid rgba(22,96,136,0.20)', animation: 'locPulse 2s ease-out infinite' }} />
          <div style={{ position: 'absolute', inset: -20, borderRadius: '50%', border: '2px solid rgba(22,96,136,0.10)', animation: 'locPulse 2s ease-out 0.45s infinite' }} />
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '0 0 10px', lineHeight: 1.25 }}>
          Find translators near you
        </h2>
        <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.65, margin: '0 0 28px' }}>
          Share your location so we can show certified translators available in your city — for faster matching and same-day service.
        </p>

        {/* Trust row */}
        <div
          style={{
            display: 'flex', marginBottom: 28,
            background: '#f8fafc', borderRadius: 14,
            overflow: 'hidden', border: '1px solid #e2e8f0',
          }}
        >
          {[
            { icon: '🔒', label: 'Never shared' },
            { icon: '⚡', label: 'Faster match' },
            { icon: '✓', label: 'Optional' },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1, padding: '12px 8px', textAlign: 'center',
                borderRight: i < 2 ? '1px solid #e2e8f0' : 'none',
              }}
            >
              <div style={{ fontSize: 19, marginBottom: 4 }}>{item.icon}</div>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onAllow}
          style={{
            width: '100%', padding: '15px',
            background: 'linear-gradient(135deg, #166088, #0F4E70)',
            color: '#fff', border: 'none', borderRadius: 14,
            fontSize: 15, fontWeight: 700, cursor: 'pointer',
            marginBottom: 10,
            boxShadow: '0 6px 22px rgba(22,96,136,0.40)',
            fontFamily: 'Inter, system-ui, sans-serif',
            letterSpacing: '-0.01em',
            transition: 'opacity 0.15s',
          }}
          onMouseOver={(e) => (e.currentTarget.style.opacity = '0.88')}
          onMouseOut={(e) => (e.currentTarget.style.opacity = '1')}
        >
          Allow location access
        </button>
        <button
          onClick={onSkip}
          style={{
            width: '100%', padding: '12px',
            background: 'transparent', color: '#94a3b8',
            border: 'none', borderRadius: 14,
            fontSize: 13, fontWeight: 500, cursor: 'pointer',
            fontFamily: 'Inter, system-ui, sans-serif',
          }}
        >
          Continue without location
        </button>

        <style>{`
          @keyframes locPulse {
            0%   { transform: scale(1); opacity: 1; }
            100% { transform: scale(1.65); opacity: 0; }
          }
        `}</style>
      </div>
    </div>,
    document.body
  )
}
