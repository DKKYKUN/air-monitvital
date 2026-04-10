import React from 'react'
import { PARAMS } from '../config'
import SensorCard from '../components/SensorCard'
import StatusBanner from '../components/StatusBanner'

const GroupLabel = ({ children }) => (
  <div style={{
    fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: 2,
    color: 'var(--muted)', margin: '14px 0 8px',
    padding: '3px 8px', background: 'var(--bg2)',
    borderLeft: '2px solid var(--border2)', borderRadius: '0 4px 4px 0',
    display: 'inline-block',
  }}>
    {children}
  </div>
)

const CardGrid = ({ children }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))', gap: 8, marginBottom: 4 }}>
    {children}
  </div>
)

export default function DashboardPage({ latest, ts }) {
  const gas   = PARAMS.filter(p => p.group === 'gas')
  const env   = PARAMS.filter(p => p.group === 'env')
  const vital = PARAMS.filter(p => p.group === 'vital')

  return (
    <div style={{ padding: '14px 16px' }}>
      <StatusBanner latest={latest} ts={ts} />

      <GroupLabel>KUALITAS UDARA — GAS</GroupLabel>
      <CardGrid>
        {gas.map((p, i) => (
          <SensorCard key={p.key} param={p} value={latest?.[p.key]} delay={i * 0.04} />
        ))}
      </CardGrid>

      <GroupLabel>LINGKUNGAN</GroupLabel>
      <CardGrid>
        {env.map((p, i) => (
          <SensorCard key={p.key} param={p} value={latest?.[p.key]} delay={i * 0.04} />
        ))}
      </CardGrid>

      <GroupLabel>VITAL SIGNS — MAX30102</GroupLabel>
      <CardGrid>
        {vital.map((p, i) => (
          <SensorCard key={p.key} param={p} value={latest?.[p.key]} delay={i * 0.04} />
        ))}
      </CardGrid>

      <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)', textAlign: 'center', padding: '12px 0 4px', opacity: .5 }}>
        * Nilai gas adalah estimasi dari MQ-135 &nbsp;|&nbsp; Suhu tubuh dihapus dari sistem ini
      </div>
    </div>
  )
}
