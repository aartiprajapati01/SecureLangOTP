import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import api from '../../api'
import './LanguageSwitcher.css'

export default function OTPModal({ targetLanguage, onSuccess, onCancel }) {
  const { t } = useTranslation()
  const isFrench = targetLanguage === 'fr'
  const langName = t(`language.names.${targetLanguage}`)

  const [phase, setPhase] = useState('init')
  const [otpVal, setOtpVal] = useState('')
  const [devOtp, setDevOtp] = useState(null)
  const [sendErr, setSendErr] = useState('')
  const [verifyErr, setVerifyErr] = useState('')
  const [countdown, setCountdown] = useState(300)
  const [resendCD, setResendCD] = useState(0)
  const cdRef = useRef(null)
  const rsRef = useRef(null)

  useEffect(() => () => { clearInterval(cdRef.current); clearInterval(rsRef.current) }, [])

  function startTimers() {
    setCountdown(300); setResendCD(30)
    clearInterval(cdRef.current); clearInterval(rsRef.current)
    cdRef.current = setInterval(() => setCountdown(p => p > 0 ? p - 1 : 0), 1000)
    rsRef.current = setInterval(() => setResendCD(p => p > 0 ? p - 1 : 0), 1000)
  }

  async function sendOtp() {
    setSendErr(''); setPhase('sending')
    try {
      const r = await api.post('/language/send-otp', { target_language: targetLanguage })
      setDevOtp(r.data.dev_otp)
      setPhase('enter')
      startTimers()
    } catch {
      setSendErr(t('language.otp.errorSend'))
      setPhase('init')
    }
  }

  async function verifyOtp() {
    setVerifyErr(''); setPhase('verifying')
    try {
      await api.post('/language/verify-otp', { target_language: targetLanguage, otp_code: otpVal })
      clearInterval(cdRef.current); clearInterval(rsRef.current)
      onSuccess(targetLanguage)
    } catch {
      setVerifyErr(t('language.otp.errorVerify'))
      setPhase('enter')
    }
  }

  function fmt(s) { return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}` }

  return (
    <div className="otp-overlay" onClick={e => e.target === e.currentTarget && onCancel()}>
      <div className="otp-modal">
        <div className="otp-modal-header">
          <div className="otp-modal-icon">{isFrench ? '📧' : '📱'}</div>
          <h3>{t('language.otp.title')}</h3>
        </div>

        <p>{isFrench
          ? t('language.otp.descriptionEmail', { language: langName })
          : t('language.otp.descriptionMobile', { language: langName })}
        </p>

        <div className="otp-channel-badge">
          {isFrench ? '📧 Email OTP' : '📱 Mobile OTP'}
        </div>

        {phase === 'init' || phase === 'sending' ? (
          <>
            {sendErr && <p className="otp-error">{sendErr}</p>}
            <div className="otp-actions">
              <button className="btn btn-primary" onClick={sendOtp} disabled={phase === 'sending'}>
                {phase === 'sending' ? t('language.otp.sending') : t('language.otp.sendOtp')}
              </button>
              <button className="btn btn-cancel" onClick={onCancel}>
                {t('language.otp.cancel')}
              </button>
            </div>
          </>
        ) : (
          <>
            {devOtp && (
              <div className="otp-dev-box">
                {t('language.otp.devMode', { code: devOtp })}
              </div>
            )}
            <input
              className="otp-input"
              maxLength={6}
              placeholder="• • • • • •"
              value={otpVal}
              onChange={e => setOtpVal(e.target.value.replace(/\D/g, ''))}
              autoFocus
            />
            <div className={`otp-timer ${countdown < 60 ? 'warn' : ''}`}>
              {t('language.otp.expiry')} — {fmt(countdown)}
            </div>
            {verifyErr && <p className="otp-error">{verifyErr}</p>}
            <div className="otp-actions">
              <button
                className="btn btn-primary"
                onClick={verifyOtp}
                disabled={otpVal.length < 6 || phase === 'verifying' || countdown === 0}
              >
                {phase === 'verifying' ? t('language.otp.verifying') : t('language.otp.verify')}
              </button>
              <button className="btn btn-cancel" onClick={onCancel}>
                {t('language.otp.cancel')}
              </button>
            </div>
            <div className="otp-resend-row">
              <button className="otp-resend-btn" onClick={sendOtp} disabled={resendCD > 0}>
                {resendCD > 0 ? `${t('language.otp.resend')} (${resendCD}s)` : t('language.otp.resend')}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
