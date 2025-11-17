import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Filter, TrendingUp } from 'lucide-react'
import { api } from '../utils/api'

const PARAMETERS = [
  { value: 'Salinitas', label: 'Salinitas (‰)' },
  { value: 'Kecerahan', label: 'Kecerahan (m)' },
  { value: 'DO', label: 'DO (mg/L)' },
  { value: 'TSS', label: 'TSS (mg/L)' },
  { value: 'Amonia', label: 'Amonia (mg/L NH3-N)' },
  { value: 'Ortofosfat', label: 'Ortofosfat (mg/L)' }
]

const Analitik = () => {
  const [locations, setLocations] = useState([])
  const [selectedLocation, setSelectedLocation] = useState('')
  const [selectedParameter, setSelectedParameter] = useState('Salinitas')
  const [olapData, setOlapData] = useState([])
  const [average, setAverage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [filterLoading, setFilterLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const bootstrap = async () => {
      try {
        setLoading(true)
        const response = await api.getDataKualitasAir()
        if (!response.success) {
          throw new Error(response.message || 'Gagal memuat data kualitas air')
        }

        const uniqueLocations = Array.from(
          new Set(response.data.map(item => item.lokasi))
        ).sort()

        setLocations(uniqueLocations)
        setSelectedLocation(uniqueLocations[0] || '')
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    bootstrap()
  }, [])

  useEffect(() => {
    const fetchAnalytics = async () => {
      if (!selectedLocation) return

      try {
        setFilterLoading(true)
        const response = await api.getOLAPData(selectedLocation, selectedParameter)
        if (!response.success) {
          throw new Error(response.message || 'Gagal memuat data analitik')
        }

        const sorted = response.data.sort((a, b) => a.tahun - b.tahun)
        setOlapData(sorted)
        setAverage(response.average || 0)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setFilterLoading(false)
      }
    }

    fetchAnalytics()
  }, [selectedLocation, selectedParameter])

  const chartData = useMemo(() => {
    return olapData.map(item => ({
      tahun: item.tahun,
      nilai: Math.round(item.nilai * 100) / 100
    }))
  }, [olapData])

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-8 h-8 text-ocean" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              OLAP Analitik Kualitas Air
            </h1>
          </div>
          <p className="text-gray-600 mb-8">
            Analisis data multidimensi untuk menilai tren parameter kualitas air pesisir Banten.
            Data diambil dari rekapitulasi BPKIL Serang (2021-2025).
          </p>

          {loading ? (
            <div className="bg-white rounded-xl shadow-md p-6">
              <p className="text-gray-500">Memuat data awal...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-6">
              <p>{error}</p>
            </div>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white p-6 rounded-xl shadow-md mb-8"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Filter className="w-5 h-5 text-ocean" />
                  <h2 className="text-xl font-bold text-gray-900">Filter Data</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pilih Lokasi
                    </label>
                    <select
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean focus:border-transparent"
                    >
                      {locations.map(loc => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pilih Parameter
                    </label>
                    <select
                      value={selectedParameter}
                      onChange={(e) => setSelectedParameter(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean focus:border-transparent"
                    >
                      {PARAMETERS.map(param => (
                        <option key={param.value} value={param.value}>
                          {param.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>

              {filterLoading ? (
                <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                  <p className="text-gray-500">Mengambil data analitik...</p>
                </div>
              ) : (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white p-6 rounded-xl shadow-md mb-8"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-900">
                        Rangkuman Parameter {selectedParameter} ({selectedLocation})
                      </h3>
                      <span className="text-sm text-gray-600">
                        Rata-rata: <strong>{average}</strong>
                      </span>
                    </div>

                    <div className="overflow-x-auto mb-6">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left font-semibold text-gray-700">Tahun</th>
                            <th className="px-4 py-3 text-left font-semibold text-gray-700">
                              Nilai {PARAMETERS.find(p => p.value === selectedParameter)?.label}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {olapData.map((row, index) => (
                            <tr key={index} className="hover:bg-gray-50">
                              <td className="px-4 py-3 text-gray-900 font-medium">{row.tahun}</td>
                              <td className="px-4 py-3 text-gray-600">{row.nilai}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <ResponsiveContainer width="100%" height={320}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="tahun" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="nilai" fill="#0077b6" name={PARAMETERS.find(p => p.value === selectedParameter)?.label || 'Nilai'} />
                      </BarChart>
                    </ResponsiveContainer>
                  </motion.div>
                </>
              )}
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default Analitik

