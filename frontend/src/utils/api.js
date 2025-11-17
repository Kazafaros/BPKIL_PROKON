const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'
const USE_DUMMY = import.meta.env.VITE_USE_DUMMY === 'true'

const mapDummyToRecords = (dummyArray) => {
  // Convert simple dummy objects into the shape expected by the app/backend
  return dummyArray.map(item => {
    const params = {
      Salinitas: { nilai: item.salinitas ?? item.Salinitas ?? null, nilaiOptimal: null, satuan: '‰' },
      Kecerahan: { nilai: item.kecerahan ?? item.Kecerahan ?? null, nilaiOptimal: null, satuan: 'm' },
      DO: { nilai: item.do ?? item.DO ?? item.dO ?? null, nilaiOptimal: null, satuan: 'mg/L' },
      TSS: { nilai: item.tss ?? item.TSS ?? null, nilaiOptimal: null, satuan: 'mg/L' },
      Amonia: { nilai: item.amonia ?? item.Amonia ?? null, nilaiOptimal: null, satuan: 'mg/L NH3-N' },
      Ortofosfat: { nilai: item.ortofosfat ?? item.Ortofosfat ?? null, nilaiOptimal: null, satuan: 'mg/L' }
    }

    return {
      lokasi: item.lokasi ?? item.Lokasi ?? 'Unknown',
      tahun: item.tahun ?? item.Tahun ?? new Date().getFullYear(),
      bulan: item.bulan ?? null,
      koordinat: { lat: null, lng: null },
      sumber: 'dummy-data',
      parameters: params
    }
  })
}

