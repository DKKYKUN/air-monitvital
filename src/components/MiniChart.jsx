import React, { useEffect, useRef } from 'react'
import { Chart, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip } from 'chart.js'

Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip)

export default function MiniChart({ param, data }) {
  const ref    = useRef(null)
  const chart  = useRef(null)
  const labels = data?.labels || []
  const values = data?.data   || []
  const last   = values[values.length - 1]

  useEffect(() => {
    if (!ref.current) return
    if (chart.current) { chart.current.destroy() }
    chart.current = new Chart(ref.current, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          data: values,
          borderColor: param.color,
          backgroundColor: param.color + '15',
          borderWidth: 1.5,
          pointRadius: 0,
          fill: true,
          tension: 0.4,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 300 },
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: {
          x: { display: false },
          y: {
            grid: { color: 'rgba(255,255,255,.03)' },
            ticks: { color: '#3d5575', font: { size: 8, family: 'IBM Plex Mono' }, maxTicksLimit: 3 },
            border: { display: false },
          }
        }
      }
    })
    return () => chart.current?.destroy()
  }, [labels.length, values.length])

  useEffect(() => {
    if (!chart.current) return
    chart.current.data.labels             = labels
    chart.current.data.datasets[0].data  = values
    chart.current.update('none')
  }, [values])

  return (
    <div style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 10, padding: 12,
      transition: 'border-color .2s',
    }}
    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border2)'}
    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--muted)', letterSpacing: 1 }}>
          {param.label} ({param.unit})
        </span>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 600, color: param.color }}>
          {last != null ? (last % 1 === 0 ? last.toFixed(0) : last.toFixed(1)) : '—'}
        </span>
      </div>
      <div style={{ position: 'relative', height: 90 }}>
        <canvas ref={ref} role="img" aria-label={`${param.label} trend`} />
      </div>
    </div>
  )
}
