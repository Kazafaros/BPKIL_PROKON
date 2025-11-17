const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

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
    const params = new URLSearchParams()
    if (lokasi) params.append('lokasi', lokasi)
    if (tahun) params.append('tahun', tahun)
    
    const response = await fetch(`${API_BASE_URL}/data?${params}`)
    return response.json()
  },

  // OLAP Analytics
  async getOLAPData(lokasi = null, parameter = null, tahun = null) {
    const params = new URLSearchParams()
    if (lokasi) params.append('lokasi', lokasi)
    if (parameter) params.append('parameter', parameter)
    if (tahun) params.append('tahun', tahun)
    
    const response = await fetch(`${API_BASE_URL}/analytics?${params}`)
    return response.json()
  },
}

