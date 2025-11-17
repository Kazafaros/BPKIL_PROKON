# Setup BPKIL WaterInsight - Backend & Frontend

## Framework yang Digunakan

### Frontend
- **React 18** dengan **Vite**
- **TailwindCSS** untuk styling
- **Recharts** untuk charts
- **React Leaflet** untuk peta
- **Framer Motion** untuk animasi

### Backend
- **Express.js** (Node.js)
- RESTful API
- CORS enabled untuk frontend

## Instalasi & Menjalankan

### 1. Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### 2. Menjalankan Backend

```bash
cd backend
npm run dev
```

Backend akan berjalan di `http://localhost:5000`

### 3. Menjalankan Frontend

Di terminal baru:
```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:3000` (atau port yang ditentukan Vite)

## Struktur Data dari Notebook

Berdasarkan notebook `Bismillah_Fix_Prokon-Copy1.ipynb`:

### Parameter Kualitas Air:
1. **Salinitas** (‰) - Weight: 0.15
2. **Kecerahan** (m) - Weight: 0.15
3. **DO** - Dissolved Oxygen (mg/L) - Weight: 0.20
4. **TSS** - Total Suspended Solids (mg/L) - Weight: 0.20
5. **Amonia** (mg/L NH3-N) - Weight: 0.15
6. **Ortofosfat** (mg/L) - Weight: 0.15

### Perhitungan WQI (Water Quality Index):
```
WQI = Σ(Skor_Mutu × Weight)
```

### Kategori Mutu Air:
- **Sangat Baik**: WQI ≥ 90
- **Baik**: WQI ≥ 75
- **Sedang**: WQI ≥ 60
- **Buruk**: WQI ≥ 25
- **Sangat Buruk**: WQI < 25

### Model Prediksi:
Menggunakan **Linear Regression** dengan koefisien:
- Salinitas: -0.176144
- Kecerahan: -0.185085
- DO: 1.927017
- TSS: -0.306889
- Amonia: 0.405462
- Ortofosfat: 0.000046
- Intercept: 90.71

## API Endpoints

### 1. Health Check
```
GET /api/health
```

### 2. Calculate WQI
```
POST /api/calculate-wqi
Body: {
  "parameters": {
    "Salinitas": { "nilai": 32.0, "nilaiOptimal": 34.0 },
    "Kecerahan": { "nilai": 0.25, "nilaiOptimal": 5.0 },
    "DO": { "nilai": 6.96, "nilaiOptimal": 5.0 },
    "TSS": { "nilai": 40.67, "nilaiOptimal": 20.0 },
    "Amonia": { "nilai": 0.101, "nilaiOptimal": 0.3 },
    "Ortofosfat": { "nilai": 0.0, "nilaiOptimal": 0.015 }
  }
}
```

### 3. Predict WQI
```
POST /api/predict
Body: {
  "historicalData": {
    "Salinitas": { "values": [32, 33, 31], "trend": 0.5 },
    "DO": { "values": [6.5, 6.8, 7.0], "trend": 0.15 }
  },
  "years": [2026, 2027, 2028, 2029, 2030]
}
```

### 4. Get Data
```
GET /api/data?lokasi=Pantai Palm Cibeureum&tahun=2025
```

### 5. OLAP Analytics
```
GET /api/analytics?lokasi=Pantai Palm Cibeureum&parameter=DO&tahun=2025
```

## Integrasi Frontend-Backend

Frontend sudah dilengkapi dengan utility API di `src/utils/api.js` yang bisa digunakan untuk:
- Menghitung WQI dari parameter
- Mendapatkan prediksi WQI
- Mengambil data kualitas air
- Analitik OLAP

## Catatan

1. **Data saat ini menggunakan dummy data** - Ganti dengan database atau file Excel parser sesuai kebutuhan
2. **Model prediksi** menggunakan koefisien dari notebook - Bisa diupdate dengan model yang lebih akurat
3. **CORS** sudah diaktifkan untuk development - Pastikan konfigurasi production sesuai kebutuhan

## Next Steps

1. Integrasikan dengan database (MongoDB/PostgreSQL)
2. Tambahkan parser untuk file Excel
3. Implementasi autentikasi jika diperlukan
4. Deploy backend dan frontend

