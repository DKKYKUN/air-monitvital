export const SUPABASE_URL    = 'https://pbkrrhcsfpoeqmslplff.supabase.co/rest/v1/sensor'
export const SUPABASE_APIKEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBia3JyaGNzZnBvZXFtc2xwbGZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUzMDc5MjEsImV4cCI6MjA5MDg4MzkyMX0.6otiJ_d5eqB9H1hUSSFfsFH0ZGJHd-Q1IqFotOsNZl4'
export const HEADERS         = { 'apikey': SUPABASE_APIKEY, 'Authorization': 'Bearer ' + SUPABASE_APIKEY }

export const PARAMS = [
  { key: 'co2',         label: 'CO2',           unit: 'ppm', group: 'gas',   thresholds: [1000,1500,2000], labels: ['Baik','Waspada','Bahaya','Kritis'],          color: '#38bdf8' },
  { key: 'nh3',         label: 'NH3',           unit: 'ppm', group: 'gas',   thresholds: [25,50,100],      labels: ['Baik','Waspada','Bahaya','Kritis'],          color: '#c084fc' },
  { key: 'benzene',     label: 'Benzene',       unit: 'ppm', group: 'gas',   thresholds: [1,3,5],          labels: ['Baik','Waspada','Bahaya','Kritis'],          color: '#f472b6' },
  { key: 'alcohol',     label: 'Alcohol',       unit: 'ppm', group: 'gas',   thresholds: [100,300,800],    labels: ['Baik','Waspada','Bahaya','Kritis'],          color: '#fb923c' },
  { key: 'smoke',       label: 'Smoke',         unit: 'ppm', group: 'gas',   thresholds: [100,200,400],    labels: ['Baik','Waspada','Bahaya','Kritis'],          color: '#94a3b8' },
  { key: 'co',          label: 'CO',            unit: 'ppm', group: 'gas',   thresholds: [10,25,50],       labels: ['Baik','Waspada','Bahaya','Kritis'],          color: '#f87171' },
  { key: 'nox',         label: 'NOx',           unit: 'ppm', group: 'gas',   thresholds: [1,5,10],         labels: ['Baik','Waspada','Bahaya','Kritis'],          color: '#4ade80' },
  { key: 'so2',         label: 'SO2',           unit: 'ppm', group: 'gas',   thresholds: [1,5,10],         labels: ['Baik','Waspada','Bahaya','Kritis'],          color: '#facc15' },
  { key: 'temperature', label: 'Suhu Udara',    unit: '°C',  group: 'env',   thresholds: [20,26,35,40],    labels: ['Dingin','Nyaman','Hangat','Panas','Sgt Panas'], color: '#fb923c', isEnv: true },
  { key: 'humidity',    label: 'Kelembapan',    unit: '%',   group: 'env',   thresholds: [30,60,82],       labels: ['Kering','Ideal','Lembap','Sgt Lembap'],     color: '#22d3ee', isEnv: true },
  { key: 'heart_rate',  label: 'Detak Jantung', unit: 'bpm', group: 'vital', thresholds: [60,100,130],     labels: ['Rendah','Normal','Tinggi','Kritis'],         color: '#f43f5e', isVital: true },
  { key: 'spo2',        label: 'SpO2',          unit: '%',   group: 'vital', thresholds: [95,90,80],       labels: ['Normal','Waspada','Bahaya','Kritis'],        color: '#60a5fa', isVital: true, inverted: true },
]

export function getLevel(param, val) {
  if (val == null || val === 0) return -1
  if (param.inverted) {
    if (val >= param.thresholds[0]) return 0
    if (val >= param.thresholds[1]) return 1
    if (val >= param.thresholds[2]) return 2
    return 3
  }
  if (param.isEnv) {
    if (param.key === 'temperature') {
      if (val < 20) return 0; if (val <= 26) return 1; if (val < 35) return 2; if (val <= 40) return 3; return 4
    }
    if (param.key === 'humidity') {
      if (val < 30) return 0; if (val <= 60) return 1; if (val < 82) return 2; return 3
    }
  }
  if (param.isVital && param.key === 'heart_rate') {
    if (val < 60) return 0; if (val <= 100) return 1; if (val <= 130) return 2; return 3
  }
  const t = param.thresholds
  if (val < t[0]) return 0; if (val < t[1]) return 1; if (val < t[2]) return 2; return 3
}

export function getStatusClass(param, val) {
  const lv = getLevel(param, val)
  if (lv < 0) return 'muted'
  if (param.isEnv) return lv === 1 ? 'good' : (lv === 0 || lv === 2) ? 'warn' : 'danger'
  if (param.isVital && param.key === 'heart_rate') return lv === 1 ? 'good' : lv === 0 ? 'warn' : lv === 2 ? 'warn' : 'crit'
  return ['good','warn','danger','crit'][lv] || 'good'
}

export function getStatusLabel(param, val) {
  const lv = getLevel(param, val)
  if (lv < 0) return '—'
  return param.labels[lv] || '—'
}

export const STATUS_COLORS = { good: '#2dd4bf', warn: '#fbbf24', danger: '#f97316', crit: '#f43f5e', muted: '#3d5575' }
export const STATUS_MSGS   = ['UDARA & KONDISI NORMAL', 'PERLU PERHATIAN', 'BAHAYA — WASPADA!', 'KRITIS — SEGERA TINDAKAN!']
export const STATUS_KEYS   = ['good', 'warn', 'danger', 'crit']
export const HIST_LABELS   = ['NORMAL', 'WASPADA', 'BAHAYA', 'KRITIS']
