# 📹 PREDIKSI HALAMAN - QUICK START GUIDE

## 🚀 Mulai Menggunakan dalam 2 Menit

### Step 1: Buka Halaman Prediksi
```
URL: http://localhost:5174/prediksi
Atau klik menu "Prediksi" di navbar
```

---

## 💡 Tutorial Penggunaan

### Tutorial 1: Prediksi DO (Dissolved Oxygen) untuk 2025

**Step-by-Step:**
```
1. Halaman terbuka dengan form kosong
   └─ Lihat: "Siap untuk Membuat Prediksi?"

2. Dropdown #1: Pilih Parameter
   └─ Klik: "📊 Pilih Parameter" dropdown
   └─ Select: "Oksigen Terlarut (DO)" (mg/L)
   └─ Info: "Kadar oksigen terlarut"

3. Dropdown #2: Pilih Tahun
   └─ Klik: "📅 Tahun Prediksi" dropdown
   └─ Select: "2025"
   └─ Info: "Jangkauan prediksi: 2025-2030"

4. Klik Button: "Generate Prediksi"
   └─ Lihat: Loading spinner + "Memproses..."
   └─ Tunggu: ~1.2 detik (simulated processing)

5. Hasil Muncul:
   
   a) PredictionCard (animated entrance):
      ┌─────────────────────────────┐
      │ Oksigen Terlarut (DO)  📈   │
      │ Prediksi Tahun 2025         │
      ├─────────────────────────────┤
      │ NILAI: 6.20 mg/L            │
      │ [■■■■■■░░] Gradient Bar     │
      │                             │
      │ Interval Kepercayaan:       │
      │ 5.40 — 7.00 mg/L            │
      │                             │
      │ Confidence: [████████░] 85% │
      │                             │
      │ 📈 Tren Meningkat (+0.50%)   │
      └─────────────────────────────┘
   
   b) FutureTrendChart (grafik interaktif):
      
      TREN PREDIKSI: Oksigen Terlarut (DO)
      ─────────────────────────────────────
      
      8 │     ●
        │    / \
      6 │   ●   \  ╱─●──●
        │        ╱╱    (shading area)
      4 │   ●───     ←→ 95% confidence
        │
        └─────────────────────────────────
          2020 2023 2024 2025 2026 2027 2030
          
          Garis Biru: Data Historis
          Garis Orange Putus-Putus: Prediksi
          Area Shading Biru: Confidence Interval
   
   c) Info Cards:
      ┌─────────────┬─────────────┬─────────────┐
      │✓ Model      │✓ Interval   │✓ Visualisasi│
      │  Akurat     │  Kepercayaan│  Tren       │
      └─────────────┴─────────────┴─────────────┘

6. Interaksi Chart:
   └─ Hover di titik data → tooltip muncul
   └─ Hover di shading → highlight area
   └─ Legend clickable → show/hide data

7. Ubah Parameter & Regenerate:
   └─ Ubah dropdown parameter ke "Salinitas"
   └─ Ubah tahun ke "2028"
   └─ Klik "Generate Prediksi" lagi
   └─ Hasil baru muncul dengan animasi
```

---

### Tutorial 2: Analisis Tren Multi-Year

**Scenario:** Analyst ingin lihat prediksi 5 tahun ke depan
```
1. Select Parameter: "Salinitas"
2. Select Year: "2030" (maksimal)
3. Click "Generate Prediksi"
4. Lihat Chart:
   
   TREN PREDIKSI: Salinitas
   ────────────────────────────────
   
   5 thn Data Historis + 6 thn Prediksi = 11 thn total
   
   Chart menampilkan:
   • Garis biru solid: 2020-2024 (historis)
   • Garis orange putus: 2025-2030 (prediksi)
   • Shading area: 95% confidence interval
   • Reference line: Titik transisi 2024→2025
   
5. Interpret Hasil:
   • Jika 📈 tren naik & confidence 85%+ → reliable
   • Lihat range confidence (upper-lower bounds)
   • Compare dengan parameter lain
   
6. Export/Save (future):
   • Hover button export (belum ada)
   • Nanti ada opsi untuk download PDF/Excel
```

---

## 🎯 Common Use Cases

### Use Case 1: Executive Dashboard
**Goal:** Lihat status kualitas air hari ini + prediksi tahun depan
```
Workflow:
1. Buka halaman Prediksi
2. Generate prediction untuk DO (2025)
3. Lihat card hasil + confidence level
4. Lapor ke stakeholder: "DO akan naik 0.5% tahun depan, 85% confident"
Time: <2 menit
```

