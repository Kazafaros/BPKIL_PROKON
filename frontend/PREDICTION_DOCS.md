# Dokumentasi Halaman Prediksi & Komponen-Komponen Terkait

## 📋 Ringkasan

Halaman Prediksi dirancang untuk memungkinkan pengguna membuat prediksi parameter kualitas air untuk tahun tertentu (2025-2030) menggunakan model machine learning berbasis data historis.

---

## 🎯 Fitur Utama

### 1. **Form Konfigurasi Prediksi**
- **Dropdown Parameter**: Pilih dari 4 parameter (pH, DO, BOD, Salinitas)
- **Dropdown Tahun**: Pilih tahun prediksi dari 2025-2030
- **Tombol Generate**: Mengeksekusi model prediksi
- **Animasi Loading**: Spinner dengan status "Memproses..."

### 2. **Kartu Hasil Prediksi (PredictionCard Component)**
- Menampilkan nilai prediksi dengan unit
- Confidence Interval (95%) dengan range
- Indikator Tren (📈 Naik / 📉 Turun)
- Confidence Level Progress Bar
- Animasi entrance dan hover effects
- Warna gradient berdasarkan tren (hijau/merah)

### 3. **Grafik Tren Interaktif (FutureTrendChart Component)**
- **Area Shading**: Menunjukkan confidence interval
- **Garis Historis**: Biru solid untuk data historis
- **Garis Prediksi**: Orange dashed untuk area ramalan
- **Reference Line**: Penanda titik transisi data-prediksi
- **Custom Tooltip**: Menampilkan detail interaktif
- **Info Cards**: Statistik jumlah tahun historis/prediksi

### 4. **Info Cards**
- Model Akurat (Blue)
- Interval Kepercayaan (Purple)
- Tren Visualisasi (Green)

---

## 📁 Struktur File

```
frontend/src/
├── components/
│   ├── PredictionCard.jsx       ← Komponen kartu hasil prediksi
│   └── FutureTrendChart.jsx     ← Komponen grafik tren dengan shading
└── pages/
    └── Prediksi.jsx             ← Halaman utama prediksi
```

---

## 🔧 Komponen Terperinci

### **PredictionCard.jsx**

```jsx
<PredictionCard
  parameter="Oksigen Terlarut (DO)"
  year={2025}
  value={6.2}
  confidenceInterval={[5.4, 7.0]}
  trend={-0.5}          // Negative = turun, Positive = naik
  confidence={85}       // 0-100
  unit="mg/L"
/>
```

**Props:**
| Props | Type | Deskripsi |
|-------|------|-----------|
| `parameter` | string | Nama parameter yang diprediksi |
| `year` | number | Tahun prediksi |
| `value` | number | Nilai prediksi utama |
| `confidenceInterval` | [number, number] | Range lower dan upper (95%) |
| `trend` | number | Persentase tren (pos/neg) |
| `confidence` | number | Level kepercayaan model (%) |
| `unit` | string | Unit satuan parameter |

**Fitur:**
- ✅ Animasi entrance dengan scale + fade
- ✅ Hover effect dengan translasi Y
- ✅ Gradient bar berdasarkan tren
- ✅ Progress bar untuk confidence level
- ✅ Indikator tren dengan icon dinamis

---

### **FutureTrendChart.jsx**

```jsx
<FutureTrendChart
  data={chartData}
  parameter="Salinitas"
  unit="‰"
  showConfidenceInterval={true}
/>
```

**Props:**
| Props | Type | Deskripsi |
|-------|------|-----------|
| `data` | array | Array objek dengan struktur: `{tahun, nilai, upper, lower, isForecast}` |
| `parameter` | string | Nama parameter untuk judul chart |
| `unit` | string | Unit satuan |
| `showConfidenceInterval` | boolean | Tampilkan area shading CI |

**Fitur:**
- ✅ Garis Historis (biru solid)
- ✅ Garis Prediksi (orange dashed)
- ✅ Area Shading dengan Gradient
- ✅ Reference Line di titik transisi
- ✅ Custom Tooltip dengan detail
- ✅ Info Cards dengan statistik
- ✅ Responsive container

---

### **Prediksi.jsx (Page)**

**State Management:**
```javascript
const [selectedParameter, setSelectedParameter] = useState('pH')
const [selectedYear, setSelectedYear] = useState(2025)
const [isSubmitting, setIsSubmitting] = useState(false)
const [predictions, setPredictions] = useState(null)
const [chartData, setChartData] = useState([])
const [submitted, setSubmitted] = useState(false)
```

**Parameters yang Didukung:**
```javascript
const parameters = [
  { id: 'pH', name: 'pH', unit: '', description: 'Tingkat keasaman air' },
  { id: 'DO', name: 'Oksigen Terlarut (DO)', unit: 'mg/L', ... },
  { id: 'BOD', name: 'BOD', unit: 'mg/L', ... },
  { id: 'Salinitas', name: 'Salinitas', unit: '‰', ... },
]
```

**Tahun Prediksi:**
- Range: 2025-2030 (6 tahun)
- Dinamis berdasarkan `new Date().getFullYear()`

