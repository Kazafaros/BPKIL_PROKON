# BPKIL WaterInsight Backend API

Backend API untuk sistem analitik dan prediksi kualitas air BPKIL Serang.

## Teknologi

- **Express.js** - Web framework
- **Node.js** - Runtime environment
- **CORS** - Cross-origin resource sharing

## Instalasi

```bash
cd backend
npm install
```

## Menjalankan

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server akan berjalan di `http://localhost:5000`

## API Endpoints

### Health Check
- `GET /api/health` - Cek status API

### Calculate WQI
- `POST /api/calculate-wqi` - Hitung Water Quality Index
  ```json
  {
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

### Predict WQI
- `POST /api/predict` - Prediksi WQI untuk tahun mendatang
  ```json
  {
    "historicalData": {
      "Salinitas": { "values": [32, 33, 31], "trend": 0.5 },
      "DO": { "values": [6.5, 6.8, 7.0], "trend": 0.15 }
    },
    "years": [2026, 2027, 2028, 2029, 2030]
  }
  ```

### Get Data
- `GET /api/data` - Ambil data kualitas air
  - Query params: `lokasi`, `tahun`

### OLAP Analytics
- `GET /api/analytics` - Data untuk analitik OLAP
  - Query params: `lokasi`, `parameter`, `tahun`

