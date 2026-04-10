import React, { useState, useEffect, useRef } from 'react'
import { useSensorData } from './hooks'
import { PARAMS, getLevel, STATUS_KEYS } from './config'
import DashboardPage from './pages/DashboardPage'
import ChartsPage    from './pages/ChartsPage'
import HistoryPage   from './pages/HistoryPage'
import ToastContainer, { triggerToast } from './components/Toast'

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    ;[880, 660].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain()
      o.connect(g); g.connect(ctx.destination)
      o.frequency.value = f; g.gain.value = .18
      o.start(ctx.currentTime + i * .25)
      g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + i * .25 + .22)
      o.stop(ctx.currentTime + i * .25 + .22)
    })
  } catch {}
}

export default function App() {
  const [tab, setTab]         = useState('dashboard')
  const { latest, connState, chartData } = useSensorData()
  const lastAlertRef          = useRef({ msg: '', time: 0 })

  const ts = latest?.created_at
    ? new Date(latest.created_at).toLocaleString('id-ID')
    : null

  useEffect(() => {
    if (!latest) return
    const nonEnv = PARAMS.filter(p => !p.isEnv)
    const levels = nonEnv.map(p => { const lv = getLevel(p, latest[p.key]); return lv < 0 ? 0 : lv })
    const maxLv  = Math.min(Math.max(...levels), 3)
    const msgs   = ['', 'PERLU PERHATIAN', 'BAHAYA — WASPADA!', 'KRITIS — SEGERA TINDAKAN!']
    const msg    = msgs[maxLv]

    if (maxLv >= 2 && msg) {
      const now = Date.now()
      if (msg !== lastAlertRef.current.msg || now - lastAlertRef.current.time > 15000) {
        lastAlertRef.current = { msg, time: now }
        triggerToast(msg, maxLv === 3 ? 'crit' : 'danger')
        if (maxLv === 3) beep()
      }
    }
  }, [latest])

  const CONN_STATES = {
    loading: { color: '#fbbf24', label: 'Menghubungkan', anim: 'pulseGlow 1s infinite' },
    ok:      { color: '#2dd4bf', label: 'Terhubung',     anim: 'none' },
    err:     { color: '#f43f5e', label: 'Terputus',      anim: 'none' },
  }
  const conn = CONN_STATES[connState]

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'charts',    label: 'Grafik' },
    { id: 'history',   label: 'History' },
  ]

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <nav style={{
        background: 'var(--bg2)', borderBottom: '1px solid var(--border)',
        padding: '0 16px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: 50,
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 13, fontWeight: 600, color: 'var(--accent)', letterSpacing: 1 }}>
          AIR<span style={{ color: '#3d5575', fontWeight: 400 }}>+</span>VITAL
          <span style={{ fontSize: 8, color: '#3d5575', marginLeft: 6, letterSpacing: 1 }}>MONITOR</span>
        </div>

        <div style={{ display: 'flex', gap: 2 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: '5px 12px', borderRadius: 6, fontSize: 11, fontWeight: 500,
              cursor: 'pointer', fontFamily: 'var(--sans)',
              background: tab === t.id ? 'var(--bg3)' : 'transparent',
              color:      tab === t.id ? 'var(--text)' : 'var(--muted)',
              border:     tab === t.id ? '1px solid var(--border)' : '1px solid transparent',
              transition: 'all .2s',
            }}>
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: conn.color, animation: conn.anim, display: 'inline-block' }} />
          <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--muted)' }}>{conn.label}</span>
        </div>
      </nav>

      {tab === 'dashboard' && <DashboardPage latest={latest} ts={ts} />}
      {tab === 'charts'    && <ChartsPage chartData={chartData} />}
      {tab === 'history'   && <HistoryPage />}

      <ToastContainer />
    </div>
  )
}
