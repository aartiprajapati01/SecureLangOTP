import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import api from '../api'

export default function Register() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '', mobile_number: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      const res = await api.post('/auth/register', form)
      localStorage.setItem('slo_token', res.data.access_token)
      localStorage.setItem('slo_user', JSON.stringify({ username: res.data.username }))
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.detail || t('auth.register.error'))
    } finally { setLoading(false) }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">🌐</div>
        <h2>{t('auth.register.title')}</h2>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>{t('auth.register.username')}</label>
            <input value={form.username}
              onChange={e => setForm({...form, username: e.target.value})} required />
          </div>
          <div className="field">
            <label>{t('auth.register.email')}</label>
            <input type="email" value={form.email}
              onChange={e => setForm({...form, email: e.target.value})} required />
          </div>
          <div className="field">
            <label>{t('auth.register.password')}</label>
            <input type="password" value={form.password}
              onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          <div className="field">
            <label>{t('auth.register.mobile')}</label>
            <input type="tel" placeholder={t('auth.register.mobilePlaceholder')}
              value={form.mobile_number}
              onChange={e => setForm({...form, mobile_number: e.target.value})} required />
          </div>
          {error && <p className="err">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? t('auth.register.submitting') : t('auth.register.submit')}
          </button>
        </form>
        <p className="auth-link">
          {t('auth.register.hasAccount')} <Link to="/login">{t('auth.register.login')}</Link>
        </p>
      </div>
    </div>
  )
}