export const api = {
  // Health check
  async healthCheck() {
    const response = await fetch(`${API_BASE_URL}/health`)
    return response.json()
  },

  // Calculate WQI
  async calculateWQI(payload) {
    const response = await fetch(`${API_BASE_URL}/calculate-wqi`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })
    return response.json()
  },

  // Predict WQI
  async predictWQI(payload = {}) {
    if (USE_DUMMY) {
      try {
        const dummy = await import('../data/data_kualitas_air.json')
        const arr = dummy.default || dummy
        const records = mapDummyToRecords(arr)
        const { lokasi = (records[0] && records[0].lokasi) || 'Unknown', years = [2026, 2027, 2028, 2029, 2030] } = payload

        // build historical series by year (average parameter values)
        const byYear = {}
        records.forEach(r => {
          if (r.lokasi !== lokasi) return
          const y = r.tahun
          if (!byYear[y]) byYear[y] = { count: 0, Salinitas: 0, DO: 0, TSS: 0 }
          byYear[y].count += 1
          byYear[y].Salinitas += (r.parameters.Salinitas.nilai || 0)
          byYear[y].DO += (r.parameters.DO.nilai || 0)
          byYear[y].TSS += (r.parameters.TSS.nilai || 0)
        })

        const yearKeys = Object.keys(byYear).map(k => parseInt(k, 10)).sort((a, b) => a - b)
        const historical = yearKeys.map(y => {
          const item = byYear[y]
          return {
            tahun: y,
            Salinitas: Math.round((item.Salinitas / item.count) * 100) / 100,
            DO: Math.round((item.DO / item.count) * 100) / 100,
            TSS: Math.round((item.TSS / item.count) * 100) / 100
          }
        })

        // simple linear trend per parameter (slope per year)
        const slopes = { Salinitas: 0, DO: 0, TSS: 0 }
        if (historical.length >= 2) {
          const xs = historical.map((h, idx) => idx)
          const calcSlope = (vals) => {
            const n = xs.length
            const sumX = xs.reduce((s, v) => s + v, 0)
            const sumY = vals.reduce((s, v) => s + v, 0)
            const sumXY = vals.reduce((s, v, i) => s + v * xs[i], 0)
            const sumXX = xs.reduce((s, v) => s + v * v, 0)
            const denom = n * sumXX - sumX * sumX
            return denom === 0 ? 0 : (n * sumXY - sumX * sumY) / denom
          }
          slopes.Salinitas = calcSlope(historical.map(h => h.Salinitas))
          slopes.DO = calcSlope(historical.map(h => h.DO))
          slopes.TSS = calcSlope(historical.map(h => h.TSS))
        }

        // helper to compute simple WQI from params (approximate)
        const computeWQI = (params) => {
          // heuristic: combine normalized scores (0-100) and average
          const scores = []
          // Salinitas (optimal ~34)
          if (params.Salinitas !== null && params.Salinitas !== undefined) scores.push(Math.min(100, (params.Salinitas / 34) * 100))
          if (params.DO !== null && params.DO !== undefined) scores.push(Math.min(100, (params.DO / 5) * 100))
          if (params.TSS !== null && params.TSS !== undefined) scores.push(Math.min(100, (20 / (params.TSS || 1)) * 100))
          if (scores.length === 0) return 0
          return Math.round((scores.reduce((s, v) => s + v, 0) / scores.length) * 100) / 100
        }

        const lastIndex = historical.length > 0 ? historical.length - 1 : 0
        const lastYear = historical[lastIndex] || { Salinitas: 34, DO: 5, TSS: 20 }

        const predictions = years.map((targetYear, idx) => {
          const futureIndex = (historical.length > 0 ? (historical[historical.length - 1].tahun) : (new Date().getFullYear()))
          // project using slope * steps
          const step = idx + 1
          const Salinitas = Math.round((lastYear.Salinitas + slopes.Salinitas * step) * 100) / 100
          const DO = Math.round((lastYear.DO + slopes.DO * step) * 100) / 100
          const TSS = Math.round((lastYear.TSS + slopes.TSS * step) * 100) / 100

          const params = { Salinitas, DO, TSS }
          const wqi = computeWQI(params)
          const kategori = wqi >= 90 ? 'Sangat Baik' : wqi >= 75 ? 'Baik' : wqi >= 60 ? 'Sedang' : wqi >= 25 ? 'Buruk' : 'Sangat Buruk'

          return {
            tahun: targetYear,
            wqi,
            kategori,
            confidence: Math.max(70, 95 - idx * 2),
            parameters: [
              { parameter: 'Salinitas', nilai: Salinitas, nilaiOptimal: 34, satuan: '‰' },
              { parameter: 'DO', nilai: DO, nilaiOptimal: 5, satuan: 'mg/L' },
              { parameter: 'TSS', nilai: TSS, nilaiOptimal: 20, satuan: 'mg/L' }
            ]
          }
        })

        return { success: true, data: predictions }
      } catch (err) {
        return { success: false, message: 'Failed to generate dummy prediction', error: err.message }
      }
    }

    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })
    return response.json()
  },

  // Get water quality data
  async getDataKualitasAir(lokasi = null, tahun = null) {
    // If configured to use dummy data, load local JSON and return in expected format
    if (USE_DUMMY) {
      try {
        const dummy = await import('../data/data_kualitas_air.json')
        const arr = dummy.default || dummy
        const records = mapDummyToRecords(arr)
        // apply optional filters
        let filtered = records
        if (lokasi) filtered = filtered.filter(r => r.lokasi.toLowerCase().includes(lokasi.toLowerCase()))
        if (tahun) filtered = filtered.filter(r => r.tahun === parseInt(tahun, 10))

        // mimic backend enrichment
        const enriched = filtered.map(record => ({
          ...record,
          summary: { wqi: 0, kategori: 'N/A' },
          parametersDetail: []
        }))

        return { success: true, count: enriched.length, data: enriched }
      } catch (err) {
        return { success: false, message: 'Failed to load dummy data', error: err.message }
      }
    }

    const params = new URLSearchParams()
    if (lokasi) params.append('lokasi', lokasi)
    if (tahun) params.append('tahun', tahun)

    const response = await fetch(`${API_BASE_URL}/data?${params}`)
    return response.json()
  },

  // OLAP Analytics
  async getOLAPData(lokasi = null, parameter = null, tahun = null) {
    if (USE_DUMMY) {
      try {
        const dummy = await import('../data/data_kualitas_air.json')
        const arr = dummy.default || dummy
        const records = mapDummyToRecords(arr)
        const targetLoc = lokasi || (records[0] && records[0].lokasi) || ''
        const filtered = records.filter(r => r.lokasi.toLowerCase().includes(targetLoc.toLowerCase()))
        const results = []
        filtered.forEach(rec => {
          Object.keys(rec.parameters).forEach(param => {
            if (parameter && param !== parameter) return
            const nilai = rec.parameters[param].nilai
            if (nilai === undefined || nilai === null) return
            if (tahun && parseInt(tahun, 10) !== rec.tahun) return
            results.push({ tahun: rec.tahun, lokasi: rec.lokasi, parameter: param, nilai })
          })
        })
        const clean = results.sort((a, b) => a.tahun - b.tahun)
        const avg = clean.length > 0 ? Math.round((clean.reduce((s, r) => s + r.nilai, 0) / clean.length) * 100) / 100 : 0
        return { success: true, count: clean.length, data: clean, average: avg }
      } catch (err) {
        return { success: false, message: 'Failed to load dummy analytics', error: err.message }
      }
    }

    const params = new URLSearchParams()
    if (lokasi) params.append('lokasi', lokasi)
    if (parameter) params.append('parameter', parameter)
    if (tahun) params.append('tahun', tahun)

    const response = await fetch(`${API_BASE_URL}/analytics?${params}`)
    return response.json()
  },
}
