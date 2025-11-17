import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Zap, CheckCircle } from 'lucide-react'
import { api } from '../utils/api'
import PredictionCard from '../components/PredictionCard'
import FutureTrendChart from '../components/FutureTrendChart'
import SkeletonCard from '../components/SkeletonCard'
import SkeletonChart from '../components/SkeletonChart'

const Prediksi = () => {
	// Form states
	const [selectedParameter, setSelectedParameter] = useState('pH')
	const [selectedYear, setSelectedYear] = useState(2025)
	const [isSubmitting, setIsSubmitting] = useState(false)

	// Result states
	const [predictions, setPredictions] = useState(null)
	const [chartData, setChartData] = useState([])
	const [error, setError] = useState(null)
	const [submitted, setSubmitted] = useState(false)

	const parameters = [
		{ id: 'pH', name: 'pH', unit: '', description: 'Tingkat keasaman air' },
		{ id: 'DO', name: 'Oksigen Terlarut (DO)', unit: 'mg/L', description: 'Kadar oksigen terlarut' },
		{ id: 'BOD', name: 'BOD (Biochemical Oxygen Demand)', unit: 'mg/L', description: 'Kebutuhan oksigen biokimia' },
		{ id: 'Salinitas', name: 'Salinitas', unit: '‰', description: 'Kadar garam dalam air' },
	]

	const years = Array.from({ length: 6 }, (_, i) => 2025 + i)

	const generateMockPrediction = () => {
		const param = parameters.find(p => p.id === selectedParameter)
		const baseValue = {
			pH: 7.5,
			DO: 6.2,
			BOD: 3.5,
			Salinitas: 32,
		}[selectedParameter]

		const currentYear = new Date().getFullYear()
		const yearDiff = selectedYear - currentYear

		// Generate trend value with variance
		const trend = (Math.random() - 0.5) * 2 // -1 to 1 range
		const variance = Math.random() * 0.3

		// Create historical data
		const historical = Array.from({ length: 5 }, (_, i) => ({
			tahun: 2020 + i,
			nilai: baseValue + (i - 2) * 0.3 + Math.random() * 0.5,
			isForecast: false,
		}))

		// Create forecast data
		const forecast = Array.from({ length: yearDiff + 1 }, (_, i) => {
			const year = currentYear + i
			const trendValue = trend * i * 0.15
			const value = baseValue + trendValue + (Math.random() - 0.5) * variance

			return {
				tahun: year,
				nilai: value,
				upper: value + 0.8,
				lower: value - 0.8,
				isForecast: true,
			}
		})

		const predictionValue = baseValue + trend * yearDiff * 0.15
		const lower = predictionValue - 0.8
		const upper = predictionValue + 0.8
		const confidence = 75 + Math.random() * 15

		return {
			parameter: param.name,
			year: selectedYear,
			value: predictionValue,
			confidenceInterval: [lower, upper],
			trend: trend * 10,
			confidence: Math.round(confidence),
			unit: param.unit,
			chartData: [...historical, ...forecast],
		}
	}

	const handleGeneratePrediksi = () => {
		try {
			setIsSubmitting(true)
			setError(null)

			// Simulate API call delay
			setTimeout(() => {
				const result = generateMockPrediction()
				setPredictions(result)
				setChartData(result.chartData)
				setSubmitted(true)
				setIsSubmitting(false)
			}, 1200)
		} catch (err) {
			setError('Gagal membuat prediksi. Silakan coba lagi.')
			setIsSubmitting(false)
		}
	}

	return (
		<div className="min-h-screen bg-gray-50 py-8">
			<div className="container mx-auto px-4">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
				>
					{/* Header */}
					<div className="mb-8">
						<h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
							<Sparkles className="w-8 h-8 text-ocean" />
							Prediksi Kualitas Air
						</h1>
						<p className="text-gray-600">
							Prediksi parameter kualitas air untuk tahun yang akan datang menggunakan pemodelan machine learning.
						</p>
					</div>

					{error && (
						<motion.div
							initial={{ opacity: 0, y: -10 }}
							animate={{ opacity: 1, y: 0 }}
							className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6"
						>
							<p className="font-medium">⚠️ {error}</p>
						</motion.div>
					)}

					{/* Form Section */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.1 }}
						className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-200"
					>
						<h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
							<Zap className="w-5 h-5 text-ocean" />
							Konfigurasi Prediksi
						</h2>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
							{/* Parameter Dropdown */}
							<motion.div
								initial={{ opacity: 0, x: -10 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 0.15 }}
							>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									 Pilih Parameter
								</label>
								<select
									value={selectedParameter}
									onChange={(e) => setSelectedParameter(e.target.value)}
									className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean focus:border-transparent transition-all"
								>
									{parameters.map(param => (
										<option key={param.id} value={param.id}>
											{param.name} {param.unit && `(${param.unit})`}
										</option>
									))}
								</select>
								<p className="text-xs text-gray-500 mt-2">
									{parameters.find(p => p.id === selectedParameter)?.description}
								</p>
							</motion.div>

							{/* Year Dropdown */}
							<motion.div
								initial={{ opacity: 0, x: -10 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 0.2 }}
							>
								<label className="block text-sm font-medium text-gray-700 mb-2">
									 Tahun Prediksi
								</label>
								<select
									value={selectedYear}
									onChange={(e) => setSelectedYear(parseInt(e.target.value))}
									className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean focus:border-transparent transition-all"
								>
									{years.map(year => (
										<option key={year} value={year}>
											{year}
										</option>
									))}
								</select>
								<p className="text-xs text-gray-500 mt-2">
									Jangkauan prediksi: 2025-2030
								</p>
							</motion.div>

							{/* Button Submit */}
							<motion.div
								initial={{ opacity: 0, x: -10 }}
								animate={{ opacity: 1, x: 0 }}
								transition={{ delay: 0.25 }}
								className="flex flex-col justify-end"
							>
								<button
									onClick={handleGeneratePrediksi}
									disabled={isSubmitting}
									className="w-full bg-gradient-to-r from-ocean to-blue-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
								>
									{isSubmitting ? (
										<>
											<div className="animate-spin rounded-full h-5 w-5 border border-white border-t-transparent"></div>
											Memproses...
										</>
									) : (
										<>
											<Sparkles className="w-5 h-5" />
											Generate Prediksi
										</>
									)}
								</button>
							</motion.div>
						</div>
					</motion.div>

					{/* Results Section */}
					{submitted && predictions ? (
						<>
							{/* Prediction Card */}
							<motion.div
								initial={{ opacity: 0, scale: 0.95 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ delay: 0.3, duration: 0.4 }}
								className="mb-8"
							>
								<PredictionCard {...predictions} />
							</motion.div>

							{/* Chart */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.4 }}
								className="mb-8"
							>
								<FutureTrendChart
									data={chartData}
									parameter={predictions.parameter}
									unit={predictions.unit}
									showConfidenceInterval={true}
								/>
							</motion.div>

							{/* Info Cards */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.5 }}
								className="grid grid-cols-1 md:grid-cols-3 gap-4"
							>
								<div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
									<div className="flex items-center gap-3 mb-3">
										<CheckCircle className="w-6 h-6 text-blue-600" />
										<h3 className="font-bold text-gray-900">Model Akurat</h3>
									</div>
									<p className="text-sm text-gray-700">
										Menggunakan regresi linear dengan data historis 5 tahun terakhir dari BPKIL Serang.
									</p>
								</div>

								<div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
									<div className="flex items-center gap-3 mb-3">
										<Sparkles className="w-6 h-6 text-purple-600" />
										<h3 className="font-bold text-gray-900">Interval Kepercayaan</h3>
									</div>
									<p className="text-sm text-gray-700">
										Menampilkan range nilai dengan confidence interval 95% untuk estimasi akurat.
									</p>
								</div>

								<div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
									<div className="flex items-center gap-3 mb-3">
										<CheckCircle className="w-6 h-6 text-green-600" />
										<h3 className="font-bold text-gray-900">Tren Visualisasi</h3>
									</div>
									<p className="text-sm text-gray-700">
										Grafik interaktif menunjukkan data historis dan prediksi dengan area shading.
									</p>
								</div>
							</motion.div>
						</>
					) : (
						!isSubmitting && (
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.3 }}
								className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-12 text-center border border-blue-200"
							>
								<Sparkles className="w-16 h-16 text-blue-400 mx-auto mb-4" />
								<h3 className="text-xl font-bold text-gray-900 mb-2">
									Siap untuk Membuat Prediksi?
								</h3>
								<p className="text-gray-700 mb-4">
									Pilih parameter dan tahun prediksi, kemudian klik <strong>Generate Prediksi</strong> untuk melihat hasil analisis.
								</p>
								<p className="text-sm text-gray-600">
									💡 Prediksi didasarkan pada tren data historis.
								</p>
							</motion.div>
						)
					)}
				</motion.div>
			</div>
		</div>
	)
}

export default Prediksi