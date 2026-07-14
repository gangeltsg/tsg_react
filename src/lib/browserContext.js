// Collects environment/browser info to attach to API submissions (quotes,
// orders). Everything is best-effort and guarded so it never throws during a
// submit — missing APIs just yield null/empty values.

function safeTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  } catch {
    return ''
  }
}

export function collectBrowserContext() {
  if (typeof navigator === 'undefined') return {}

  const nav = navigator
  const scr = typeof screen !== 'undefined' ? screen : {}
  const win = typeof window !== 'undefined' ? window : {}
  const doc = typeof document !== 'undefined' ? document : {}

  return {
    user_agent: nav.userAgent || '',
    language: nav.language || '',
    languages: Array.isArray(nav.languages) ? nav.languages.join(',') : '',
    platform: nav.userAgentData?.platform || nav.platform || '',
    vendor: nav.vendor || '',
    timezone: safeTimezone(),
    timezone_offset: new Date().getTimezoneOffset(),
    screen_width: scr.width ?? null,
    screen_height: scr.height ?? null,
    screen_color_depth: scr.colorDepth ?? null,
    viewport_width: win.innerWidth ?? null,
    viewport_height: win.innerHeight ?? null,
    device_pixel_ratio: win.devicePixelRatio ?? null,
    hardware_concurrency: nav.hardwareConcurrency ?? null,
    device_memory: nav.deviceMemory ?? null,
    touch_points: nav.maxTouchPoints ?? null,
    cookies_enabled: nav.cookieEnabled ?? null,
    online: nav.onLine ?? null,
    referrer: doc.referrer || '',
    url: win.location?.href || '',
    origin: win.location?.origin || '',
    path: win.location?.pathname || '',
  }
}
