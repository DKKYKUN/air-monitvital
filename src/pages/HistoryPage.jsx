import React, { useState, useEffect } from 'react'
import { fetchHistory } from '../hooks'
import { PARAMS, getLevel, STATUS_KEYS, HIST_LABELS } from '../config'

export default function HistoryPage() {
  const [rows, setRows]   = useState([])
  const [loading, setLoad] = useState(true)

  useEffect(() => {
    fetchHistory().then(d => { setRows(d); setLoad(false) }).catch(() => setLoad(false))
  }, [])

  const nonEnv = PARAMS.filter(p => !p.isEnv)

  const getRowStatus = row => {
    const lvs = nonEnv.map(p => { const lv = getLevel(p, row[p.key]); return lv < 0 ? 0 : lv })
    return Math.min(Math.max(...lvs), 3)
  }

  const thStyle = { padding: '7px 10px', textAlign: 'left', color: 'var(--muted)', borderBottom: '1px solid var(--border)', fontWeight: 400, whiteSpace: 'nowrap', fontSize: 9, letterSpacing: .5, fontFamily: 'var(--mono)' }
  const tdStyle = { padding: '6px 10px', whiteSpace: 'nowrap', fontSize: 10, fontFamily: 'var(--mono)' }
  const statusColors = { 0: '#2dd4bf', 1: '#fbbf24', 2: '#f97316', 3: '#f43f5e' }

  const f = (v, d = 1) => v != null ? (+v).toFixed(d) : '—'

  return (
    <div style={{ padding: '14px 16px' }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: 2, color: 'var(--muted)', marginBottom: 12, paddingLeft: 2 }}>
        LOG DATA — 50 TERAKHIR
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--muted)', fontFamily: 'var(--mono)', fontSize: 11 }}>
          Memuat data...
        </div>
      ) : (
        <div style={{ overflowX: 'auto', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={thStyle}>#</th>
                <th style={thStyle}>Waktu</th>
                <th style={thStyle}>CO2</th>
                <th style={thStyle}>NH3</th>
                <th style={thStyle}>Benz</th>
                <th style={thStyle}>Alc</th>
                <th style={thStyle}>Smoke</th>
                <th style={thStyle}>CO</th>
                <th style={thStyle}>NOx</th>
                <th style={thStyle}>SO2</th>
                <th style={thStyle}>Suhu</th>
                <th style={thStyle}>Lembap</th>
                <th style={thStyle}>HR</th>
                <th style={thStyle}>SpO2</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => {
                const sl = getRowStatus(row)
                const sc = statusColors[sl]
                const ts = row.created_at ? new Date(row.created_at).toLocaleString('id-ID') : '—'
                return (
                  <tr key={row.id || i} style={{ borderBottom: '1px solid rgba(26,45,72,.4)', transition: 'background .15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ ...tdStyle, color: 'var(--muted)' }}>{i + 1}</td>
                    <td style={tdStyle}>{ts}</td>
                    <td style={tdStyle}>{f(row.co2)}</td>
                    <td style={tdStyle}>{f(row.nh3)}</td>
                    <td style={tdStyle}>{f(row.benzene, 2)}</td>
                    <td style={tdStyle}>{f(row.alcohol)}</td>
                    <td style={tdStyle}>{f(row.smoke)}</td>
                    <td style={tdStyle}>{f(row.co)}</td>
                    <td style={tdStyle}>{f(row.nox)}</td>
                    <td style={tdStyle}>{f(row.so2)}</td>
                    <td style={tdStyle}>{f(row.temperature)}</td>
                    <td style={tdStyle}>{f(row.humidity)}</td>
                    <td style={tdStyle}>{f(row.heart_rate, 0)}</td>
                    <td style={tdStyle}>{f(row.spo2, 0)}</td>
                    <td style={tdStyle}>
                      <span style={{ background: sc + '20', color: sc, fontSize: 8, padding: '2px 7px', borderRadius: 20, fontFamily: 'var(--mono)', fontWeight: 500 }}>
                        {HIST_LABELS[sl]}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
