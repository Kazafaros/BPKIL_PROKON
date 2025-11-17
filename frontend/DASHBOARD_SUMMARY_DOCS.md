# 📊 DashboardSummary Component - Dokumentasi

## 🎯 Gambaran Umum

`DashboardSummary` adalah komponen React yang reusable untuk menampilkan kartu ringkasan data dengan:
- ✨ Mini chart real-time (sparkline)
- 🎨 Status indicator dengan warna dinamis
- 📈 Trend indicator (naik/turun)
- 🎭 Animasi smooth dengan Framer Motion
- 📱 Fully responsive design

## 📦 Komponen yang Disediakan

### 1. **DashboardSummary.jsx**
Komponen utama kartu ringkasan.

### 2. **MiniChart.jsx**
Komponen chart mini menggunakan Recharts LineChart.

---

## 🚀 Quick Start

### Import
```jsx
import DashboardSummary from '../components/DashboardSummary'
import { Droplet, AlertTriangle, MapPin, TrendingUp } from 'lucide-react'
```

### Penggunaan Dasar
```jsx
<DashboardSummary
  title="Kualitas Air Hari Ini"
  value={75}
  unit="WQI"
  description="Status kualitas air terkini"
  icon={Droplet}
  status="success"
  chartData={qualityChartData}
  trend="up"
  trendValue="+2.7%"
/>
```

---

## 📋 Props Reference

### **DashboardSummary Props**

| Prop | Type | Default | Deskripsi |
|------|------|---------|-----------|
| `title` | string | - | Judul kartu (required) |
| `value` | number/string | - | Nilai utama yang ditampilkan (required) |
| `description` | string | - | Deskripsi kecil di bawah |
| `icon` | ReactComponent | - | Icon dari lucide-react (required) |
| `unit` | string | `''` | Satuan nilai (contoh: "WQI", "mg/L", "%") |
| `status` | string | `'normal'` | Status: `'normal'` \| `'warning'` \| `'critical'` \| `'success'` |
| `chartData` | array | `[]` | Data untuk mini chart (format: `[{value: 10}, ...]`) |
| `bgGradient` | string | `'from-blue-50 to-cyan-50'` | Tailwind gradient classes |
| `iconColor` | string | `'text-blue-500'` | Warna icon |
| `chartColor` | string | `'#0077b6'` | Warna garis chart (hex) |
| `trend` | string | `null` | Tren: `'up'` \| `'down'` \| `null` |
| `trendValue` | string | `null` | Nilai trend (contoh: "+2.7%", "+5 points") |
| `onClick` | function | `null` | Callback saat card diklik |
| `className` | string | `''` | Class Tailwind tambahan |

### **MiniChart Props**

| Prop | Type | Default | Deskripsi |
|------|------|---------|-----------|
| `data` | array | `[]` | Data points untuk chart |
| `color` | string | `'#0077b6'` | Warna garis chart |
| `height` | number | `40` | Tinggi chart dalam pixel |

---

## 🎨 Status Colors

Setiap status memiliki styling unik:

```jsx
// 'normal' - Default (Blue)
bgGradient="from-blue-50 to-cyan-50"
iconColor="text-blue-600"
chartColor="#0077b6"

// 'warning' - Peringatan (Yellow/Orange)
bgGradient="from-yellow-50 to-orange-50"
iconColor="text-yellow-600"
chartColor="#f59e0b"

// 'critical' - Kritis (Red)
bgGradient="from-red-50 to-pink-50"
iconColor="text-red-600"
chartColor="#ef4444"

// 'success' - Baik (Green)
bgGradient="from-green-50 to-emerald-50"
iconColor="text-green-600"
chartColor="#06d6a0"
```

---

## 📊 Format Data Chart

### Mini Chart Data Format
```jsx
const chartData = [
  { day: 'Mon', value: 68 },
  { day: 'Tue', value: 71 },
  { day: 'Wed', value: 69 },
  { day: 'Thu', value: 73 },
  { day: 'Fri', value: 76 },
  { day: 'Sat', value: 74 },
  { day: 'Sun', value: 75 }
]

// Key penting: properti harus bernama 'value'
// Properti lain bisa untuk label/context
```

---

## 💡 Contoh Penggunaan Lengkap

### Contoh 1: Kartu Status Normal
```jsx
<DashboardSummary
  title="Dissolved Oxygen (DO)"
  value={6.2}
  unit="mg/L"
  description="Kadar oksigen terlarut"
  icon={Droplet}
  status="success"
  chartData={doData}
  bgGradient="from-green-50 to-emerald-50"
  iconColor="text-green-600"
  chartColor="#06d6a0"
  trend="up"
  trendValue="+0.3 mg/L"
/>
```