### Use Case 2: Scientific Analysis
**Goal:** Analyze detailed trends & confidence intervals
```
Workflow:
1. Select "pH"
2. Generate untuk 2030 (max range)
3. Study chart:
   - Compare historical vs forecast
   - Examine confidence shading
   - Note turning points
4. Repeat dengan parameter lain
5. Compare results
Time: 5-10 menit
```

### Use Case 3: Decision Support
**Goal:** Support strategic planning dengan data-driven predictions
```
Workflow:
1. Generate predictions untuk semua 4 parameters
   - pH (2025)
   - DO (2025)
   - BOD (2025)
   - Salinitas (2025)
2. Collect confidence levels & trends
3. Identify risks (parameter dengan high variance)
4. Plan interventions
Time: 10-15 menit
```

---

## 🎨 UI Elements Explanation

### Form Section
```
┌─ Konfigurasi Prediksi ─────────────────────┐
│                                            │
│ 📊 Pilih Parameter          [Dropdown ▼]   │
│    Tingkat keasiman air                    │
│                                            │
│ 📅 Tahun Prediksi           [Dropdown ▼]   │
│    Jangkauan prediksi: 2025-2030           │
│                                            │
│ ⚡ [Generate Prediksi]                     │
│    (gradient button, loading spinner)      │
│                                            │
└────────────────────────────────────────────┘
```

### Result Section - PredictionCard
```
┌─ Hasil Prediksi ──────────────────────────┐
│                                           │
│ Parameter Name | Tahun | Trend Icon      │
│ ────────────────────────────────────────   │
│                                           │
│ NILAI: 6.20 mg/L (3x lebih besar)        │
│                                           │
│ [Gradient Bar - warna sesuai tren]        │
│                                           │
│ Confidence Interval (95%):                │
│ 5.40 — 7.00 mg/L                         │
│                                           │
│ [Progress Bar]                            │
│ Confidence: 85%                           │
│                                           │
│ [Colored Box]                             │
│ 📈 Tren Meningkat (+0.50%)                │
│                                           │
└────────────────────────────────────────────┘
```

### Result Section - Chart
```
┌─ Tren Prediksi Parameter ──────────────┐
│                                        │
│ Garis solid biru = Data historis       │
│ Garis orange putus = Area ramalan      │
│ Area shading = 95% confidence interval │
│                                        │
│ ┌──────────────────────────────────┐  │
│ │     ●  ← Historis                │  │
│ │    ╱ ╲                            │  │
│ │   ●   ╲  ╱─ ────●───●            │  │
│ │        ╱  ╱ (shading)             │  │
│ │   ●──╱    ← Referensi line        │  │
│ │        ┊┊┊┊┊ ← Forecast          │  │
│ │                                   │  │
│ │ 2020   2024 2025   2027  2030     │  │
│ │        ↑Transition point           │  │
│ └──────────────────────────────────┘  │
│                                        │
│ [Data Historis: 5 tahun]              │
│ [Prediksi: 6 tahun]                   │
│ [Total: 11 tahun]                     │
│                                        │
└────────────────────────────────────────┘
```

### Info Cards
```
┌─ Model Akurat ──────┬─ Interval ─────┬─ Visualisasi ──┐
│                    │                │                │
│ ✓ Regresi linear  │ ✓ 95% range    │ ✓ Interactive  │
│   dari 5 thn data │   confidence   │   chart dengan │
│                    │   interval     │   area shading │
│                    │                │                │
└─────────────────────┴────────────────┴────────────────┘
```

---

## ⌨️ Keyboard Shortcuts (Future)

```
(Currently not implemented, planned for future)

Enter       - Generate prediksi
Esc         - Close dropdown
Arrow Up/Down - Navigate dropdown
```

---

## 🎮 Interactive Features

### Hover Effects:
```
PredictionCard:
  └─ Move up slightly (Y: -5px)
  └─ Shadow increase
  └─ Border glow (subtle)

Chart Points:
  └─ Tooltip appears
  └─ Point highlight
  └─ Show exact values

Buttons:
  └─ Background lighten
  └─ Shadow increase
```

### Animations:
```
Page Load:
  └─ Page fade in + slide up (0.6s)

Form Elements:
  └─ Staggered entrance (0.15s, 0.2s, 0.25s)
  └─ Smooth transitions on change

PredictionCard:
  └─ Scale entrance (0.95 → 1.0)
  └─ Fade + slide entrance (0.4s)
  └─ Hover Y translation (0.2s)

Progress Bar:
  └─ Width animate from 0 to final (0.6s)
  └─ Delay 0.3s sebelum start

Chart:
  └─ Line stroke animate
  └─ Area fill animate
  └─ Tooltip fade in on hover
```

