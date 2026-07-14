import { useEffect, useState, useCallback } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import LocationPermissionModal from './LocationPermissionModal'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// Hardcoded fallback only used if IP geolocation also fails
const DEFAULT_POS = { lat: 34.0522, lng: -118.2437 }

const TRANSLATORS = [
  { name: 'Sofia R.',  seed: 'SofiaRamirez',  lang: 'Spanish · French',    rating: 4.9, jobs: 312, avatar: 'SR', offsetLat:  0.021, offsetLng:  0.038 },
  { name: 'David K.',  seed: 'DavidKlein',    lang: 'German · English',     rating: 5.0, jobs: 184, avatar: 'DK', offsetLat: -0.018, offsetLng:  0.025 },
  { name: 'Lin W.',    seed: 'LinWang',       lang: 'Mandarin · Japanese',  rating: 4.8, jobs: 267, avatar: 'LW', offsetLat:  0.035, offsetLng: -0.030 },
  { name: 'Amir H.',   seed: 'AmirHassan',   lang: 'Arabic · Persian',     rating: 4.9, jobs: 221, avatar: 'AH', offsetLat: -0.030, offsetLng: -0.042 },
  { name: 'Maria G.',  seed: 'MariaGarcia',  lang: 'Portuguese · Italian', rating: 5.0, jobs: 158, avatar: 'MG', offsetLat:  0.012, offsetLng: -0.055 },
  { name: 'Yuki T.',   seed: 'YukiTanaka',   lang: 'Japanese · Korean',    rating: 4.7, jobs: 193, avatar: 'YT', offsetLat: -0.045, offsetLng:  0.015 },
  { name: 'Elena P.',  seed: 'ElenaPetrov',  lang: 'Russian · Ukrainian',  rating: 4.9, jobs: 245, avatar: 'EP', offsetLat:  0.048, offsetLng:  0.052 },
]

function avatarUrl(seed) {
  return `https://api.dicebear.com/9.x/personas/svg?seed=${encodeURIComponent(seed)}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc`
}

function createFaceIcon(seed, initials) {
  const src = avatarUrl(seed)
  return L.divIcon({
    className: '',
    html: `
      <div style="position:relative;width:50px;height:50px;">
        <div style="
          width:50px;height:50px;border-radius:50%;
          border:3px solid #fff;
          box-shadow:0 4px 18px rgba(22,96,136,0.50),0 1px 4px rgba(0,0,0,0.14);
          overflow:hidden;background:#dbeafe;
          display:flex;align-items:center;justify-content:center;
        ">
          <img src="${src}" style="width:100%;height:100%;object-fit:cover;"
            onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;
            font-weight:800;font-size:13px;color:#166088;font-family:Inter,sans-serif;">
            ${initials}
          </div>
        </div>
        <span style="position:absolute;bottom:1px;right:1px;width:13px;height:13px;border-radius:50%;
          background:#22c55e;border:2.5px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,0.22);"></span>
      </div>`,
    iconSize: [50, 50],
    iconAnchor: [25, 25],
    popupAnchor: [0, -30],
  })
}

