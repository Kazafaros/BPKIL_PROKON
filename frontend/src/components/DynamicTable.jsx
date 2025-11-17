import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, Search, Download, X } from 'lucide-react'
import styles from './DynamicTable.module.css'

const DynamicTable = ({ data = [], columns = [] }) => {
	const [searchTerm, setSearchTerm] = useState('')
	const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
	const [filterLokasi, setFilterLokasi] = useState('all')

	// Get unique lokasi for filter
	const uniqueLokasi = useMemo(() => {
		return [...new Set(data.map(d => d.lokasi))]
	}, [data])

	// Filter data
	const filteredData = useMemo(() => {
		return data.filter(row => {
			const matchesSearch =
				searchTerm === '' ||
				Object.values(row)
					.join(' ')
					.toLowerCase()
					.includes(searchTerm.toLowerCase())

			const matchesLokasi = filterLokasi === 'all' || row.lokasi === filterLokasi

			return matchesSearch && matchesLokasi
		})
	}, [data, searchTerm, filterLokasi])

	// Sort data
	const sortedData = useMemo(() => {
		if (!sortConfig.key) return filteredData

		return [...filteredData].sort((a, b) => {
			const aVal = a[sortConfig.key]
			const bVal = b[sortConfig.key]

			if (aVal === null || aVal === undefined) return 1
			if (bVal === null || bVal === undefined) return -1

			if (typeof aVal === 'string') {
				return sortConfig.direction === 'asc'
					? aVal.localeCompare(bVal)
					: bVal.localeCompare(aVal)
			}

			return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal
		})
	}, [filteredData, sortConfig])

	// Function to determine cell color for highlighting extremes
	const getValueColor = (key, value) => {
		if (!value || isNaN(value)) return ''

		// Critical parameters - red if too high/low, green if good
		const ranges = {
			wqi: { good: [80, Infinity], warning: [60, 79], critical: [0, 59] },
			ph: { good: [6.5, 8.5], warning: [6, 9], critical: [0, 5.9] },
			do: { good: [5, Infinity], warning: [3, 4.9], critical: [0, 2.9] },
			suhu: { good: [25, 35], warning: [20, 39], critical: [0, 19] }
		}

		const range = ranges[key]
		if (!range) return ''

		if (value >= range.good[0] && value <= range.good[1]) {
			return 'bg-green-50 text-green-900 font-bold'
		} else if (value >= range.warning[0] && value <= range.warning[1]) {
			return 'bg-yellow-50 text-yellow-900 font-bold'
		} else {
			return 'bg-red-50 text-red-900 font-bold'
		}
	}

	// Sort handler
	const handleSort = (key) => {
		setSortConfig(prev => ({
			key,
			direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
		}))
	}

	// CSV export handler
	const handleExportCSV = () => {
		const headers = columns.map(col => col.label).join(',')
		const rows = sortedData.map(row =>
			columns
				.map(col => {
					const val = row[col.key]
					return typeof val === 'string' ? `"${val}"` : val
				})
				.join(',')
		)

		const csv = [headers, ...rows].join('\n')
		const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
		const link = document.createElement('a')
		const url = URL.createObjectURL(blob)

		link.setAttribute('href', url)
		link.setAttribute('download', `monitoring_${new Date().toISOString().split('T')[0]}.csv`)
		link.click()
	}

	const SortIcon = ({ columnKey }) => {
		if (sortConfig.key !== columnKey) return <ChevronUp className="w-4 h-4 text-gray-300" />
		return sortConfig.direction === 'asc' ? (
			<ChevronUp className="w-4 h-4 text-ocean" />
		) : (
			<ChevronDown className="w-4 h-4 text-ocean" />
		)
	}

	return (
		<div className="bg-white rounded-xl shadow-lg p-6">
			{/* Header with controls */}
			<div className="mb-6">
				<div className="flex flex-col md:flex-row gap-4 mb-4">
					{/* Search */}
					<div className="flex-1 relative">
						<Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
						<input
							type="text"
							placeholder="Cari lokasi, parameter..."
							value={searchTerm}
							onChange={e => setSearchTerm(e.target.value)}
							className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean"
						/>
					</div>

					{/* Lokasi Filter */}
					<select
						value={filterLokasi}
						onChange={e => setFilterLokasi(e.target.value)}
						className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ocean bg-white"
					>
						<option value="all">Semua Lokasi</option>
						{uniqueLokasi.map(lokasi => (
							<option key={lokasi} value={lokasi}>
								{lokasi}
							</option>
						))}
					</select>

					{/* Export Button */}
					<button
						onClick={handleExportCSV}
						className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
					>
						<Download className="w-4 h-4" />
						Export CSV
					</button>
				</div>

				{/* Results info */}
				<p className="text-sm text-gray-600">
					Menampilkan <span className="font-bold">{sortedData.length}</span> dari{' '}
					<span className="font-bold">{data.length}</span> data
				</p>
			</div>

			{/* Table */}
			<div className="overflow-x-auto">
				<table className="w-full text-sm">
					<thead className="bg-gray-100 sticky top-0">
						<tr>
							{columns.map(col => (
								<th
									key={col.key}
									onClick={() => col.sortable !== false && handleSort(col.key)}
									className={`px-4 py-3 text-left font-semibold text-gray-700 ${
										col.sortable !== false ? 'cursor-pointer hover:bg-gray-200' : ''
									}`}
								>
									<div className="flex items-center gap-2">
										<span>{col.label}</span>
										{col.sortable !== false && <SortIcon columnKey={col.key} />}
									</div>
								</th>
							))}
						</tr>
					</thead>
					<tbody className="divide-y divide-gray-200">
						{sortedData.length === 0 ? (
							<tr>
								<td colSpan={columns.length} className="px-4 py-8 text-center text-gray-500">
									Tidak ada data yang sesuai
								</td>
							</tr>
						) : (
							sortedData.map((row, idx) => (
								<tr key={idx} className="hover:bg-gray-50 transition-colors">
									{columns.map(col => {
										const value = row[col.key]
										const colorClass = getValueColor(col.key, value)

										return (
											<td key={`${idx}-${col.key}`} className={`px-4 py-3 ${colorClass}`}>
												{col.format
													? col.format(value)
													: typeof value === 'number'
													? value.toFixed(2)
													: value}
											</td>
										)
									})}
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>

			{/* Summary stats */}
			{sortedData.length > 0 && (
				<div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4 p-4 bg-gray-50 rounded-lg">
					<div>
						<p className="text-xs text-gray-600">Avg WQI</p>
						<p className="text-lg font-bold text-ocean">
							{(sortedData.reduce((sum, d) => sum + (d.wqi || 0), 0) / sortedData.length).toFixed(1)}
						</p>
					</div>
					<div>
						<p className="text-xs text-gray-600">Avg pH</p>
						<p className="text-lg font-bold text-ocean">
							{(sortedData.reduce((sum, d) => sum + (d.ph || 0), 0) / sortedData.length).toFixed(2)}
						</p>
					</div>
					<div>
						<p className="text-xs text-gray-600">Avg DO</p>
						<p className="text-lg font-bold text-ocean">
							{(sortedData.reduce((sum, d) => sum + (d.do || 0), 0) / sortedData.length).toFixed(2)} mg/L
						</p>
					</div>
					<div>
						<p className="text-xs text-gray-600">Avg Suhu</p>
						<p className="text-lg font-bold text-ocean">
							{(sortedData.reduce((sum, d) => sum + (d.suhu || 0), 0) / sortedData.length).toFixed(1)}°C
						</p>
					</div>
					<div>
						<p className="text-xs text-gray-600">Total Data</p>
						<p className="text-lg font-bold text-ocean">{sortedData.length}</p>
					</div>
				</div>
			)}
		</div>
	)
}

export default DynamicTable
