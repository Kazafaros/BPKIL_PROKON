import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'
import InteractiveMap from '../components/InteractiveMap'
import DynamicTable from '../components/DynamicTable'
import ParameterGraphs from '../components/ParameterGraphs'

// Dummy data - 30 hari terakhir dari berbagai lokasi
const generateDummyData = () => {
	const lokasi = ['Pantai Anyer', 'Muara Sunda', 'Pelabuhan Merak', 'Teluk Banten']
	const data = []

	const today = new Date()
	for (let i = 30; i >= 0; i--) {
		const date = new Date(today)
		date.setDate(date.getDate() - i)

		for (let l = 0; l < lokasi.length; l++) {
			const wqi = Math.floor(Math.random() * 40 + 50)
			data.push({
				id: data.length,
				tanggal: date.toISOString(),
				lokasi: lokasi[l],
				lat: -6.2 + (Math.random() - 0.5) * 0.5,
				lng: 105.85 + (Math.random() - 0.5) * 0.5,
				wqi: wqi,
				ph: Number((Math.random() * 2 + 6.5).toFixed(2)),
				do: Number((Math.random() * 4 + 3).toFixed(2)),
				suhu: Number((Math.random() * 10 + 25).toFixed(1)),
				salinitas: Number((Math.random() * 10 + 20).toFixed(2)),
				tss: Number((Math.random() * 30 + 10).toFixed(2)),
				amonia: Number((Math.random() * 0.5).toFixed(3)),
				ortofosfat: Number((Math.random() * 0.2).toFixed(3))
			})
		}
	}

	return data
}

const Monitoring = () => {
	const [monitoringData] = useState(generateDummyData())
	const [selectedLocation, setSelectedLocation] = useState('all')
	const [dateRange, setDateRange] = useState({ start: '', end: '' })
	const [activeView, setActiveView] = useState('overview')

	// Get unique lokasi
	const uniqueLokasi = useMemo(() => {
		return [...new Set(monitoringData.map(d => d.lokasi))]
	}, [monitoringData])

	// Filter data berdasarkan lokasi dan tanggal
	const filteredData = useMemo(() => {
		return monitoringData.filter(row => {
			const matchesLokasi = selectedLocation === 'all' || row.lokasi === selectedLocation

			let matchesDate = true
			if (dateRange.start) {
				matchesDate = new Date(row.tanggal) >= new Date(dateRange.start)
			}
			if (dateRange.end) {
				matchesDate = matchesDate && new Date(row.tanggal) <= new Date(dateRange.end)
			}

			return matchesLokasi && matchesDate
		})
	}, [monitoringData, selectedLocation, dateRange])

	// Column definitions untuk tabel
	const tableColumns = [
		{ key: 'tanggal', label: 'Tanggal', sortable: true, format: v => new Date(v).toLocaleDateString('id-ID') },
		{ key: 'lokasi', label: 'Lokasi', sortable: true },
		{ key: 'wqi', label: 'WQI', sortable: true },
		{ key: 'ph', label: 'pH', sortable: true },
		{ key: 'do', label: 'DO (mg/L)', sortable: true },
		{ key: 'suhu', label: 'Suhu (°C)', sortable: true },
		{ key: 'salinitas', label: 'Salinitas (‰)', sortable: true },
		{ key: 'tss', label: 'TSS (mg/L)', sortable: true }
	]

	return (
		<div className="min-h-screen bg-gray-50 py-8">
			<div className="container mx-auto px-4">
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
				>
					<h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
						Monitoring Kualitas Air
					</h1>
					<p className="text-gray-600 mb-8">
						Peta interaktif, tabel dinamis dan analisis grafik parameter kualitas air di pesisir Banten
					</p>
				</motion.div>

				{/* Controls */}
				<motion.div
					initial={{ opacity: 0, y: 15 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.1 }}
					className="bg-white rounded-xl shadow-md p-6 mb-8"
				>
					<h3 className="font-bold text-gray-900 mb-4">Filter Data</h3>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						{/* Lokasi Filter */}
						<div>
							<label className="block text-sm font-semibold text-gray-700 mb-2">Lokasi Pantau</label>
							<select
								value={selectedLocation}
								onChange={e => setSelectedLocation(e.target.value)}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean bg-white"
							>
								<option value="all">Semua Lokasi</option>
								{uniqueLokasi.map(lokasi => (
									<option key={lokasi} value={lokasi}>
										{lokasi}
									</option>
								))}
							</select>
						</div>

						{/* Date From */}
						<div>
							<label className="block text-sm font-semibold text-gray-700 mb-2">Dari Tanggal</label>
							<div className="relative">
								<Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
								<input
									type="date"
									value={dateRange.start}
									onChange={e => setDateRange({ ...dateRange, start: e.target.value })}
									className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean"
								/>
							</div>
						</div>

						{/* Date To */}
						<div>
							<label className="block text-sm font-semibold text-gray-700 mb-2">Sampai Tanggal</label>
							<div className="relative">
								<Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
								<input
									type="date"
									value={dateRange.end}
									onChange={e => setDateRange({ ...dateRange, end: e.target.value })}
									className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean"
								/>
							</div>
						</div>
					</div>

					{/* Info */}
					<div className="mt-4 p-3 bg-blue-50 rounded-lg">
						<p className="text-sm text-blue-800">
							<span className="font-bold">{filteredData.length}</span> data ditemukan
						</p>
					</div>
				</motion.div>

				{/* View Tabs */}
				<div className="flex gap-2 mb-8 border-b border-gray-300 pb-4">
					<button
						onClick={() => setActiveView('overview')}
						className={`px-6 py-2 font-semibold border-b-2 transition-all ${
							activeView === 'overview'
								? 'border-ocean text-ocean'
								: 'border-transparent text-gray-600 hover:text-ocean'
						}`}
					>
						 Peta Interaktif
					</button>
					<button
						onClick={() => setActiveView('analytics')}
						className={`px-6 py-2 font-semibold border-b-2 transition-all ${
							activeView === 'analytics'
								? 'border-ocean text-ocean'
								: 'border-transparent text-gray-600 hover:text-ocean'
						}`}
					>
						 Analisis parameter
					</button>
				</div>

				{/* Content */}
				{activeView === 'overview' && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.3 }}
						className="space-y-8"
					>
						{/* Map */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
						>
							<h2 className="text-2xl font-bold text-gray-900 mb-4">Peta Titik Pantau</h2>
							<InteractiveMap monitoringData={filteredData} />
						</motion.div>

						{/* Table */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.2 }}
						>
							<h2 className="text-2xl font-bold text-gray-900 mb-4">Tabel Data Detail</h2>
							<DynamicTable data={filteredData} columns={tableColumns} />
						</motion.div>
					</motion.div>
				)}

				{/* Analytics View */}
				{activeView === 'analytics' && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.3 }}
					>
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
						>
							<h2 className="text-2xl font-bold text-gray-900 mb-4">Grafik & Analisis Parameter</h2>
							<ParameterGraphs monitoringData={filteredData} />
						</motion.div>
					</motion.div>
				)}
			</div>
		</div>
	)
}

export default Monitoring
