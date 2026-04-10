import React from 'react'
import { PARAMS } from '../config'
import MiniChart from '../components/MiniChart'

export default function ChartsPage({ chartData }) {
  return (
    <div style={{ padding: '14px 16px' }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: 2, color: 'var(--muted)', marginBottom: 12, paddingLeft: 2 }}>
        GRAFIK REAL-TIME — 30 DATA TERAKHIR
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(255px, 1fr))', gap: 10 }}>
        {PARAMS.map((p, i) => (
          <div key={p.key} style={{ animation: `fadeUp .4s ease ${i * 0.04}s both` }}>
            <MiniChart param={p} data={chartData[p.key]} />
          </div>
        ))}
      </div>
    </div>
  )
}
