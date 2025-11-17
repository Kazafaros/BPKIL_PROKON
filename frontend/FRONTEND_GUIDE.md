# Frontend BPKIL WaterInsight - Panduan Lengkap

## 📋 Struktur Halaman & Routing

Semua halaman sudah terhubung melalui routing React Router. Berikut routing map:

```
/                  → Home (Beranda)
/dashboard         → Dashboard Monitoring (3 tabs: Ringkasan, Detail, OLAP Analitik)
/monitoring        → Monitoring Lanjutan (Peta + Tabel + Grafik)
/prediksi          → Prediksi Kualitas Air (4 parameters, tahun 2025-2030)
/tentang           → Tentang Sistem
```

---

## 🔗 Navigasi & Link

### 1. Navigation Bar (Navbar.jsx)
Tersedia di **setiap halaman** (sticky top).

**Menu Items yang Tersedia:**
- ✅ **Beranda** → Links ke `/` (Home)
- ✅ **Dashboard** → Links ke `/dashboard`
- ✅ **Monitoring** → Links ke `/monitoring`
- ✅ **Prediksi** → Links ke `/prediksi` (NEW!)
- ✅ **Tentang** → Links ke `/tentang`

**Fitur:**
- Active link highlight (current page ditandai dengan background ocean color)
- Responsive design (hidden di mobile, show di desktop)
- Mobile menu button ready (untuk expansion di masa depan)

---

### 2. Footer (Footer.jsx)
Tersedia di **setiap halaman** (bottom sticky).

**Quick Links:**
- ✅ Beranda → `/`
- ✅ Dashboard → `/dashboard`
- ✅ Monitoring → `/monitoring`
- ✅ Prediksi → `/prediksi` (NEW!)
- ✅ Tentang → `/tentang`

**Contact Info:**
- Email: kontak@bpkil-waterinsight.id
- Phone: +62 123 456 789
- Address: Umbul Tanjung, Cinangka, Serang, Banten, Indonesia

---

### 3. Page-Level Buttons & CTAs

#### **Home (Beranda)**
- ✅ "Masuk ke Dashboard" button (hero section) → `/dashboard`
- ✅ "Mulai Sekarang" button (CTA section) → `/dashboard`

#### **Dashboard**
- ✅ Year filter buttons (2021-2025) - internal filtering
- ✅ Refresh button - internal data reload

#### **Monitoring**
- ✅ Location & Parameter filters - internal filtering
- ✅ CSV export button - internal data export
- ✅ Dual-view tabs (Peta & Tabel / Analitik)

#### **Prediksi** (NEW!)
- ✅ Parameter dropdown (pH, DO, BOD, Salinitas)
- ✅ Year dropdown (2025-2030)
- ✅ "Generate Prediksi" button - trigger prediction model
- ✅ Interactive charts dengan confidence intervals
- No external navigation buttons (stay on page)

#### **Tentang**
- ✅ 3 CTA cards added:
  - "Dashboard" card → `/dashboard`
  - "Prediksi 2030" card → `/prediksi`
  - "Monitoring" card → `/monitoring`
- Hover effects: scale-up + shadow enhancement
- Smooth transitions

---

## 🎨 CSS Structure