---

## 🔍 Reading the Chart

### Chart Components:
```
Historical Data (Blue Solid Line):
- Actual measured values from past 5 years
- Represents real data points
- More trustworthy (historical accuracy)

Forecast Data (Orange Dashed Line):
- Predicted values for future years
- Based on trend analysis
- Less certain than historical

Confidence Interval (Blue Shading):
- Range of possible values (95% confidence)
- Shows uncertainty in prediction
- Wider shading = more uncertainty
- Narrower shading = more confident

Reference Line:
- Marks transition point (last historical → first forecast)
- Usually at year 2024→2025
- Helps understand data-to-prediction boundary
```

### Chart Interpretation:
```
Example 1: Narrow Shading
  ───●───●───  
       ╱  ╱  ← Close together
      ╱  ╱
  ─────────
  → HIGH confidence (85%+)
  → Safe to use for planning

Example 2: Wide Shading
  ───●     ●───  
       ╱╲  ╱╲   ← Far apart
      ╱  ╱  ╲
  ─────────────
  → LOW confidence
  → Need more data collection

Example 3: Tren Turun
  ●─────
   ╲ ╱
    ╲╱ ↓
  ────●──●
  → Downward trend
  → Values decreasing over time

Example 4: Tren Naik
  ↑
  ┌─●──●
   ╱
  ●───
  → Upward trend
  → Values increasing over time
```

---

## 🐛 Troubleshooting

### Problem: Chart tidak muncul
**Solution:**
1. Refresh halaman (Ctrl+R)
2. Check console (F12) untuk errors
3. Verify data format (chartData harus punya tahun & nilai)

### Problem: Dropdown tidak bisa dipilih
**Solution:**
1. Pastikan generate belum running
2. Cek kembali state (use React DevTools)
3. Restart aplikasi jika perlu

### Problem: Button tidak responsive
**Solution:**
1. Check console untuk JavaScript errors
2. Verify handleGeneratePrediksi function
3. Make sure state updated correctly

### Problem: Animasi jadi jittery
**Solution:**
1. Disable browser extensions (blocking animations)
2. Check GPU acceleration (Settings → Advanced)
3. Reduce animation duration temporary

---

## 📱 Mobile Usage

### On Mobile:
```
1. Layout stacks vertically (1 column)
2. Dropdown lebih lebar (full width)
3. Chart auto-scales ke ukuran screen
4. Touch-friendly tap targets (48px minimum)

Recommended:
- Use landscape orientation untuk chart yang lebih besar
- Horizontal scroll jika diperlukan
- Tap untuk close dropdown (tap outside)
```

---

## 🔗 Integration Points

### Next Steps (Backend Integration):
```javascript
// Current: Mock data
const result = generateMockPrediction()

// Future: Real API
const result = await api.predictWaterQuality({
  parameter: selectedParameter,
  year: selectedYear,
  location: 'Pantai Palm Cibeureum'
})

// Expected response:
{
  parameter: "DO",
  year: 2025,
  value: 6.2,
  confidenceInterval: [5.4, 7.0],
  trend: 0.5,
  confidence: 85,
  unit: "mg/L",
  chartData: [...]
}
```

---

## 💾 Export Features (Planned)

```
(Future implementations)

1. Export Chart as PNG
   └─ Right-click → "Save image"

2. Export Data as CSV
   └─ Button "Download CSV"
   └─ Includes: tahun, nilai, upper, lower, isForecast

3. Export Report as PDF
   └─ Button "Generate PDF"
   └─ Includes: Card, Chart, Metadata

4. Share Results
   └─ Copy shareable link
   └─ Email report to team
```

---

## 📚 Learn More

**Documentation:**
- `PREDICTION_DOCS.md` - Technical details
- `PREDIKSI_IMPLEMENTATION.md` - Implementation notes
- Component files - JSDoc comments

**Related Pages:**
- Dashboard (`/dashboard`) - Overall monitoring
- Monitoring (`/monitoring`) - Real-time data
- Home (`/`) - Introduction

---

## 🎉 You're Ready!

Sekarang Anda sudah tahu cara menggunakan halaman Prediksi!

**Quick Recap:**
1. Pilih parameter (pH, DO, BOD, Salinitas)
2. Pilih tahun (2025-2030)
3. Klik "Generate Prediksi"
4. Lihat hasil + chart + tren
5. Interpret confidence interval
6. Make data-driven decisions 🚀

---

**Happy Predicting! 🔮📊**
