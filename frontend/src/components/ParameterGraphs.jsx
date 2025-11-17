import { useState } from 'react'
import {
	LineChart, Line, ScatterChart, Scatter, RadarChart, Radar, XAxis, YAxis, CartesianGrid,
	Tooltip, Legend, ResponsiveContainer, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts'
import { motion } from 'framer-motion'
import styles from './ParameterGraphs.module.css'

const ParameterGraphs = ({ monitoringData = [] }) => {
	const [activeChart, setActiveChart] = useState('trend')

	// Prepare trend data (30 days)
	const trendData = monitoringData
		.sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal))
		.slice(-30)
		.map(d => ({
			tanggal: new Date(d.tanggal).toLocaleDateString('id-ID', { month: 'short', day: 'numeric' }),
			ph: d.ph,
			do: d.do,
			suhu: d.suhu,
			salinitas: d.salinitas,
			wqi: d.wqi
		}))

	// Prepare scatter data for parameter correlation
	const scatterData = monitoringData
		.filter(d => d.ph && d.do && d.suhu && d.salinitas)
		.slice(-20)
		.map((d, idx) => ({
			ph: d.ph,
			do: d.do,
			suhu: d.suhu,
			salinitas: d.salinitas,
			wqi: d.wqi,
			lokasi: d.lokasi
		}))

	// Prepare radar data (quality index by parameter)
	const radarData = [
		{
			parameter: 'pH',
			value: monitoringData.length > 0
				? Math.min(
					100,
					(monitoringData.reduce((sum, d) => sum + (d.ph || 0), 0) / monitoringData.length / 14) * 100
				)
				: 0
		},
		{
			parameter: 'DO',
			value: monitoringData.length > 0
				? Math.min(
					100,
					(monitoringData.reduce((sum, d) => sum + (d.do || 0), 0) / monitoringData.length / 10) * 100
				)
				: 0
		},
		{
			parameter: 'Suhu',
			value: monitoringData.length > 0
				? Math.min(
					100,
					(monitoringData.reduce((sum, d) => sum + (d.suhu || 0), 0) / monitoringData.length / 40) * 100
				)
				: 0
		},
		{
			parameter: 'Salinitas',
			value: monitoringData.length > 0
				? Math.min(
					100,
					(monitoringData.reduce((sum, d) => sum + (d.salinitas || 0), 0) / monitoringData.length / 35) * 100
				)
				: 0
		},
		{
			parameter: 'WQI',
			value: monitoringData.length > 0
				? monitoringData.reduce((sum, d) => sum + (d.wqi || 0), 0) / monitoringData.length
				: 0
		}
	]

	const chartContainerClass = 'bg-white p-6 rounded-xl shadow-lg'

	return (
		<div className="space-y-6">
			{/* Tab buttons */}
			<div className="flex gap-2 border-b border-gray-300 pb-4">
				<button
					onClick={() => setActiveChart('trend')}
					className={`px-6 py-2 font-semibold border-b-2 transition-all ${
						activeChart === 'trend'
							? 'border-ocean text-ocean'
							: 'border-transparent text-gray-600 hover:text-ocean'
					}`}
				>
					📈 Tren 30 Hari
				</button>
				<button
					onClick={() => setActiveChart('correlation')}
					className={`px-6 py-2 font-semibold border-b-2 transition-all ${
						activeChart === 'correlation'
							? 'border-ocean text-ocean'
							: 'border-transparent text-gray-600 hover:text-ocean'
					}`}
				>
					🔗 Korelasi
				</button>
				<button
					onClick={() => setActiveChart('radar')}
					className={`px-6 py-2 font-semibold border-b-2 transition-all ${
						activeChart === 'radar'
							? 'border-ocean text-ocean'
							: 'border-transparent text-gray-600 hover:text-ocean'
					}`}
				>
					🎯 Radar Indeks
				</button>
			</div>

			{/* Chart 1: Trend Line */}
			{activeChart === 'trend' && (
				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.3 }}
					className={chartContainerClass}
				>
					<h3 className="text-xl font-bold text-gray-900 mb-4">
						Tren Parameter 30 Hari Terakhir
					</h3>
					{trendData.length === 0 ? (
						<div className="h-[400px] flex items-center justify-center text-gray-500">
							Belum ada data untuk 30 hari terakhir
						</div>
					) : (
						<ResponsiveContainer width="100%" height={400}>
							<LineChart data={trendData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
								<CartesianGrid strokeDasharray="3 3" />
								<XAxis dataKey="tanggal" angle={-45} textAnchor="end" height={80} />
								<YAxis />
								<Tooltip
									contentStyle={{ backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: '8px' }}
									formatter={value => value.toFixed(2)}
								/>
								<Legend />
								<Line
									type="monotone"
									dataKey="ph"
									stroke="#0077b6"
									dot={false}
									strokeWidth={2}
									name="pH"
									isAnimationActive={true}
								/>
								<Line
									type="monotone"
									dataKey="do"
									stroke="#00b4d8"
									dot={false}
									strokeWidth={2}
									name="DO (mg/L)"
									isAnimationActive={true}
								/>
								<Line
									type="monotone"
									dataKey="suhu"
									stroke="#ffd60a"
									dot={false}
									strokeWidth={2}
									name="Suhu (°C)"
									isAnimationActive={true}
								/>
								<Line
									type="monotone"
									dataKey="salinitas"
									stroke="#06d6a0"
									dot={false}
									strokeWidth={2}
									name="Salinitas (‰)"
									isAnimationActive={true}
								/>
							</LineChart>
						</ResponsiveContainer>
					)}
				</motion.div>
			)}

			{/* Chart 2: Scatter Correlation */}
			{activeChart === 'correlation' && (
				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.3 }}
					className={chartContainerClass}
				>
					<h3 className="text-xl font-bold text-gray-900 mb-4">
						Korelasi Antar Parameter (DO vs pH)
					</h3>
					{scatterData.length === 0 ? (
						<div className="h-[400px] flex items-center justify-center text-gray-500">
							Belum ada data lengkap untuk analisis korelasi
						</div>
					) : (
						<>
							<ResponsiveContainer width="100%" height={400}>
								<ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
									<CartesianGrid strokeDasharray="3 3" />
									<XAxis type="number" dataKey="ph" name="pH" />
									<YAxis type="number" dataKey="do" name="DO (mg/L)" />
									<Tooltip cursor={{ strokeDasharray: '3 3' }} />
									<Legend />
									<Scatter
										name="DO vs pH"
										data={scatterData}
										fill="#0077b6"
										shape="circle"
										isAnimationActive={true}
									/>
								</ScatterChart>
							</ResponsiveContainer>

							{/* Correlation insights */}
							<div className="mt-6 grid grid-cols-2 gap-4 bg-blue-50 p-4 rounded-lg">
								<div>
									<p className="text-xs text-gray-600">Korelasi pH-DO</p>
									<p className="text-sm font-bold text-blue-600">
										{(() => {
											const avgPh =
												scatterData.reduce((sum, d) => sum + d.ph, 0) / scatterData.length
											const avgDo =
												scatterData.reduce((sum, d) => sum + d.do, 0) / scatterData.length

											const covariance =
												scatterData.reduce(
													(sum, d) => sum + (d.ph - avgPh) * (d.do - avgDo),
													0
												) / scatterData.length

											const stdPh = Math.sqrt(
												scatterData.reduce((sum, d) => sum + Math.pow(d.ph - avgPh, 2), 0) /
													scatterData.length
											)
											const stdDo = Math.sqrt(
												scatterData.reduce((sum, d) => sum + Math.pow(d.do - avgDo, 2), 0) /
													scatterData.length
											)

											const correlation = covariance / (stdPh * stdDo)
											return isNaN(correlation) ? 'N/A' : correlation.toFixed(2)
										})()}
									</p>
								</div>
								<div>
									<p className="text-xs text-gray-600">Tren</p>
									<p className="text-sm font-bold text-blue-600">
										{scatterData[scatterData.length - 1].do >
										scatterData[0].do
											? '↑ Meningkat'
											: '↓ Menurun'}
									</p>
								</div>
							</div>
						</>
					)}
				</motion.div>
			)}

			{/* Chart 3: Radar Chart */}
			{activeChart === 'radar' && (
				<motion.div
					initial={{ opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.3 }}
					className={chartContainerClass}
				>
					<h3 className="text-xl font-bold text-gray-900 mb-4">
						Radar Indeks Kualitas Air
					</h3>
					{radarData.every(d => d.value === 0) ? (
						<div className="h-[400px] flex items-center justify-center text-gray-500">
							Belum ada data untuk radar chart
						</div>
					) : (
						<ResponsiveContainer width="100%" height={400}>
							<RadarChart data={radarData}>
								<PolarGrid />
								<PolarAngleAxis dataKey="parameter" />
								<PolarRadiusAxis angle={90} domain={[0, 100]} />
								<Radar
									name="Skor Kualitas"
									dataKey="value"
									stroke="#0077b6"
									fill="#00b4d8"
									fillOpacity={0.6}
									isAnimationActive={true}
								/>
								<Tooltip formatter={value => value.toFixed(1)} />
								<Legend />
							</RadarChart>
						</ResponsiveContainer>
					)}

					{/* Quality insights */}
					<div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-3">
						{radarData.map((item, idx) => (
							<div key={idx} className="bg-gray-50 p-3 rounded-lg text-center">
								<p className="text-xs text-gray-600 font-semibold">{item.parameter}</p>
								<p className="text-lg font-bold text-ocean">
									{item.value.toFixed(1)}%
								</p>
								<p className="text-xs text-gray-500 mt-1">
									{item.value >= 75 ? '✓ Baik' : item.value >= 50 ? '⚠ Cukup' : '✗ Kurang'}
								</p>
							</div>
						))}
					</div>
				</motion.div>
			)}
		</div>
	)
}

export default ParameterGraphs
