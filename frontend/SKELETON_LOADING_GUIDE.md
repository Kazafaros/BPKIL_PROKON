# Skeleton Loading Components - Panduan Penggunaan

Skeleton loading adalah UI placeholder yang menunjukkan bahwa data sedang dimuat. Ini memberikan feedback visual yang lebih baik kepada pengguna daripada loading spinner biasa.

## Komponen Skeleton yang Tersedia

### 1. SkeletonCard
Digunakan untuk menampilkan placeholder card (seperti stat cards, info cards, dll).

**Lokasi File:** `src/components/SkeletonCard.jsx`

**Props:**
- `count` (number) - Jumlah skeleton card yang ditampilkan (default: 3)
- `className` (string) - Class Tailwind tambahan untuk container

**Contoh Penggunaan:**

```jsx
import SkeletonCard from '../components/SkeletonCard'

function MyComponent() {
  const [loading, setLoading] = useState(true)

  return (
    <div>
      {loading ? (
        <SkeletonCard count={6} className="mb-8" />
      ) : (
        // Konten actual
        <div>Konten sebenarnya</div>
      )}
    </div>
  )
}
```

**Output:**
- Grid layout responsive (1 kolom mobile, 2 kolom tablet, 3 kolom desktop)
- Setiap card memiliki header, content, dan footer skeleton dengan animate-pulse

---

### 2. SkeletonChart
Digunakan untuk placeholder chart/grafik dengan efek shimmer.

**Lokasi File:** `src/components/SkeletonChart.jsx`

**Props:**
- `className` (string) - Class Tailwind tambahan untuk container

**Contoh Penggunaan:**

```jsx
import SkeletonChart from '../components/SkeletonChart'

function ChartComponent() {
  const [loading, setLoading] = useState(true)
  const [chartData, setChartData] = useState([])

  return (
    <>
      {loading ? (
        <SkeletonChart />
      ) : (
        <LineChart data={chartData}>
          {/* chart configuration */}
        </LineChart>
      )}
    </>
  )
}
```

**Output:**
- Simulasi bar chart dengan 8 bars
- Efek shimmer pada background
- Legend placeholder
- Staggered animation delay untuk setiap bar

---

## Contoh Lengkap: Dashboard.jsx

File `src/pages/Dashboard.jsx` sudah mengimplementasikan skeleton loading untuk tab loading states:

```jsx
import SkeletonCard from '../components/SkeletonCard'
import SkeletonChart from '../components/SkeletonChart'

// Di dalam return JSX (Tab 3 OLAP):
{filterLoading ? (
  <>
    <SkeletonChart className="mb-8" />
    <SkeletonCard count={2} className="mb-8" />
  </>
) : (
  // Actual OLAP content
  <>
    <motion.div>
      {/* BarChart */}
    </motion.div>
    <motion.div>
      {/* Stats table */}
    </motion.div>
  </>
)}
```
  <>...content...</>
)}
```

---

## Cara Menerapkan di Halaman Lain

### Untuk Halaman Prediksi (Prediksi.jsx)

```jsx
import SkeletonCard from '../components/SkeletonCard'
import SkeletonChart from '../components/SkeletonChart'

export default function Prediksi() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch data
    setLoading(false)
  }, [])

  return (
    <>
      {loading ? (
        <>
          <SkeletonCard count={3} className="mb-8" /> {/* Input form skeletons */}
          <SkeletonChart /> {/* Prediction chart skeleton */}
        </>
      ) : (
        // Actual content
        <></>
      )}
    </>
  )
}
```

### Untuk Halaman Analitik (Analitik.jsx)

```jsx
import SkeletonCard from '../components/SkeletonCard'
import SkeletonChart from '../components/SkeletonChart'

export default function Dashboard() {
  const [filterLoading, setFilterLoading] = useState(false)

  return (
    <>
      {filterLoading ? (
        <>
          <SkeletonChart className="mb-8" /> {/* Analysis chart */}
          <SkeletonCard count={2} className="mb-8" /> {/* Stats cards */}
        </>
      ) : (
        // Actual content
        <></>
      )}
    </>
  )
}
```

---

## Animasi yang Digunakan

Semua skeleton menggunakan Tailwind's `animate-pulse` class, yang memberikan efek fading dalam-keluar yang smooth.

**CSS Definition (dari Tailwind):**
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: .5; }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

**Untuk efek shimmer lebih canggih**, Anda bisa menambahkan di `index.css`:

```css
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.animate-shimmer {
  background: linear-gradient(90deg, #f3f4f6, #e5e7eb, #f3f4f6);
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}
```

---

## Best Practices

1. **Gunakan saat fetch data:** Skeleton hanya ditampilkan ketika `loading === true`
2. **Match layout:** Pastikan skeleton layout sama dengan konten actual
3. **Stagger animation:** Untuk multiple items, gunakan `animationDelay` untuk efek cascade
4. **Jangan terlalu lama:** Tujuan skeleton adalah memberikan feedback cepat, jadi idenya data load dalam 1-3 detik
5. **Combine dengan error state:** Selalu handle error state terpisah dari loading state

---

## Testing Skeleton di Browser

1. Buka DevTools (F12)
2. Go to Network tab
3. Set throttling ke "Slow 3G" atau "Fast 3G"
4. Navigasi ke Dashboard
5. Anda akan melihat skeleton loading selama data diambil

---

## File Reference

| File | Lokasi | Fungsi |
|------|--------|--------|
| SkeletonCard | `src/components/SkeletonCard.jsx` | Card/info box placeholder |
| SkeletonChart | `src/components/SkeletonChart.jsx` | Chart/graph placeholder |
| Dashboard | `src/pages/Dashboard.jsx` | Contoh implementasi lengkap |
| Prediksi | `src/pages/Prediksi.jsx` | Skeleton loading implementation |

---

## Troubleshooting

**Q: Skeleton tidak terlihat saat loading?**
- Pastikan `loading` atau `filterLoading` state di-set ke `true` saat fetch
- Periksa di DevTools apakah animasi berjalan

**Q: Animasi tidak smooth?**
- Pastikan Tailwind CSS sudah ter-compile dengan benar
- Check di browser console apakah ada error

**Q: Ingin menambah skeleton type baru?**
- Buat komponen baru di `src/components/` dengan pattern yang sama
- Gunakan `animate-pulse` dan struktur yang match dengan konten actual

---

**Terakhir diupdate:** November 2025
**Versi:** 1.0
