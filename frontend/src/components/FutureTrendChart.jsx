import { motion } from 'framer-motion'
import {
	ResponsiveContainer,
	LineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	ReferenceLine,
	ComposedChart,
	Area,
	AreaChart,
} from 'recharts'

const FutureTrendChart = ({ data, parameter, unit = '', showConfidenceInterval = true }) => {
	// Split data into historical (black) and forecast (shaded)
	const historicalData = data.filter(d => !d.isForecast)
	const forecastData = data.filter(d => d.isForecast)

	// Combine for display
	const combinedData = [
		...historicalData,
		...forecastData,
	]

	const CustomTooltip = ({ active, payload, label }) => {
		if (active && payload && payload.length) {
			return (
				<motion.div
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 1, scale: 1 }}
					className="bg-white p-3 rounded-lg shadow-lg border border-gray-200"
				>
					<p className="text-sm font-semibold text-gray-900">{payload[0].payload.tahun}</p>
					<p className="text-sm text-blue-600 font-medium">
						Nilai: {payload[0].value.toFixed(2)} {unit}
					</p>
					{showConfidenceInterval && payload[0].payload.upper && (
						<>
							<p className="text-xs text-gray-600">
								Upper: {payload[0].payload.upper.toFixed(2)}
							</p>
							<p className="text-xs text-gray-600">
								Lower: {payload[0].payload.lower.toFixed(2)}
							</p>
						</>
					)}
					{payload[0].payload.isForecast && (
						<p className="text-xs text-orange-600 font-semibold mt-1">📊 Prediksi</p>
					)}
				</motion.div>
			)
		}
		return null
	}

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4 }}
			className="bg-white rounded-xl shadow-md p-6 border border-gray-200"
		>
			<div className="mb-6">
				<h3 className="text-xl font-bold text-gray-900 mb-2">
					Tren Prediksi {parameter}
				</h3>
				<p className="text-sm text-gray-600">
					Garis solid = Data historis | Garis putus-putus & area shading = Area prediksi dengan interval kepercayaan
				</p>
			</div>

			<div className="overflow-x-auto">
				<ResponsiveContainer width="100%" height={400} minWidth={400}>
					<ComposedChart data={combinedData}>
						<defs>
							<linearGradient id="confidenceGradient" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
								<stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
							</linearGradient>
							<linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="#ffa500" stopOpacity={0.2} />
								<stop offset="95%" stopColor="#ffa500" stopOpacity={0} />
							</linearGradient>
						</defs>

						<CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
						<XAxis
							dataKey="tahun"
							stroke="#9ca3af"
							style={{ fontSize: '12px' }}
						/>
						<YAxis
							stroke="#9ca3af"
							label={{ value: unit, angle: -90, position: 'insideLeft', offset: 10 }}
							style={{ fontSize: '12px' }}
						/>
						<Tooltip content={<CustomTooltip />} />
						<Legend
							wrapperStyle={{ paddingTop: '20px' }}
							iconType="line"
						/>

						{/* Confidence Interval Area */}
						{showConfidenceInterval && forecastData.length > 0 && (
							<>
								<Area
									type="monotone"
									dataKey="upper"
									fill="url(#confidenceGradient)"
									stroke="none"
									isAnimationActive={true}
									name="Upper Bound"
									style={{ display: 'none' }}
								/>
								<Area
									type="monotone"
									dataKey="lower"
									fill="url(#confidenceGradient)"
									stroke="none"
									isAnimationActive={true}
									name="Lower Bound"
									style={{ display: 'none' }}
								/>
							</>
						)}

						{/* Historical Data Line */}
						<Line
							type="monotone"
							dataKey="nilai"
							stroke="#0077b6"
							strokeWidth={2.5}
							dot={{ r: 4, fill: '#0077b6' }}
							activeDot={{ r: 6 }}
							isAnimationActive={true}
							name="Data Historis"
							connectNulls={true}
						/>

						{/* Forecast Line (Dashed) */}
						{forecastData.length > 0 && (
							<Line
								type="monotone"
								dataKey="nilai"
								stroke="#ff8c42"
								strokeWidth={2.5}
								strokeDasharray="5 5"
								dot={{ r: 4, fill: '#ff8c42' }}
								activeDot={{ r: 6 }}
								isAnimationActive={true}
								name="Prediksi"
								data={[historicalData[historicalData.length - 1], ...forecastData]}
								connectNulls={true}
							/>
						)}

						{/* Reference Line at transition */}
						{historicalData.length > 0 && forecastData.length > 0 && (
							<ReferenceLine
								x={historicalData[historicalData.length - 1].tahun}
								stroke="#9ca3af"
								strokeDasharray="3 3"
								label={{
									value: 'Titik Prediksi',
									position: 'top',
									fill: '#6b7280',
									fontSize: 12,
								}}
							/>
						)}
					</ComposedChart>
				</ResponsiveContainer>
			</div>

			{/* Info Box */}
			<div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
				<div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
					<p className="text-xs text-blue-600 font-medium mb-1">Data Historis</p>
					<p className="text-lg font-bold text-blue-900">{historicalData.length} tahun</p>
				</div>
				<div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
					<p className="text-xs text-orange-600 font-medium mb-1">Prediksi</p>
					<p className="text-lg font-bold text-orange-900">{forecastData.length} tahun</p>
				</div>
				<div className="bg-green-50 rounded-lg p-4 border border-green-200">
					<p className="text-xs text-green-600 font-medium mb-1">Jangkauan</p>
					<p className="text-lg font-bold text-green-900">
						{historicalData.length + forecastData.length} tahun
					</p>
				</div>
			</div>
		</motion.div>
	)
}

export default FutureTrendChart
