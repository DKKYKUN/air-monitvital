import { useState, useEffect, useRef, useCallback } from 'react'
import { SUPABASE_URL, HEADERS } from './config'

export function useSensorData() {
  const [latest, setLatest]     = useState(null)
  const [connState, setConn]    = useState('loading') // 'loading' | 'ok' | 'err'
  const histRef                  = useRef({})
  const [chartData, setChart]   = useState({})

  const fetchLatest = useCallback(async () => {
    try {
      const r = await fetch(SUPABASE_URL + '?order=id.desc&limit=1', { headers: HEADERS })
      if (!r.ok) throw new Error(r.status)
      const d = await r.json()
      if (!d?.length) return
      const row = d[0]
      setLatest(row)
      setConn('ok')

      const ts = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      const newChart = { ...histRef.current }
      Object.keys(row).forEach(k => {
        if (typeof row[k] !== 'number') return
        if (!newChart[k]) newChart[k] = { labels: [], data: [] }
        newChart[k].labels = [...newChart[k].labels, ts].slice(-30)
        newChart[k].data   = [...newChart[k].data, row[k]].slice(-30)
      })
      histRef.current = newChart
      setChart({ ...newChart })
    } catch {
      setConn('err')
    }
  }, [])

  useEffect(() => {
    fetchLatest()
    const id = setInterval(fetchLatest, 5000)
    return () => clearInterval(id)
  }, [fetchLatest])

  return { latest, connState, chartData }
}

export async function fetchHistory() {
  const r = await fetch(SUPABASE_URL + '?order=id.desc&limit=50', { headers: HEADERS })
  if (!r.ok) throw new Error(r.status)
  return r.json()
}
