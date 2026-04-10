import React, { useState, useEffect, useCallback } from 'react'

let addToastFn = null
export function triggerToast(msg, type) {
  addToastFn?.(msg, type)
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    addToastFn = (msg, type) => {
      const id = Date.now()
      setToasts(p => [...p.slice(-3), { id, msg, type }])
      setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 5000)
    }
    return () => { addToastFn = null }
  }, [])

  if (!toasts.length) return null

  return (
    <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8, pointerEvents: 'none' }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: 'var(--bg3)',
          borderLeft: `3px solid ${t.type === 'crit' ? '#f43f5e' : '#f97316'}`,
          border: `1px solid ${t.type === 'crit' ? 'rgba(244,63,94,.3)' : 'rgba(249,115,22,.3)'}`,
          borderRadius: 8, padding: '9px 14px',
          fontSize: 11, fontFamily: 'var(--mono)',
          minWidth: 210, color: 'var(--text)',
          animation: 'slideRight .3s ease',
          display: 'flex', alignItems: 'center', gap: 8,
          pointerEvents: 'auto',
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%', flexShrink: 0,
            background: t.type === 'crit' ? '#f43f5e' : '#f97316',
            animation: 'pulseGlow .8s infinite',
          }} />
          {t.msg}
        </div>
      ))}
    </div>
  )
}
