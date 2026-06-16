import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const isLoggedIn = !!localStorage.getItem('slo_token')

  function logout() {
    localStorage.removeItem('slo_token')
    localStorage.removeItem('slo_user')
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" className="brand">{t('nav.brand')}</Link>
      <div className="nav-links">
        {isLoggedIn && <Link to="/">{t('nav.home')}</Link>}
        <Link to="/about">{t('nav.about')}</Link>
        {isLoggedIn && <Link to="/profile">{t('nav.profile')}</Link>}
        <LanguageSwitcher />
        {isLoggedIn && (
          <button onClick={logout} className="btn-logout">{t('nav.logout')}</button>
        )}
      </div>
    </nav>
  )
}
