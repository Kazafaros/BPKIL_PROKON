import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { RefreshCw, CheckCircle, AlertCircle, XCircle } from 'lucide-react'
import { api } from '../utils/api'

const Prediksi = () => {
  const [predictions, setPredictions] = useState([])
  const [qualityIndex, setQualityIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lokasi] = useState('Pantai Palm Cibeureum')

  const loadPredictions = async () => {
    try {
      setIsLoading(true)
      setError(null)

      const [predictRes, dataRes] = await Promise.all([
        api.predictWQI({ lokasi }),
        api.getDataKualitasAir(lokasi)
      ])

      if (!predictRes.success) {
        throw new Error(predictRes.message || 'Gagal mengambil prediksi WQI')
      }

      setPredictions(predictRes.data)

      if (dataRes.success && dataRes.data.length > 0) {
        const latest = dataRes.data.reduce((prev, curr) => (prev.tahun > curr.tahun ? prev : curr))
        setQualityIndex(latest.summary.wqi)
      } else if (predictRes.data.length > 0) {
        setQualityIndex(predictRes.data[0].wqi)
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadPredictions()
  }, [lokasi])

  const getQualityStatus = (value) => {
    if (value >= 90) return { label: 'Sangat Baik', colorClass: 'green', icon: CheckCircle }
    if (value >= 75) return { label: 'Baik', colorClass: 'green', icon: CheckCircle }
    if (value >= 60) return { label: 'Sedang', colorClass: 'yellow', icon: AlertCircle }
    return { label: 'Buruk', colorClass: 'red', icon: XCircle }
  }

  const status = getQualityStatus(qualityIndex)
  const StatusIcon = status.icon

  const statusStyles = () => {
    if (status.colorClass === 'green') {
      return {
        bg: 'bg-green-50',
        border: 'border-green-200',
        icon: 'text-green-600',
        text: 'text-green-700'
      }
    }
    if (status.colorClass === 'yellow') {
      return {
        bg: 'bg-yellow-50',
        border: 'border-yellow-200',
        icon: 'text-yellow-600',
        text: 'text-yellow-700'
      }
    }
    return {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: 'text-red-600',
      text: 'text-red-700'
    }
  }

  const styles = statusStyles()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Prediksi Kualitas Air 2030
          </h1>
          <p className="text-gray-600 mb-8">
            Proyeksi indeks mutu air (WQI) Pantai Palm Cibeureum berdasarkan model regresi linear dari data BPKIL Serang.
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
              <p>{error}</p>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`${styles.bg} border-2 ${styles.border} rounded-xl p-6 mb-8`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <StatusIcon className={`w-8 h-8 ${styles.icon}`} />
                  <h2 className="text-2xl font-bold text-gray-900">
                    Estimasi Mutu Air (WQI) Lokasi {lokasi}
                  </h2>
                </div>
                <p className="text-4xl font-bold text-gray-900 mb-2">
                  {qualityIndex.toFixed(1)}
                </p>
                <p className={`text-lg font-semibold ${styles.text}`}>
                  Status: {status.label}
                </p>
                <p className="text-gray-600 mt-2">
                  Nilai WQI dihitung dari pengukuran terbaru dan model regresi linear yang meniru perhitungan notebook BPKIL Serang.
                </p>
              </div>
              <button
                onClick={loadPredictions}
                disabled={isLoading}
                className="flex items-center gap-2 bg-white/20 border border-white/40 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors disabled:opacity-60"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                Perbarui Prediksi
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-xl shadow-md mb-8"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Tren Prediksi WQI (2026-2030)
            </h3>
            {isLoading ? (
              <div className="h-64 flex items-center justify-center">
                <RefreshCw className="w-8 h-8 text-ocean animate-spin" />
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={predictions}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="tahun" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="wqi" fill="#0077b6" name="WQI" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Rincian Prediksi per Tahun
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">Tahun</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">WQI</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">Kategori</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">Kepercayaan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {predictions.map((pred, index) => {
                      const predStatus = getQualityStatus(pred.wqi)
                      const styleClass =
                        predStatus.colorClass === 'green'
                          ? 'bg-green-100 text-green-800'
                          : predStatus.colorClass === 'yellow'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'

                      return (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-900 font-medium">{pred.tahun}</td>
                          <td className="px-4 py-3 text-gray-600">{pred.wqi}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${styleClass}`}>
                              {pred.kategori}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {pred.confidence}%
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Prediksi

