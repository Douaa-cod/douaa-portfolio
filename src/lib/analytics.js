// Google Analytics 4 (GA4) integration.
// Loads gtag.js lazily, only in production, and exposes small helpers
// (trackPageView / trackEvent) so components never touch window.gtag directly.

// Override via VITE_GA_MEASUREMENT_ID at build time if the ID ever changes.
const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-2VGYJD3Y1C'

let initialized = false

function loadGtagScript() {
  // Guard against duplicate <script> tags (e.g. hot reload, repeated calls).
  const alreadyLoaded = document.querySelector(
    `script[src^="https://www.googletagmanager.com/gtag/js"]`
  )
  if (alreadyLoaded) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(script)
}

/**
 * Initializes GA4. No-op outside production, without a measurement ID,
 * or if already initialized — safe to call multiple times.
 */
export function initAnalytics() {
  if (initialized || !import.meta.env.PROD || !GA_MEASUREMENT_ID) return

  loadGtagScript()

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }

  window.gtag('js', new Date())
  // send_page_view is disabled here: page views are sent explicitly via
  // trackPageView() so navigation (route/hash changes) stays under our control.
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false })

  initialized = true
}

/**
 * Sends a GA4 page_view event for the given path.
 * Defaults to the current location (pathname + search).
 */
export function trackPageView(path = window.location.pathname + window.location.search) {
  if (!initialized) return

  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  })
}

/**
 * Sends a custom GA4 event.
 * `action` is used as the GA4 event name; category/label/value are sent
 * as event parameters (visible in DebugView / BigQuery export).
 */
export function trackEvent({ category, action, label, value } = {}) {
  if (!initialized || !action) return

  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value,
  })
}
