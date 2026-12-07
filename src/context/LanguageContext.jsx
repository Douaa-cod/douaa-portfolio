import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../data/translations'
import { trackEvent } from '../lib/analytics'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  const toggleLang = () =>
    setLang((l) => {
      const next = l === 'en' ? 'fr' : 'en'
      trackEvent({ category: 'Language', action: 'language_change', label: next })
      return next
    })
  const t = translations[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.meta.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
