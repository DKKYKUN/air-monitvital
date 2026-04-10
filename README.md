# Air + Vital Monitor — React + Vite

Dashboard real-time untuk ESP32 Air Quality + Vital Signs Monitor.

## Stack
- React 18
- Vite 5
- Chart.js + react-chartjs-2
- Supabase REST API

## Cara Jalankan Lokal

```bash
npm install
npm run dev
```

Buka http://localhost:5173

## Cara Deploy ke Vercel

### Metode 1 — Via GitHub (Rekomendasi)
1. Push folder ini ke GitHub repository
2. Buka https://vercel.com/new
3. Import repository dari GitHub
4. Vercel otomatis deteksi Vite → klik Deploy
5. Selesai!

### Metode 2 — Via Vercel CLI
```bash
npm install -g vercel
vercel
```

### Metode 3 — Drag & Drop
1. Jalankan `npm run build` → folder `dist/` terbentuk
2. Buka https://vercel.com/new
3. Drag folder `dist/` ke halaman Vercel
4. Deploy

## Struktur File

```
src/
├── App.jsx              ← Root component, routing tab
├── main.jsx             ← Entry point
├── index.css            ← Global styles & CSS variables
├── config.js            ← Supabase config, parameter definitions
├── hooks.js             ← Custom hooks (fetch data)
├── components/
│   ├── SensorCard.jsx   ← Kartu parameter real-time
│   ├── MiniChart.jsx    ← Grafik mini per parameter
│   ├── StatusBanner.jsx ← Banner status keseluruhan
│   └── Toast.jsx        ← Notifikasi popup
└── pages/
    ├── DashboardPage.jsx ← Halaman utama
    ├── ChartsPage.jsx    ← Halaman grafik
    └── HistoryPage.jsx   ← Halaman log data
```

## Konfigurasi Supabase
Edit `src/config.js`:
```js
export const SUPABASE_URL    = 'https://YOUR_PROJECT.supabase.co/rest/v1/sensor'
export const SUPABASE_APIKEY = 'YOUR_ANON_KEY'
```

## Kolom Tabel Supabase yang Dibutuhkan
```sql
id, created_at, co2, nh3, benzene, alcohol, smoke, co, nox, so2,
temperature, humidity, heart_rate, spo2
```
(body_temp sudah dihapus dari sistem ini)
