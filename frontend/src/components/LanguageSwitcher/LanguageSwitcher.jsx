import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../context/LanguageContext'
import OTPModal from './OTPModal'
import './LanguageSwitcher.css'

const LANGS = [
  { code: 'en', flag: '🇺🇸' },
  { code: 'es', flag: '🇪🇸' },
  { code: 'hi', flag: '🇮🇳' },
  { code: 'pt', flag: '🇧🇷' },
  { code: 'zh', flag: '🇨🇳' },
  { code: 'fr', flag: '🇫🇷' },
]

export default function LanguageSwitcher() {
  const { t } = useTranslation()
  const { currentLanguage, switchLanguage } = useLanguage()
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(null)
  const ref = useRef(null)

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  function pick(code) {
    setOpen(false)
    if (code === currentLanguage) return
    // No OTP required for guests (no account to secure)
    if (!localStorage.getItem('slo_token')) {
      switchLanguage(code)
      return
    }
    setPending(code)
  }

  const cur = LANGS.find(l => l.code === currentLanguage)

  return (
    <>
      <div className="ls-wrapper" ref={ref}>
        <button className="ls-btn" onClick={() => setOpen(o => !o)}>
          🌐 {cur?.flag} {currentLanguage.toUpperCase()}
        </button>
        {open && (
          <div className="ls-dropdown">
            {LANGS.map(l => (
              <div key={l.code} className={`ls-option ${l.code === currentLanguage ? 'active' : ''}`} onClick={() => pick(l.code)}>
                <span>{l.flag} {t(`language.names.${l.code}`)}</span>
                {l.code === currentLanguage && <span className="ls-check">✓</span>}
              </div>
            ))}
          </div>
        )}
      </div>

      {pending && (
        <OTPModal
          targetLanguage={pending}
          onSuccess={lang => { switchLanguage(lang); setPending(null) }}
          onCancel={() => setPending(null)}
        />
      )}
    </>
  )
}
