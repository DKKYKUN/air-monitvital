import React, { useEffect, useRef } from 'react'
import { getStatusClass, getStatusLabel, STATUS_COLORS } from '../config'

const STATUS_BG = {
  good:   'rgba(45,212,191,.08)',
  warn:   'rgba(251,191,36,.08)',
  danger: 'rgba(249,115,22,.08)',
  crit:   'rgba(244,63,94,.08)',
  muted:  'transparent',
}

export default function SensorCard({ param, value, delay = 0 }) {
  const sc    = getStatusClass(param, value)
  const label = getStatusLabel(param, value)
  const color = STATUS_COLORS[sc]
  const prevRef = useRef(value)
  const valRef  = useRef(null)

  useEffect(() => {
    if (prevRef.current !== value && valRef.current) {
      valRef.current.animate(
        [{ opacity: 0.3, transform: 'scale(.95)' }, { opacity: 1, transform: 'scale(1)' }],
        { duration: 280, easing: 'ease-out' }
      )
    }
    prevRef.current = value
  }, [value])

  const displayVal = value != null && value !== 0
    ? (value % 1 === 0 ? value.toFixed(0) : value.toFixed(1))
    : '—'

  return (
    <div style={{
      background: STATUS_BG[sc],
      border: `1px solid ${sc === 'muted' ? 'var(--border)' : color + '40'}`,
      borderRadius: 12,
      padding: '12px 14px',
      position: 'relative',
      overflow: 'hidden',
      animation: `fadeUp .4s ease ${delay}s both`,
      transition: 'border-color .3s, transform .2s',
      cursor: 'default',
    }}
    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0, width: 3,
        background: color,
        borderRadius: '3px 0 0 3px',
        animation: sc === 'crit' ? 'pulseGlow .8s infinite' : 'none',
      }} />

      <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)', letterSpacing: 1, marginBottom: 6 }}>
        {param.label}
      </div>

      <div ref={valRef} style={{ fontFamily: 'var(--mono)', fontSize: 22, fontWeight: 600, lineHeight: 1, color: sc !== 'muted' ? color : 'var(--text)' }}>
        {displayVal}
      </div>

      <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)', marginTop: 2 }}>
        {param.unit}
      </div>

      <div style={{
        display: 'inline-block', marginTop: 6,
        fontSize: 8, padding: '2px 7px', borderRadius: 20,
        fontFamily: 'var(--mono)', fontWeight: 500, letterSpacing: .5,
        background: sc !== 'muted' ? color + '20' : 'var(--bg3)',
        color: sc !== 'muted' ? color : 'var(--muted)',
      }}>
        {label}
      </div>
    </div>
  )
}
