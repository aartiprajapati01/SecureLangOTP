import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import api from '../api'

export default function Login() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      const res = await api.post('/auth/login', form)
      localStorage.setItem('slo_token', res.data.access_token)
      localStorage.setItem('slo_user', JSON.stringify({ username: res.data.username }))
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.detail || t('auth.login.error'))
    } finally { setLoading(false) }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-icon">🔐</div>
        <h2>{t('auth.login.title')}</h2>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>{t('auth.login.email')}</label>
            <input type="email" value={form.email}
              onChange={e => setForm({...form, email: e.target.value})} required />
          </div>
          <div className="field">
            <label>{t('auth.login.password')}</label>
            <input type="password" value={form.password}
              onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          {error && <p className="err">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? t('auth.login.submitting') : t('auth.login.submit')}
          </button>
        </form>
        <p className="auth-link">
          {t('auth.login.noAccount')} <Link to="/register">{t('auth.login.register')}</Link>
        </p>
      </div>
    </div>
  )
}