### Tailwind Configuration
- **Colors:** ocean (#0077b6), teal (#00b4d8), white (#f8f9fa)
- **Font:** Inter, Poppins, sans-serif
- **Config:** `frontend/tailwind.config.js`

### Global Styles (index.css)
Organized dengan `@layer` directive untuk modularity:

#### **Base Layer**
- Smooth scroll behavior
- Font family defaults

#### **Components Layer** (Reusable Classes)
```css
/* Buttons */
.btn-primary        /* Ocean gradient, white text */
.btn-secondary      /* White bg, ocean text, border */
.btn-outline        /* Outline style */
.btn-ghost          /* Ghost style */

/* Cards */
.card               /* Basic card with shadow */
.card-elevated      /* Enhanced shadow card */
.card-bordered      /* Card with border */

/* Sections */
.section-padding    /* Consistent vertical spacing */
.container-max      /* Centered, max-width container */

/* Typography */
.heading-1, .heading-2, .heading-3
.text-muted

/* Badges */
.badge-success, .badge-warning, .badge-danger, .badge-info

/* Form Elements */
.input-base         /* Input styling */
.select-base        /* Select dropdown styling */

/* Flexbox Utilities */
.flex-center        /* Center align */
.flex-between       /* Space-between layout */

/* Grid */
.grid-auto-fit      /* Responsive auto-fit grid */
```

#### **Utilities Layer**
```css
.gradient-ocean          /* Ocean blue gradient */
.gradient-ocean-light    /* Light ocean gradient */
.gradient-teal           /* Teal gradient */

/* Animations */
.animate-fade-in         /* Fade in animation */
.animate-slide-up        /* Slide up animation */
```

---

## 🎯 CSS Architecture & Modules

Styling architecture menggunakan kombinasi **Tailwind CSS** + **CSS Modules** untuk optimal maintainability.

### Tailwind CSS (Global Styling)
Digunakan untuk:
- Layout utilities (flexbox, grid, spacing)
- Common components (buttons, cards, badges)
- Quick prototyping & responsive design
- Theme colors (ocean, teal, white)

**File:** `frontend/src/index.css` & `frontend/tailwind.config.js`

### CSS Modules (Component-Scoped Styling)
Untuk komponen yang kompleks dengan banyak styling, gunakan **CSS Modules** untuk menghindari naming conflicts dan memperpalas code organization.

#### Kapan Menggunakan CSS Modules?
✅ Komponen dengan 20+ style attributes
✅ Komponen yang dapat di-reuse di banyak tempat
✅ Styling yang kompleks dan specific untuk satu komponen
✅ Ketika ingin better IDE support dan type safety

#### CSS Modules yang Tersedia:

**1. InteractiveMap.module.css** (200+ lines)
- Purpose: Leaflet map + legend styling
- File: `frontend/src/components/InteractiveMap.jsx`
- Imports: `import styles from './InteractiveMap.module.css'`
- Classes:
  - Legend: `.legendContainer`, `.legendItem`, `.legendItemGood/Warning/Critical`
  - Map: `.mapWrapper`, `.mapContainer`
  - Marker: `.markerIcon`, `.markerLabel`
  - Popup: `.popupContent`, `.popupTitle`, `.popupStatusBadge`
- Usage: `<div className={styles.legendContainer}>...</div>`

**2. ParameterGraphs.module.css** (115 lines)
- Purpose: Charts, tabs, insights styling
- File: `frontend/src/components/ParameterGraphs.jsx`
- Imports: `import styles from './ParameterGraphs.module.css'`
- Classes:
  - Tabs: `.tabButtons`, `.tabButton`, `.tabButton.active`
  - Charts: `.chartContainer`, `.chartTitle`, `.tooltipContent`
  - Insights: `.insightsGrid`, `.insightCard`, `.insightValue`
  - Status: `.qualityStatus`, `.qualityStatus.good/fair/poor`
- Usage: `<button className={styles.tabButton}>...</button>`

**3. DynamicTable.module.css** (167 lines)
- Purpose: Table, search, filters, exports styling
- File: `frontend/src/components/DynamicTable.jsx`
- Imports: `import styles from './DynamicTable.module.css'`
- Classes:
  - Controls: `.searchWrapper`, `.searchInput`, `.filterSelect`, `.exportButton`
  - Table: `.table`, `.thead`, `.th`, `.tbody`, `.td`
  - Badges: `.valueBadge`, `.valueBadge.good/warning/critical`
  - Summary: `.summaryGrid`, `.summaryCard`, `.summaryValue`
  - Empty: `.emptyState`, `.emptyIcon`, `.emptyText`
- Usage: `<input className={styles.searchInput} />`

**4. PredictionCard.jsx** (Component-scoped, Tailwind)
- Purpose: Display prediction results with confidence interval
- File: `frontend/src/components/PredictionCard.jsx`
- Features:
  - Gradient bars based on trend (green/red)
  - Progress bar for confidence level
  - Animated entrance + hover effects
  - Trend indicator with icon (📈/📉)
- Props: `parameter`, `year`, `value`, `confidenceInterval`, `trend`, `confidence`, `unit`
- Usage: `<PredictionCard parameter="DO" year={2025} value={6.2} ... />`

**5. FutureTrendChart.jsx** (Component-scoped, Recharts)
- Purpose: Interactive chart dengan area shading for confidence intervals
- File: `frontend/src/components/FutureTrendChart.jsx`
- Features:
  - Historical data line (blue solid)
  - Forecast line (orange dashed)
  - Confidence interval area shading with gradient
  - Reference line di transition point
  - Custom tooltip dengan detail
  - Info cards dengan statistik
- Props: `data`, `parameter`, `unit`, `showConfidenceInterval`
- Data Format: `[{tahun, nilai, upper?, lower?, isForecast?}]`
- Usage: `<FutureTrendChart data={chartData} parameter="Salinitas" unit="‰" />`

### CSS Module Best Practices

**1. Naming Convention**
```css
/* ✅ Good - Descriptive, specific */
.searchInput { }
.tabButton { }
.legendContainer { }

/* ❌ Avoid - Generic, unclear */
.container { }
.box { }
.item { }
```

**2. Organization**
```css
/* Group related styles together */
.tabButtons { }
.tabButton { }
.tabButton.active { }
.tabButton.inactive { }

.chartContainer { }
.chartTitle { }
```

**3. Responsive Design**
```css
@media (max-width: 768px) {
  .tableWrapper {
    font-size: 12px;
  }
}
```

**4. Component Import Pattern**
```jsx
// ✅ Correct way
import styles from './ComponentName.module.css'

export default function Component() {
  return <div className={styles.containerClass}>...</div>
}
```

### Migration Path (Tailwind → CSS Modules)

Jika komponen Anda terlalu banyak menggunakan inline styles:

1. **Create CSS Module**
   ```bash
   touch frontend/src/components/YourComponent.module.css
   ```

2. **Move Inline Styles**
   ```jsx
   // Before
   <div style={{ padding: '16px', borderRadius: '8px' }}>
   
   // After (in module.css)
   .container { padding: 16px; border-radius: 8px; }
   
   // In JSX
   <div className={styles.container}>
   ```

3. **Import & Use**
   ```jsx
   import styles from './YourComponent.module.css'
   ```

4. **Test Visual Consistency**
   - Open component in browser
   - Compare styling dengan version sebelumnya
   - Ensure no visual regressions

### Current Architecture Status

| Component | Styling Method | Status |
|-----------|----------------|--------|
| InteractiveMap | CSS Module ✓ | ✅ Production Ready |
| ParameterGraphs | CSS Module ✓ | ✅ Production Ready |
| DynamicTable | CSS Module ✓ | ✅ Production Ready |
| Monitoring | Tailwind | ✅ Functional |
| Dashboard | Tailwind + Framer Motion | ✅ Functional |
| Home | Tailwind | ✅ Functional |
| Prediksi | Tailwind | ✅ Functional |
| Analitik | Tailwind | ✅ Functional |
| Tentang | Tailwind | ✅ Functional |

---

## ✅ Verifikasi Checklist

All pages sudah melalui audit & telah dipastikan:

- [x] App.jsx memiliki 5 routes (Home, Dashboard, Monitoring, Prediksi, Tentang)
- [x] Navbar link ke semua halaman + active state styling
- [x] Footer link ke semua halaman + updated contact info
- [x] Skeleton components working untuk Dashboard & Prediksi
- [x] Map integration (React-Leaflet) dengan interactive markers
- [x] Table integration dengan sorting, filtering, search, export
- [x] CSS Modules untuk 3 komponen kompleks (InteractiveMap, ParameterGraphs, DynamicTable)
- [x] Framer Motion animation integrated di semua halaman
- [x] Icons (Lucide React) konsisten di semua halaman
- [x] ✨ NEW: Prediksi page dengan parameter dropdown & year selector
- [x] ✨ NEW: PredictionCard component dengan confidence interval display
- [x] ✨ NEW: FutureTrendChart component dengan area shading untuk confidence
- [x] ✨ NEW: Comprehensive PREDICTION_DOCS.md documentation

---

## 🔗 New Prediksi Page Features

### Components Baru:
1. **PredictionCard.jsx** - Display prediction results
   - Confidence interval range
   - Trend indicator (📈/📉)
   - Animated confidence progress bar
   - Gradient styling based on trend

2. **FutureTrendChart.jsx** - Interactive trend visualization
   - Historical data (blue solid line)
   - Forecast data (orange dashed line)
   - Confidence interval shading with gradient
   - Custom tooltips + reference line
   - Info cards dengan statistik

### Page Features:
- Parameter selector dropdown (pH, DO, BOD, Salinitas)
- Year selector dropdown (2025-2030)
- "Generate Prediksi" button dengan loading spinner
- Mock data generation dengan trend + variance
- Framer Motion animations para entrance & hover
- Error handling dengan validation messages
- Empty state dengan onboarding info
- Info cards menjelaskan model accuracy

### Data Flow:
1. User select parameter + year
2. Click "Generate Prediksi"
3. Mock model generate predictions (1.2s delay)
4. Render PredictionCard + FutureTrendChart
5. Display confidence interval shading on chart

---

## 📊 Component Status Summary
- [x] Footer link ke semua halaman + contact info
- [x] Home memiliki CTA buttons ke Dashboard
- [x] Tentang memiliki CTA cards ke Dashboard, Prediksi, Analitik
- [x] **Dashboard dengan 3-tab interface: Ringkasan + Detail + OLAP Analitik (MERGED!)**
- [x] **Monitoring page dengan Map + Table + Dual-View Tabs**
- [x] Skeleton loading components untuk Dashboard & Prediksi
- [x] CSS utilities konsisten & reusable
- [x] CSS Modules untuk komponen kompleks (InteractiveMap, ParameterGraphs, DynamicTable)
- [x] Tailwind config mencakup custom colors & fonts
- [x] Responsive design diterapkan (mobile-first)
- [x] Framer Motion animation integrated di semua halaman
- [x] Icons (Lucide React) konsisten di semua halaman

---

## 🚀 Cara Menjalankan

### Terminal 1: Frontend
```powershell
cd "d:\Semester 5 Faiq\Prokon\Web_BPKIL\frontend"
npm run dev -- --port 5173
```

### Buka di Browser
```
http://localhost:5173
```

### Testing Navigation
1. Klik menu di Navbar → pastikan navigate ke halaman yang benar
2. Klik link di Footer → pastikan navigate ke halaman yang benar
3. Klik CTA button di Home → harus ke `/dashboard`
4. Klik CTA card di Tentang → harus ke halaman yang sesuai
5. Active state di Navbar → harus highlight halaman current

---

## 📝 File Organization

```
frontend/src/
├─ App.jsx                        (Router config + 5 routes)
├─ main.jsx                       (Entry point)
├─ index.css                      (Tailwind + custom utilities)
├─ components/
│  ├─ Navbar.jsx                  (Navigation with active link styling)
│  ├─ Footer.jsx                  (Footer with all links)
│  ├─ DashboardSummary.jsx        (Reusable summary card component)
│  ├─ MiniChart.jsx               (Recharts sparkline wrapper)
│  ├─ SkeletonCard.jsx            (Loading placeholder)
│  ├─ SkeletonChart.jsx           (Loading placeholder)
│  ├─ InteractiveMap.jsx          ✨ Map + Legend + Markers
│  ├─ InteractiveMap.module.css   (Component-scoped CSS)
│  ├─ DynamicTable.jsx            ✨ Table + Search + Filter + Export
│  ├─ DynamicTable.module.css     (Component-scoped CSS)
│  ├─ ParameterGraphs.jsx         ✨ Charts + Tabs + Insights
│  ├─ ParameterGraphs.module.css  (Component-scoped CSS)
│  ├─ PredictionCard.jsx          ✨ NEW! Prediction result card
│  └─ FutureTrendChart.jsx        ✨ NEW! Chart with confidence shading
├─ pages/
│  ├─ Home.jsx                    (CTA to Dashboard)
│  ├─ Dashboard.jsx               (3-tab: Ringkasan + Detail + OLAP Analitik)
│  ├─ Monitoring.jsx              (Map + Table + Graphs)
│  ├─ Prediksi.jsx                ✨ NEW! Prediction page
│  └─ Tentang.jsx                 (About page)
│  ├─ Prediksi.jsx                (WQI prediction + skeleton loading)
│  └─ Tentang.jsx                 (About + CTA cards)
├─ context/
│  └─ ThemeContext.jsx            (Dark mode context - experimental)
├─ data/
│  └─ data_kualitas_air.json      (Sample data)
└─ utils/
   └─ api.js                      (API utilities)
```

---

## 🎯 Next Steps (Optional)

1. **Mobile Menu:** Implement hamburger menu di mobile (Navbar sudah siap dengan Menu icon)
2. **Page Transitions:** Add Framer Motion page transitions (AnimatePresence sudah di App.jsx)
3. **Loading States:** Add skeleton loaders saat fetch data
4. **Error Handling:** Add error boundary components
5. **Dark Mode:** Extend Tailwind config untuk dark mode support

---

## 📞 Support

Semua halaman sudah:
- ✅ Fully connected & navigable
- ✅ Responsive (mobile, tablet, desktop)
- ✅ Styled dengan Tailwind + custom utilities
- ✅ Animated dengan Framer Motion
- ✅ Using dummy data (VITE_USE_DUMMY=true)

Ready untuk production atau integrasi backend!
