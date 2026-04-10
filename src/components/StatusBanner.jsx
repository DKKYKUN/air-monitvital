import React from 'react'
import { PARAMS, getLevel, STATUS_KEYS, STATUS_MSGS } from '../config'

export default function StatusBanner({ latest, ts }) {
  if (!latest) return (
    <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, padding: '12px 18px', marginBottom: 14 }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--muted)' }}>Menghubungkan ke Supabase...</div>
    </div>
  )

  const nonEnvParams = PARAMS.filter(p => !p.isEnv)
  const levels = nonEnvParams.map(p => {
    const lv = getLevel(p, latest[p.key])
    return lv < 0 ? 0 : lv
  })
  const maxLv = Math.min(Math.max(...levels), 3)
  const key   = STATUS_KEYS[maxLv]

  const colors = {
    good:   { bg: 'rgba(45,212,191,.07)',  border: 'rgba(45,212,191,.25)',  text: '#2dd4bf' },
    warn:   { bg: 'rgba(251,191,36,.07)',  border: 'rgba(251,191,36,.25)',  text: '#fbbf24' },
    danger: { bg: 'rgba(249,115,22,.07)',  border: 'rgba(249,115,22,.25)',  text: '#f97316' },
    crit:   { bg: 'rgba(244,63,94,.08)',   border: 'rgba(244,63,94,.35)',   text: '#f43f5e' },
  }
  const c = colors[key]

  return (
    <div style={{
      background: c.bg, border: `1px solid ${c.border}`,
      borderRadius: 12, padding: '12px 18px', marginBottom: 14,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      animation: key === 'crit' ? 'pulseGlow 1.2s infinite' : 'fadeUp .4s ease',
    }}>
      <div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 13, fontWeight: 600, color: c.text, letterSpacing: 1 }}>
          {STATUS_MSGS[maxLv]}
        </div>
        <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 3, fontFamily: 'var(--mono)' }}>
          status kualitas udara &amp; kondisi vital
        </div>
      </div>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)', textAlign: 'right' }}>
        {ts || '—'}
      </div>
    </div>
  )
}
