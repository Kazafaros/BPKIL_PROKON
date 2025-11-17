import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { Activity, Droplet, Sun, Waves, FlaskConical, TestTube, Filter, TrendingUp } from 'lucide-react'
import { api } from '../utils/api'
import SkeletonCard from '../components/SkeletonCard'
import SkeletonChart from '../components/SkeletonChart'
import DashboardSummary from '../components/DashboardSummary'
import MiniChart from '../components/MiniChart'

const Dashboard = () => {
	const [records, setRecords] = useState([])
	const [selectedYear, setSelectedYear] = useState(null)
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState(null)
	const [activeTab, setActiveTab] = useState('ringkasan')
	
	// OLAP States
	const [locations, setLocations] = useState([])
	const [selectedLocation, setSelectedLocation] = useState('')
	const [selectedParameter, setSelectedParameter] = useState('Salinitas')
	const [olapData, setOlapData] = useState([])
	const [olapAverage, setOlapAverage] = useState(0)
	const [filterLoading, setFilterLoading] = useState(false)

	const parameterList = ['Salinitas', 'Kecerahan', 'DO', 'TSS', 'Amonia', 'Ortofosfat']
	
	const PARAMETERS = [
		{ value: 'Salinitas', label: 'Salinitas (‰)' },
		{ value: 'Kecerahan', label: 'Kecerahan (m)' },
		{ value: 'DO', label: 'DO (mg/L)' },
		{ value: 'TSS', label: 'TSS (mg/L)' },
		{ value: 'Amonia', label: 'Amonia (mg/L NH3-N)' },
		{ value: 'Ortofosfat', label: 'Ortofosfat (mg/L)' }
	]

	useEffect(() => {
		const fetchData = async () => {
			try {
				setLoading(true)
				const response = await api.getDataKualitasAir()
				if (!response.success) {
					throw new Error(response.message || 'Gagal mengambil data kualitas air')
				}

				const sorted = response.data.sort((a, b) => a.tahun - b.tahun)
				setRecords(sorted)

				// Extract unique locations for OLAP
				const uniqueLocations = Array.from(
					new Set(sorted.map(item => item.lokasi))
				).sort()
				setLocations(uniqueLocations)
				setSelectedLocation(uniqueLocations[0] || '')

				if (sorted.length > 0) {
					const years = Array.from(new Set(sorted.map(rec => rec.tahun))).sort((a, b) => a - b)
					setSelectedYear(years[years.length - 1])
				}

				setError(null)
			} catch (err) {
				setError(err.message)
			} finally {
				setLoading(false)
			}
		}

		fetchData()
	}, [])

	// Fetch OLAP data when location or parameter changes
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
				setOlapAverage(response.average || 0)
				setError(null)
			} catch (err) {
				setError(err.message)
			} finally {
				setFilterLoading(false)
			}
		}

		if (activeTab === 'olap') {
			fetchAnalytics()
		}
	}, [selectedLocation, selectedParameter, activeTab])

	const availableYears = useMemo(() => {
		return Array.from(new Set(records.map(rec => rec.tahun))).sort((a, b) => a - b)
	}, [records])

	const yearRecords = useMemo(() => {
		if (!selectedYear) return []
		return records.filter(rec => rec.tahun === selectedYear)
	}, [records, selectedYear])

	const computeAverage = (parameter) => {
		if (yearRecords.length === 0) return 0
		const values = yearRecords
			.map(rec => rec.parameters[parameter]?.nilai)
			.filter(value => value !== undefined && value !== null)

		if (values.length === 0) return 0
		return Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 100) / 100
	}

	const chartData = useMemo(() => {
		const years = Array.from(new Set(records.map(rec => rec.tahun))).sort((a, b) => a - b)
		return years.map(year => {
			const byYear = records.filter(rec => rec.tahun === year)
			const averageForParam = (parameter) => {
				const values = byYear
					.map(rec => rec.parameters[parameter]?.nilai)
					.filter(value => value !== undefined && value !== null)
				if (values.length === 0) return 0
				return Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 100) / 100
			}

			return {
				tahun: year,
				Salinitas: averageForParam('Salinitas'),
				DO: averageForParam('DO'),
				TSS: averageForParam('TSS')
			}
		})
	}, [records])

	// OLAP Chart Data
	const olapChartData = useMemo(() => {
		return olapData.map(item => ({
			tahun: item.tahun,
			nilai: Math.round(item.nilai * 100) / 100
		}))
	}, [olapData])

	const statCards = [
		{ key: 'Salinitas', icon: Droplet, unit: '‰' },
		{ key: 'Kecerahan', icon: Sun, unit: 'm' },
		{ key: 'DO', icon: Activity, unit: 'mg/L' },
		{ key: 'TSS', icon: Waves, unit: 'mg/L' },
		{ key: 'Amonia', icon: FlaskConical, unit: 'mg/L' },
		{ key: 'Ortofosfat', icon: TestTube, unit: 'mg/L' },
	]

	return (
		<div className="min-h-screen bg-gray-50 py-8">
			<div className="container mx-auto px-4">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
				>
					<h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
						Dashboard Monitoring
					</h1>
					<p className="text-gray-600 mb-6">
						Ringkasan data kualitas air berdasarkan pengukuran parameter kimia dan fisika
					</p>

					{/* Tab Buttons */}
					<div className="flex gap-4 mb-8 border-b border-gray-300">
						<button
							onClick={() => setActiveTab('ringkasan')}
							className={`px-6 py-3 font-semibold border-b-2 transition-all ${
								activeTab === 'ringkasan'
									? 'border-ocean text-ocean'
									: 'border-transparent text-gray-600 hover:text-ocean'
							}`}
						>
							 Ringkasan
						</button>
						<button
							onClick={() => setActiveTab('detail')}
							className={`px-6 py-3 font-semibold border-b-2 transition-all ${
								activeTab === 'detail'
									? 'border-ocean text-ocean'
									: 'border-transparent text-gray-600 hover:text-ocean'
							}`}
						>
							Tren Tahunan
						</button>
						<button
							onClick={() => setActiveTab('olap')}
							className={`px-6 py-3 font-semibold border-b-2 transition-all ${
								activeTab === 'olap'
									? 'border-ocean text-ocean'
									: 'border-transparent text-gray-600 hover:text-ocean'
							}`}
						>
							 Dashboar OLAP 
						</button>
					</div>

					{loading ? (
						<div className="bg-white rounded-xl shadow-md p-6 mb-8">
							<p className="text-gray-500">Memuat data kualitas air...</p>
						</div>
					) : error ? (
						<div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-6 mb-8">
							<p>{error}</p>
						</div>
					) : records.length === 0 ? (
						<div className="bg-white rounded-xl shadow-md p-6 mb-8">
							<p className="text-gray-500">Belum ada data kualitas air yang tersedia.</p>
						</div>
					) : (
						<>
							{/* TAB 1: RINGKASAN */}
							{activeTab === 'ringkasan' && (
								<motion.div
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.3 }}
								>
									<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
										<DashboardSummary
											title="Kualitas Air Hari Ini"
											value="75"
											unit="WQI"
											description="Status kualitas air hari ini"
											icon={Droplet}
											status="success"
											bgGradient="from-blue-500 to-blue-600"
											iconColor="text-blue-600"
											chartColor="#0077b6"
											trend="up"
											trendValue="+2.5%"
										/>
										<DashboardSummary
											title="Parameter Paling Kritis"
											value="65"
											unit="mg/L"
											description="TSS (Total Suspended Solids)"
											icon={Activity}
											status="critical"
											bgGradient="from-orange-500 to-red-600"
											iconColor="text-orange-600"
											chartColor="#ff6b6b"
											trend="down"
											trendValue="-1.2%"
										/>
										<DashboardSummary
											title="Total Titik Pantau"
											value="8"
											unit="titik"
											description="Lokasi monitoring aktif"
											icon={Sun}
											status="success"
											bgGradient="from-green-500 to-emerald-600"
											iconColor="text-green-600"
											chartColor="#06d6a0"
											trend="up"
											trendValue="+0.5%"
										/>
										<DashboardSummary
											title="Tren Minggu Ini"
											value="3.2"
											unit="%"
											description="Perubahan rata-rata parameter"
											icon={Waves}
											status="success"
											bgGradient="from-purple-500 to-indigo-600"
											iconColor="text-purple-600"
											chartColor="#6366f1"
											trend="up"
											trendValue="+0.8%"
										/>
									</div>
								</motion.div>
							)}

							{/* TAB 2: DETAIL */}
							{activeTab === 'detail' && (
								<motion.div
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.3 }}
								>
							{/* Year Filter */}
							<div className="flex flex-wrap gap-2 mb-8">
								{availableYears.map(year => (
									<button
										key={year}
										onClick={() => setSelectedYear(year)}
										className={`px-4 py-2 rounded-lg font-medium transition-colors ${
											selectedYear === year
												? 'bg-ocean text-white'
												: 'bg-white text-gray-700 hover:bg-gray-100'
										}`}
									>
										{year}
									</button>
								))}
							</div>

							{/* Stats Cards */}
							<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
								{statCards.map((stat, index) => {
									const Icon = stat.icon
									const value = computeAverage(stat.key)
									return (
										<motion.div
											key={stat.key}
											initial={{ opacity: 0, y: 20 }}
											animate={{ opacity: 1, y: 0 }}
											transition={{ delay: index * 0.1 }}
											className="bg-white p-4 rounded-xl shadow-md"
										>
											<div className="flex items-center justify-between mb-2">
												<Icon className="w-5 h-5 text-ocean" />
												<span className="text-xs text-gray-500">{stat.key}</span>
											</div>
											<p className="text-2xl font-bold text-gray-900">
												{value}
												{stat.unit && (
													<span className="text-sm font-normal text-gray-500 ml-1">{stat.unit}</span>
												)}
											</p>
										</motion.div>
									)
								})}
							</div>

				{/* Chart and Map Grid */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.3 }}
						className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md"
					>
						<h3 className="text-xl font-bold text-gray-900 mb-4">
							Tren Parameter Utama (Salinitas, DO, TSS)
						</h3>
						<ResponsiveContainer width="100%" height={300}>
							<LineChart data={chartData}>
								<CartesianGrid strokeDasharray="3 3" />
								<XAxis dataKey="tahun" />
								<YAxis />
								<Tooltip />
								<Legend />
								<Line type="monotone" dataKey="Salinitas" stroke="#0077b6" strokeWidth={2} name="Salinitas (‰)" />
								<Line type="monotone" dataKey="DO" stroke="#00b4d8" strokeWidth={2} name="DO (mg/L)" />
								<Line type="monotone" dataKey="TSS" stroke="#06d6a0" strokeWidth={2} name="TSS (mg/L)" />
							</LineChart>
						</ResponsiveContainer>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: 0.4 }}
						className="bg-white p-6 rounded-xl shadow-md"
					>
						<h3 className="text-xl font-bold text-gray-900 mb-4">
							Lokasi Titik Pengamatan {selectedYear}
						</h3>
						{yearRecords.length > 0 && yearRecords.some(r => r.koordinat?.lat && r.koordinat?.lng) ? (
							<div className="h-[300px] rounded-lg overflow-hidden">
								<MapContainer
									center={[-6.2, 105.85]}
									zoom={9}
									style={{ height: '100%', width: '100%' }}
								>
									<TileLayer
										attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
										url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
									/>
									{yearRecords.map((rec, index) => {
										if (!rec.koordinat?.lat || !rec.koordinat?.lng) return null
										return (
											<Marker key={`${rec.lokasi}-${index}`} position={[rec.koordinat.lat, rec.koordinat.lng]}>
												<Popup>
													<div>
														<p className="font-semibold">{rec.lokasi}</p>
														<p className="text-sm text-gray-600">Tahun {rec.tahun}</p>
														<p className="text-sm text-gray-600">
															WQI: {rec.summary.wqi || 'N/A'} ({rec.summary.kategori || 'N/A'})
														</p>
													</div>
												</Popup>
											</Marker>
										)
									})}
								</MapContainer>
							</div>
						) : (
							<div className="h-[300px] rounded-lg bg-gray-100 flex items-center justify-center">
								<p className="text-gray-500 text-center">
									Koordinat lokasi tidak tersedia untuk tahun {selectedYear}
								</p>
							</div>
						)}
					</motion.div>
				</div>							{/* Data Table */}
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.5 }}
								className="bg-white rounded-xl shadow-md overflow-hidden"
							>
								<div className="p-6">
									<h3 className="text-xl font-bold text-gray-900 mb-4">
										Data Monitoring Detail {selectedYear}
									</h3>
									<div className="overflow-x-auto">
										<table className="w-full text-sm">
											<thead className="bg-gray-50">
												<tr>
													<th className="px-4 py-3 text-left font-semibold text-gray-700">Lokasi</th>
													<th className="px-4 py-3 text-left font-semibold text-gray-700">WQI</th>
													<th className="px-4 py-3 text-left font-semibold text-gray-700">Kategori</th>
													{parameterList.map(param => (
														<th key={param} className="px-4 py-3 text-left font-semibold text-gray-700">
															{param}
														</th>
													))}
												</tr>
											</thead>
											<tbody className="divide-y divide-gray-200">
												{yearRecords.map((row, index) => (
													<tr key={index} className="hover:bg-gray-50">
														<td className="px-4 py-3 text-gray-900 font-medium">{row.lokasi}</td>
														<td className="px-4 py-3 text-gray-600">{row.summary.wqi}</td>
														<td className="px-4 py-3">
															<span
																className={`px-2 py-1 rounded-full text-xs font-medium ${
																	row.summary.kategori === 'Sangat Baik'
																		? 'bg-green-100 text-green-800'
																		: row.summary.kategori === 'Baik'
																		? 'bg-emerald-100 text-emerald-800'
																		: row.summary.kategori === 'Sedang'
																		? 'bg-yellow-100 text-yellow-800'
																		: 'bg-red-100 text-red-800'
																}`}
															>
																{row.summary.kategori}
															</span>
														</td>
														{parameterList.map(param => (
															<td key={param} className="px-4 py-3 text-gray-600">
																{row.parameters[param]?.nilai ?? '-'}
															</td>
														))}
													</tr>
												))}
											</tbody>
										</table>
									</div>
								</div>
							</motion.div>
							</motion.div>
							)}

							{/* TAB 3: OLAP ANALITIK */}
							{activeTab === 'olap' && (
								<motion.div
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.3 }}
								>
									{/* Filter Controls */}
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
										<>
											<SkeletonChart className="mb-8" />
											<SkeletonCard count={2} className="mb-8" />
										</>
									) : (
										<>
											{/* Stats Section */}
											<motion.div
												initial={{ opacity: 0, y: 20 }}
												animate={{ opacity: 1, y: 0 }}
												transition={{ delay: 0.3 }}
												className="bg-white p-6 rounded-xl shadow-md mb-8"
											>
												<div className="flex items-center justify-between mb-6">
													<h3 className="text-xl font-bold text-gray-900">
														Rangkuman Parameter {selectedParameter} ({selectedLocation})
													</h3>
													<span className="text-sm text-gray-600">
														Rata-rata: <strong className="text-ocean">{olapAverage}</strong>
													</span>
												</div>

												{/* Chart */}
												<ResponsiveContainer width="100%" height={320}>
													<BarChart data={olapChartData}>
														<CartesianGrid strokeDasharray="3 3" />
														<XAxis dataKey="tahun" />
														<YAxis />
														<Tooltip />
														<Legend />
														<Bar 
															dataKey="nilai" 
															fill="#0077b6" 
															name={PARAMETERS.find(p => p.value === selectedParameter)?.label || 'Nilai'} 
														/>
													</BarChart>
												</ResponsiveContainer>
											</motion.div>

											{/* Data Table */}
											<motion.div
												initial={{ opacity: 0, y: 20 }}
												animate={{ opacity: 1, y: 0 }}
												transition={{ delay: 0.4 }}
												className="bg-white p-6 rounded-xl shadow-md"
											>
												<h3 className="text-xl font-bold text-gray-900 mb-4">
													Detail Data Tahunan
												</h3>
												<div className="overflow-x-auto">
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
											</motion.div>
										</>
									)}
								</motion.div>
							)}
						</>
					)}
				</motion.div>
			</div>
		</div>
	)
}

export default Dashboard