---

## 🎨 Styling & Animasi

### **Tailwind Classes:**
- Gradient backgrounds: `from-ocean to-blue-600`
- Color schemes: `blue-50`, `orange-50`, `green-50`, `red-50`, `purple-50`
- Responsive grid: `grid-cols-1 md:grid-cols-3`
- Shadows & borders untuk depth

### **Framer Motion:**
```javascript
// Entrance animation untuk PredictionCard
initial={{ opacity: 0, scale: 0.95, y: 20 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
transition={{ duration: 0.4 }}

// Hover effect
whileHover={{ y: -5, transition: { duration: 0.2 } }}

// Loading spinner
animate={{ width: `${confidence}%` }}
transition={{ delay: 0.3, duration: 0.6 }}
```

---

## 🔄 Data Flow

### **User Interaction:**
1. User memilih parameter (dropdown 1)
2. User memilih tahun (dropdown 2)
3. User klik "Generate Prediksi"
4. ↓
5. `handleGeneratePrediksi()` dipanggil
6. ↓
7. `generateMockPrediction()` generate data:
   - Historical data (5 tahun terakhir)
   - Forecast data (hingga tahun target)
   - Calculation: trend + variance
8. ↓
9. State update: `setPredictions()`, `setChartData()`, `setSubmitted(true)`
10. ↓
11. UI render `<PredictionCard />` + `<FutureTrendChart />`

---

## 📊 Data Structure

### **Chart Data Format:**
```javascript
{
  tahun: 2023,
  nilai: 6.5,
  isForecast: false,
  upper: null,      // Hanya untuk forecast
  lower: null       // Hanya untuk forecast
}
```

### **Prediction Result Format:**
```javascript
{
  parameter: "Oksigen Terlarut (DO)",
  year: 2025,
  value: 6.2,
  confidenceInterval: [5.4, 7.0],
  trend: 0.5,
  confidence: 85,
  unit: "mg/L",
  chartData: [ /* array */ ]
}
```

---

## 🎯 Use Cases

### **Scenario 1: Quick Prediction**
1. Manager ingin tahu prediksi DO untuk 2025
2. Select "Oksigen Terlarut (DO)" → Select "2025" → Click "Generate"
3. Melihat hasil + chart interaktif dalam 1.2 detik

### **Scenario 2: Trend Analysis**
1. Analyst ingin analisis tren 5 tahun ke depan
2. Select parameter → Select "2030" → Generate
3. Melihat historis + forecast dengan confidence interval

### **Scenario 3: Decision Making**
1. Administrator perlu data untuk strategic planning
2. Generate multiple predictions (berbagai parameter/tahun)
3. Bandingkan tren dan confidence levels

---

## 🚀 Performance

- **Loading Time**: ~1.2s (simulated API)
- **Animation Duration**: 0.3-0.6s smooth transitions
- **Chart Render**: <500ms dengan ComposedChart
- **State Updates**: Optimized dengan dependency arrays

---

## ⚙️ Integrasi dengan Backend (Future)

Saat ini menggunakan mock data. Untuk integrasi real API:

```javascript
// Replace generateMockPrediction dengan API call:
const result = await api.predictWaterQuality({
  parameter: selectedParameter,
  year: selectedYear,
  location: 'Pantai Palm Cibeureum'
})
```

---

## 📱 Responsive Design

- ✅ Mobile: 1 column form
- ✅ Tablet: 3 columns form + stacked charts
- ✅ Desktop: Full width dengan optimal spacing
- ✅ Chart: Auto-scales dengan ResponsiveContainer

---

## 🔗 Dependencies

```json
{
  "framer-motion": "^10.x",
  "recharts": "^2.x",
  "lucide-react": "^0.x",
  "tailwindcss": "^3.4"
}
```

---

## 💡 Tips Pengembangan

1. **Mock Data**: Saat ini menggunakan `Math.random()` untuk variance
2. **Confidence Interval**: Fixed ±0.8 range - bisa disesuaikan
3. **Trend Calculation**: Berbasis yearDiff × trend factor
4. **Animation Delays**: Staggered dengan transition delay 0.1-0.25s
5. **Chart Responsiveness**: MinWidth 400px untuk optimal render

---

## 🐛 Troubleshooting

| Issue | Solusi |
|-------|--------|
| Chart tidak muncul | Check data format, pastikan `tahun` ada di setiap item |
| Animasi lag | Reduce transition duration atau disable di perangkat low-end |
| Dropdown tidak update | Verify `value` dan `onChange` handler properly connected |
| Confidence bar tidak animate | Check Recharts library version compatibility |

---

## 📝 Changelog

- **v1.0.0** - Initial release
  - ✅ 4 parameters (pH, DO, BOD, Salinitas)
  - ✅ Year range 2025-2030
  - ✅ PredictionCard component
  - ✅ FutureTrendChart dengan area shading
  - ✅ Mock data generation
  - ✅ Framer Motion animations
  - ✅ Responsive design

---

**Created:** November 17, 2025  
**Last Updated:** November 17, 2025  
**Maintained By:** Development Team