function createUserDot() {
  return L.divIcon({
    className: '',
    html: `
      <div style="position:relative;width:26px;height:26px;display:flex;align-items:center;justify-content:center;">
        <div style="position:absolute;width:26px;height:26px;border-radius:50%;
          background:rgba(22,96,136,0.20);animation:userPulse 1.8s ease-out infinite;"></div>
        <div style="width:14px;height:14px;border-radius:50%;background:#166088;border:3px solid #fff;
          box-shadow:0 2px 10px rgba(22,96,136,0.55);position:relative;z-index:1;"></div>
      </div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  })
}

function FlyTo({ center, zoom }) {
  const map = useMap()
  useEffect(() => {
    if (center) map.flyTo(center, zoom, { duration: 1.3 })
  }, [center, zoom, map])
  return null
}

export default function TranslatorMap({ lngOffset = 0 }) {
  const [showModal, setShowModal] = useState(false)
  const [userPos, setUserPos]     = useState(null)
  const [cityName, setCityName]   = useState('')

  // Step 1: Always fetch IP-based location immediately – no permission needed.
  // ipapi.co is free, HTTPS-native, no API key required.
  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then((r) => r.json())
      .then((d) => {
        if (d.latitude && d.longitude) {
          setUserPos((prev) => prev ?? { lat: d.latitude, lng: d.longitude })
          setCityName((prev) => prev || d.city || '')
        }
      })
      .catch(() => {
        // IP lookup failed – fall back to DEFAULT_POS
        setUserPos((prev) => prev ?? DEFAULT_POS)
      })
  }, [])

  // Fetches precise GPS position – called after user grants permission
  const fetchLocation = useCallback(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords
        setUserPos({ lat, lng })
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
            { headers: { 'Accept-Language': 'en' } }
          )
          const data = await res.json()
          setCityName(data.address?.city || data.address?.town || data.address?.village || '')
        } catch { /* ignore */ }
      },
      () => { /* GPS failed – IP location already set above */ },
      { timeout: 10000 }
    )
  }, [])

  // Step 2: Check if GPS permission was already granted/denied
  useEffect(() => {
    if (!navigator.geolocation) return

    if (navigator.permissions) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((result) => {
          if (result.state === 'granted') {
            fetchLocation()
          } else if (result.state === 'prompt') {
            setShowModal(true)
          }
          // 'denied' – IP location from Step 1 is already good enough
        })
        .catch(() => setShowModal(true))
    } else {
      setShowModal(true)
    }
  }, [fetchLocation])

  const handleAllow = () => {
    setShowModal(false)
    fetchLocation()
  }

  const handleSkip = () => setShowModal(false)

  // Shift map center left so the user's pin ends up in the right portion
  const center = userPos
    ? [userPos.lat, userPos.lng + lngOffset]
    : [DEFAULT_POS.lat, DEFAULT_POS.lng + lngOffset]

  const translators = TRANSLATORS.map((t) => ({
    ...t,
    lat: (userPos?.lat ?? DEFAULT_POS.lat) + t.offsetLat,
    lng: (userPos?.lng ?? DEFAULT_POS.lng) + t.offsetLng,
  }))

  return (
    <>
      {showModal && (
        <LocationPermissionModal onAllow={handleAllow} onSkip={handleSkip} />
      )}

      <div style={{ position: 'relative', height: '100%', width: '100%' }}>

        {/* Status badge – always visible */}
        <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 800, pointerEvents: 'none' }}>
          <div style={{
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)',
            borderRadius: 100, padding: '6px 14px 6px 10px',
            display: 'inline-flex', alignItems: 'center', gap: 8,
            boxShadow: '0 2px 14px rgba(0,0,0,0.12)',
            border: '1px solid rgba(255,255,255,0.75)',
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%', background: '#22c55e',
              boxShadow: '0 0 0 2.5px rgba(34,197,94,0.28)', display: 'inline-block', flexShrink: 0,
            }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', fontFamily: 'Inter, sans-serif' }}>
              {TRANSLATORS.length} translators near {cityName || 'you'}
            </span>
          </div>
        </div>

        {/* Map renders immediately – no loading gate */}
        <MapContainer
          center={center}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
          scrollWheelZoom={false}
          doubleClickZoom={false}
          dragging={false}
          attributionControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            subdomains={['a', 'b', 'c', 'd']}
            maxZoom={19}
          />
          <FlyTo center={center} zoom={13} />

          {userPos && (
            <Marker position={[userPos.lat, userPos.lng]} icon={createUserDot()} />
          )}

          {translators.map((t) => (
            <Marker key={t.avatar} position={[t.lat, t.lng]} icon={createFaceIcon(t.seed, t.avatar)}>
              <Popup closeButton={false} className="translator-popup">
                <div style={{ fontFamily: 'Inter, system-ui, sans-serif', minWidth: 200, padding: '4px 2px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                    <img src={avatarUrl(t.seed)} style={{
                      width: 46, height: 46, borderRadius: '50%',
                      background: '#dbeafe', border: '2px solid #e0f2fe', flexShrink: 0,
                    }} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: '#0f172a' }}>{t.name}</div>
                      <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{t.lang}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                    <span style={{ background: '#f0fdf4', color: '#15803d', borderRadius: 100, padding: '3px 10px', fontSize: 11, fontWeight: 600 }}>★ {t.rating}</span>
                    <span style={{ background: '#eff6ff', color: '#1d4ed8', borderRadius: 100, padding: '3px 10px', fontSize: 11, fontWeight: 600 }}>{t.jobs} jobs</span>
                    <span style={{ background: '#f0fdf4', color: '#15803d', borderRadius: 100, padding: '3px 10px', fontSize: 11, fontWeight: 600 }}>● Online</span>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        <style>{`
          .leaflet-container { font-family: Inter, system-ui, sans-serif; }
          .translator-popup .leaflet-popup-content-wrapper {
            border-radius: 16px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.14);
            border: 1px solid #e5e7eb;
            padding: 0;
          }
          .translator-popup .leaflet-popup-content { margin: 14px 16px; }
          .translator-popup .leaflet-popup-tip { background: #fff; }
          @keyframes userPulse {
            0%   { transform: scale(1); opacity: 0.7; }
            100% { transform: scale(2.4); opacity: 0; }
          }
        `}</style>
      </div>
    </>
  )
}
