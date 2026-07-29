import { useEffect } from 'react'
import { initAnalytics, trackPageView } from '../lib/analytics'

/**
 * Initializes GA4 and sends the initial page_view on mount.
 *
 * This portfolio is a single-page site (anchor navigation, no React Router),
 * so there are no route changes to listen for — one page_view per load is
 * the correct behavior. If routing is introduced later, call trackPageView()
 * again inside the router's navigation effect (e.g. on `useLocation()` change).
 */
export function useAnalytics() {
  useEffect(() => {
    initAnalytics()
    trackPageView()
  }, [])
}
