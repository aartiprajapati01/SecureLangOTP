import { useTranslation } from 'react-i18next'

const LANGS = [
  { code: 'en', flag: '🇺🇸', otp: 'mobile' },
  { code: 'es', flag: '🇪🇸', otp: 'mobile' },
  { code: 'hi', flag: '🇮🇳', otp: 'mobile' },
  { code: 'pt', flag: '🇧🇷', otp: 'mobile' },
  { code: 'zh', flag: '🇨🇳', otp: 'mobile' },
  { code: 'fr', flag: '🇫🇷', otp: 'email' },
]

export default function About() {
  const { t } = useTranslation()

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="hero-icon">🌍</div>
        <h1>{t('about.title')}</h1>
        <p>{t('about.subtitle')}</p>
      </div>

      <div className="about-grid">
        <div className="info-card accent">
          <h3>{t('about.languagesTitle')}</h3>
          <div className="lang-list">
            {LANGS.map(l => (
              <div key={l.code} className="lang-item">
                <span className="lang-flag">{l.flag}</span>
                <span className="lang-name">{t(`language.names.${l.code}`)}</span>
                <span className={`otp-badge ${l.otp}`}>
                  {l.otp === 'email' ? '📧' : '📱'} {t(`about.otp.${l.otp}`)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="info-card">
          <h3>{t('about.featuresTitle')}</h3>
          <ul className="feature-list">
            <li>🔐 {t('about.features.jwt')}</li>
            <li>🌍 {t('about.features.i18n')}</li>
            <li>📱 {t('about.features.mobileOtp')}</li>
            <li>📧 {t('about.features.emailOtp')}</li>
            <li>🔒 {t('about.features.secure')}</li>
            <li>⚡ {t('about.features.fast')}</li>
          </ul>
        </div>

        <div className="info-card full-width">
          <h3>{t('about.howTitle')}</h3>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <div className="step-text">
                <strong>{t('about.steps.register.title')}</strong>
                <p>{t('about.steps.register.desc')}</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <div className="step-text">
                <strong>{t('about.steps.login.title')}</strong>
                <p>{t('about.steps.login.desc')}</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <div className="step-text">
                <strong>{t('about.steps.switch.title')}</strong>
                <p>{t('about.steps.switch.desc')}</p>
              </div>
            </div>
            <div className="step">
              <div className="step-num">4</div>
              <div className="step-text">
                <strong>{t('about.steps.verify.title')}</strong>
                <p>{t('about.steps.verify.desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
