import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../context/LanguageContext'
import api from '../api'

const LANGS = [
  { code: 'en', flag: '🇺🇸' },
  { code: 'es', flag: '🇪🇸' },
  { code: 'hi', flag: '🇮🇳' },
  { code: 'pt', flag: '🇧🇷' },
  { code: 'zh', flag: '🇨🇳' },
  { code: 'fr', flag: '🇫🇷' },
]

export default function Profile() {
  const { t } = useTranslation()
  const { currentLanguage } = useLanguage()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const stored = JSON.parse(localStorage.getItem('slo_user') || '{}')

  useEffect(() => {
    api.get('/language/me')
      .then(r => { setUser(r.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const curLang = LANGS.find(l => l.code === currentLanguage)

  if (loading) {
    return (
      <div className="profile-page">
        <div className="page-loading">⏳</div>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <div className="profile-hero">
        <div className="avatar">
          {(stored.username || '?')[0].toUpperCase()}
        </div>
        <h1>{stored.username}</h1>
        <p>{t('profile.subtitle')}</p>
      </div>

      <div className="profile-grid">
        <div className="info-card">
          <h3>{t('profile.accountDetails')}</h3>
          <div className="detail-rows">
            <div className="detail-row">
              <span className="detail-icon">👤</span>
              <div>
                <div className="detail-label">{t('profile.username')}</div>
                <div className="detail-value">{stored.username || '—'}</div>
              </div>
            </div>
            <div className="detail-row">
              <span className="detail-icon">📧</span>
              <div>
                <div className="detail-label">{t('profile.email')}</div>
                <div className="detail-value">{user?.email || '—'}</div>
              </div>
            </div>
            <div className="detail-row">
              <span className="detail-icon">📱</span>
              <div>
                <div className="detail-label">{t('profile.mobile')}</div>
                <div className="detail-value">{user?.mobile_number || '—'}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="info-card accent">
          <h3>{t('profile.languagePref')}</h3>
          <div className="current-lang-display">
            <div className="lang-flag-big">{curLang?.flag}</div>
            <div>
              <div className="lang-name-big">{t(`language.names.${currentLanguage}`)}</div>
              <div className="lang-otp-type">
                {currentLanguage === 'fr'
                  ? `📧 ${t('profile.emailVerified')}`
                  : `📱 ${t('profile.mobileVerified')}`}
              </div>
            </div>
          </div>
          <div className="security-note">
            {t('home.securityNote')}
          </div>
        </div>

        <div className="info-card full-width">
          <h3>{t('profile.allLanguages')}</h3>
          <div className="lang-grid">
            {LANGS.map(l => (
              <div key={l.code} className={`lang-pill ${l.code === currentLanguage ? 'active' : ''}`}>
                <span>{l.flag}</span>
                <span>{t(`language.names.${l.code}`)}</span>
                {l.code === currentLanguage && <span className="active-badge">✓</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
