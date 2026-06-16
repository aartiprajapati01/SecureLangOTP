import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import api from '../api'

export default function Home() {
  const { t } = useTranslation()
  const [user, setUser] = useState(null)

  useEffect(() => {
    api.get('/language/me').then(r => setUser(r.data)).catch(() => {})
  }, [])

  const stored = JSON.parse(localStorage.getItem('slo_user') || '{}')

  return (
    <div className="home-page">
      <div className="home-hero">
        <div className="hero-icon">🌐</div>
        <h1>{t('home.title', { name: stored.username || '...' })}</h1>
        <p>{t('home.subtitle')}</p>
      </div>

      <div className="home-grid">
        {/* Language card */}
        <div className="info-card accent">
          <h3>{t('home.langSection')}</h3>
          <div className="lang-display">
            {['🇺🇸','🇪🇸','🇮🇳','🇧🇷','🇨🇳','🇫🇷'][['en','es','hi','pt','zh','fr'].indexOf(user?.preferred_language || 'en')]}
            <span>{t(`language.names.${user?.preferred_language || 'en'}`)}</span>
          </div>
          <p className="tip">{t('home.changeTip')}</p>
          <div className="security-note">{t('home.securityNote')}</div>
        </div>

        {/* Account card */}
        <div className="info-card">
          <h3>{t('home.accountInfo')}</h3>
          <div className="account-rows">
            <div className="account-row">
              <span className="row-label">👤</span>
              <span>{stored.username}</span>
            </div>
            <div className="account-row">
              <span className="row-label">📧 {t('home.email')}</span>
              <span>{user?.email || '—'}</span>
            </div>
            <div className="account-row">
              <span className="row-label">📱 {t('home.mobile')}</span>
              <span>{user?.mobile_number || '—'}</span>
            </div>
            <div className="account-row">
              <span className="row-label">🌐 {t('home.language')}</span>
              <span>{t(`language.names.${user?.preferred_language || 'en'}`)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
