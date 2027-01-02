// Google Analytics 4. Solo se activa si hay VITE_GA_ID y el visitante acepta.
export const gaId = import.meta.env?.VITE_GA_ID || ''
const KEY = 'vetapp-analitica'

export const getConsent = () => {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

let loaded = false

function gtag() {
  // gtag.js espera el objeto `arguments`, no un arreglo.
  window.dataLayer.push(arguments)
}

function load() {
  window[`ga-disable-${gaId}`] = false
  if (loaded) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  gtag('js', new Date())
  gtag('config', gaId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`
  document.head.append(script)
}

export function setConsent(value) {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    // Sin almacenamiento la elección vale solo para esta página.
  }
  if (value === 'si') return load()
  window[`ga-disable-${gaId}`] = true
  // Borra las cookies que Analytics haya dejado.
  const domains = ['', `;domain=.${location.hostname.replace(/^www\./, '')}`]
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (name.startsWith('_ga')) {
      for (const d of domains) document.cookie = `${name}=;max-age=0;path=/${d}`
    }
  }
}

// Convierte un clic en un enlace en el evento que interesa medir.
function eventFor(link) {
  const href = link.getAttribute('href') || ''
  const location_ = link.closest('header')
    ? 'header'
    : link.closest('footer')
      ? 'footer'
      : link.closest('section[id]')?.id || 'contenido'

  if (href.startsWith('https://wa.me/')) {
    const plan = new URL(href).searchParams
      .get('text')
      ?.match(/plan (.+?)(?: de VetApp|[.(]|$)/i)?.[1]
    return ['generate_lead', { method: 'whatsapp', location: location_, plan: plan?.trim() }]
  }
  if (href.startsWith('tel:')) return ['generate_lead', { method: 'telefono', location: location_ }]
  if (href.startsWith('mailto:'))
    return ['generate_lead', { method: 'correo', location: location_ }]
  if (href.startsWith('https://app.')) return ['login_clicked', { location: location_ }]
  return null
}

export function initAnalytics() {
  if (!gaId) return
  if (getConsent() === 'si') load()
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]')
    const found = link && getConsent() === 'si' && eventFor(link)
    if (found) gtag('event', found[0], found[1])
  })
}