### Contoh 2: Kartu Status Kritis
```jsx
<DashboardSummary
  title="TSS (Total Suspended Solids)"
  value={85}
  unit="mg/L"
  description="Padatan tersuspensi total"
  icon={AlertTriangle}
  status="critical"
  chartData={tssData}
  bgGradient="from-red-50 to-pink-50"
  iconColor="text-red-600"
  chartColor="#ef4444"
  trend="up"
  trendValue="+12 mg/L"
  onClick={() => navigateToDashboard()}
/>
```

### Contoh 3: Kartu Tanpa Chart
```jsx
<DashboardSummary
  title="Total Monitoring Points"
  value={8}
  description="Lokasi pengamatan aktif"
  icon={MapPin}
  status="success"
  bgGradient="from-purple-50 to-pink-50"
  iconColor="text-purple-600"
  // No chartData prop = no chart displayed
/>
```

---

## 🎯 Use Cases

### 1. **Dashboard Monitoring**
Tampilkan ringkasan parameter air terkini dengan trend

### 2. **Alert Center**
Highlight parameter kritis dengan status warning/critical

### 3. **Performance Dashboard**
Track metrik key performance indicator dengan mini charts

### 4. **Mobile Dashboard**
Responsive grid (1 kolom mobile, 4 kolom desktop)

---

## 🎬 Animasi

Komponen menggunakan Framer Motion untuk:
- **Initial**: Fade in + slide up saat mount
- **Hover**: Scale up + shadow increase saat di-hover
- **Transition**: Smooth 300ms untuk semua perubahan

```jsx
// Initial animation
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5 }}

// Hover effect
whileHover={{ translateY: -8, boxShadow: '...' }}
```

---

## 📱 Responsive Behavior

```
Mobile (< 768px):   1 kolom
Tablet (768-1024px): 2 kolom
Desktop (> 1024px): 4 kolom
```

Grid configuration:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Cards */}
</div>
```

---

## 🛠️ Advanced Usage

### Dynamic Status Determination
```jsx
const getStatus = (value, thresholds) => {
  if (value <= thresholds.critical) return 'critical'
  if (value <= thresholds.warning) return 'warning'
  return 'success'
}

const status = getStatus(75, { critical: 50, warning: 60 })
```

### Real-time Data Update
```jsx
useEffect(() => {
  const interval = setInterval(async () => {
    const data = await fetchLatestData()
    setChartData(prev => [...prev.slice(1), { value: data }])
  }, 5000) // Update setiap 5 detik
  
  return () => clearInterval(interval)
}, [])
```

### Click Handler Integration
```jsx
const handleCardClick = (cardType) => {
  switch(cardType) {
    case 'water-quality':
      navigateToDashboard()
      break
    case 'critical-parameter':
      showDetailModal()
      break
    // ...
  }
}

<DashboardSummary
  // ... props
  onClick={() => handleCardClick('water-quality')}
/>
```

---

## 🎨 Customization

### Custom Gradient
```jsx
bgGradient="from-indigo-50 via-purple-50 to-pink-50"
```

### Custom Icon Color
```jsx
iconColor="text-indigo-700"
```

### Custom Chart Color
```jsx
chartColor="#6366f1" // Indigo
```

---

## ⚙️ Dependencies

- `react` - UI library
- `framer-motion` - Animasi
- `recharts` - Chart library
- `lucide-react` - Icons
- `tailwindcss` - Styling

---

## 📁 File Structure

```
src/
├── components/
│   ├── DashboardSummary.jsx  ← Main component
│   └── MiniChart.jsx         ← Mini chart component
├── pages/
│   └── DashboardRingkasan.jsx ← Contoh penggunaan
└── ...
```

---

## 🐛 Troubleshooting

### Q: Chart tidak muncul?
**A:** Pastikan `chartData` memiliki properti `value` dan array tidak kosong.

### Q: Status badge tidak terlihat?
**A:** Badge hanya muncul ketika `status !== 'normal'`.

### Q: Animasi tidak smooth?
**A:** Pastikan Framer Motion sudah ter-install: `npm install framer-motion`

### Q: Icons tidak muncul?
**A:** Pastikan menggunakan icon dari `lucide-react` dan sudah di-import dengan benar.

---

## 📚 Referensi

- Recharts: https://recharts.org/
- Framer Motion: https://www.framer.com/motion/
- Lucide Icons: https://lucide.dev/
- Tailwind CSS: https://tailwindcss.com/

---

**Status:** ✅ Production Ready
**Last Updated:** November 2025
**Version:** 1.0.0
