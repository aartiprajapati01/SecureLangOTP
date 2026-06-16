import { createContext, useContext, useState, useEffect } from 'react'
import i18n from '../i18n/config'
import api from '../api'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [currentLanguage, setCurrentLanguage] = useState(
    localStorage.getItem('slo_lang') || 'en'
  )

  useEffect(() => {
    const token = localStorage.getItem('slo_token')
    if (!token) return
    api.get('/language/preference').then(r => {
      const dbLang = r.data.preferred_language
      const local = localStorage.getItem('slo_lang') || 'en'
      if (dbLang && dbLang !== local) {
        localStorage.setItem('slo_lang', dbLang)
        setCurrentLanguage(dbLang)
        i18n.changeLanguage(dbLang)
      }
    }).catch(() => {})
  }, [])

  function switchLanguage(lang) {
    setCurrentLanguage(lang)
    localStorage.setItem('slo_lang', lang)
    i18n.changeLanguage(lang)
  }

  return (
    <LanguageContext.Provider value={{ currentLanguage, switchLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
