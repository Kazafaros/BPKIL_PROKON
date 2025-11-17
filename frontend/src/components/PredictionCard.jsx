import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

const PredictionCard = ({ parameter, year, value, confidenceInterval, trend, confidence, unit }) => {
	const [lower, upper] = confidenceInterval
	const isPositiveTrend = trend > 0
	const TrendIcon = isPositiveTrend ? TrendingUp : TrendingDown

	// Determine color based on trend
	const getTrendColor = () => {
		if (isPositiveTrend) {
			return 'from-green-500 to-emerald-600'
		}
		return 'from-red-500 to-orange-600'
	}

	const getTrendTextColor = () => {
		if (isPositiveTrend) {
			return 'text-green-600'
		}
		return 'text-red-600'
	}

	return (
		<motion.div
			initial={{ opacity: 0, scale: 0.95, y: 20 }}
			animate={{ opacity: 1, scale: 1, y: 0 }}
			transition={{ duration: 0.4 }}
			whileHover={{ y: -5, transition: { duration: 0.2 } }}
			className="bg-white rounded-xl shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow"
		>
			{/* Header */}
			<div className="flex items-start justify-between mb-4">
				<div>
					<p className="text-sm font-medium text-gray-600 mb-1">{parameter}</p>
					<p className="text-xs text-gray-500">Prediksi Tahun {year}</p>
				</div>
				<TrendIcon className={`w-5 h-5 ${getTrendTextColor()}`} />
			</div>

			{/* Main Value */}
			<div className="mb-4">
				<p className="text-3xl font-bold text-gray-900">
					{value.toFixed(2)}
					{unit && <span className="text-sm font-normal text-gray-500 ml-1">{unit}</span>}
				</p>
			</div>

			{/* Gradient Bar */}
			<div className={`h-2 rounded-full bg-gradient-to-r ${getTrendColor()} mb-4 opacity-80`}></div>

			{/* Confidence Interval */}
			<div className="mb-4 p-3 bg-gray-50 rounded-lg">
				<p className="text-xs font-medium text-gray-600 mb-1">Interval Kepercayaan (95%)</p>
				<p className="text-sm text-gray-900">
					{lower.toFixed(2)} — {upper.toFixed(2)} {unit}
				</p>
			</div>

			{/* Confidence Level */}
			<div className="flex items-center justify-between">
				<div className="flex items-center gap-2">
					<AlertCircle className="w-4 h-4 text-yellow-600" />
					<span className="text-xs text-gray-600">Confidence</span>
				</div>
				<div className="flex items-center gap-2">
					<div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
						<motion.div
							initial={{ width: 0 }}
							animate={{ width: `${confidence}%` }}
							transition={{ delay: 0.3, duration: 0.6 }}
							className={`h-full bg-gradient-to-r ${getTrendColor()}`}
						></motion.div>
					</div>
					<span className="text-xs font-semibold text-gray-700 w-8">{confidence}%</span>
				</div>
			</div>

			{/* Trend Info */}
			<div className={`mt-4 p-3 rounded-lg ${isPositiveTrend ? 'bg-green-50' : 'bg-red-50'}`}>
				<p className={`text-xs font-medium ${getTrendTextColor()}`}>
					{isPositiveTrend ? '📈 Tren Meningkat' : '📉 Tren Menurun'} ({Math.abs(trend).toFixed(2)}%)
				</p>
			</div>
		</motion.div>
	)
}

export default PredictionCard
