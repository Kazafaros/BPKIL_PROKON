# BPKIL WaterInsight

Optimalisasi Layanan Digital BPKIL Serang melalui Prediksi Data Kualitas Air Pesisir Banten

## Deskripsi

BPKIL WaterInsight adalah sistem analitik dan prediksi kualitas air pesisir berbasis web yang dirancang untuk membantu BPKIL Serang dalam optimalisasi pengawasan kualitas air di wilayah Banten.

## Teknologi

- **React 18** - Framework UI
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **React Router** - Routing
- **Recharts** - Chart library
- **React Leaflet** - Peta interaktif
- **Framer Motion** - Animasi
- **Lucide React** - Icons

## Fitur

1. **Beranda** - Hero section dengan fitur utama
2. **Dashboard** - Monitoring data kualitas air dengan charts dan peta
3. **Prediksi 2030** - Prediksi kualitas air menggunakan regresi linear
4. **OLAP Analitik** - Analisis data multidimensi dengan filter interaktif
5. **Tentang** - Informasi sistem, tim, dan kontak

## Instalasi

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Build untuk production:
```bash
npm run build
```

## Struktur Project

```
src/
├── components/      # Komponen shared (Navbar, Footer)
├── pages/          # Halaman-halaman aplikasi
├── data/           # Data JSON
├── App.jsx         # Main app dengan routing
├── main.jsx        # Entry point
└── index.css       # Global styles
```

## Warna Tema

- Biru laut: `#0077b6`
- Toska: `#00b4d8`
- Putih: `#f8f9fa`
- Abu lembut: `#d9d9d9`

## Lisensi

© 2024 BPKIL WaterInsight. All rights reserved.

