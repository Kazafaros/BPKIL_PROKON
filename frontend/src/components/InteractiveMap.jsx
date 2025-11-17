import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { useState, useMemo, useEffect } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import styles from './InteractiveMap.module.css'

// Function to determine marker color based on status
const getStatusColor = (wqi) => {
	if (wqi >= 80) return '#06d6a0' // Good - Green
	if (wqi >= 60) return '#ffd60a' // Warning - Yellow
	return '#ef476f' // Critical - Red
}

// Create custom icon with status color
const createCustomIcon = (color) => {
	return L.divIcon({
		className: 'custom-marker',
		html: `<div style="background-color: ${color}; border: 3px solid white; border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 4px rgba(0,0,0,0.3); cursor: pointer;"><span style="color: white; font-weight: bold; font-size: 12px;">📍</span></div>`,
		iconSize: [32, 32],
		iconAnchor: [16, 32],
		popupAnchor: [0, -32]
	})
}

// Legend Control Component
const LegendControl = () => {
	const map = useMap()

	useEffect(() => {
		const legendDiv = L.DomUtil.create('div', 'leaflet-control leaflet-bar')
		legendDiv.innerHTML = `
			<div style="
				background: white;
				padding: 16px;
				border-radius: 8px;
				box-shadow: 0 2px 6px rgba(0,0,0,0.2);
				font-family: system-ui, -apple-system, sans-serif;
				max-width: 280px;
			">
				<h4 style="
					font-weight: bold;
					font-size: 14px;
					color: #111;
					margin: 0 0 12px 0;
					display: flex;
					align-items: center;
					gap: 8px;
				">
					<span></span> Legenda 
				</h4>
				<div style="border-top: 1px solid #e5e7eb; padding-top: 12px; display: flex; flex-direction: column; gap: 12px;">
					<div style="display: flex; gap: 12px; align-items: flex-start;">
						<div style="
							width: 20px;
							height: 20px;
							border-radius: 50%;
							background-color: #06d6a0;
							flex-shrink: 0;
							margin-top: 2px;
						"></div>
						<div>
							<p style="font-weight: 600; font-size: 13px; color: #15803d; margin: 0;"> Baik</p>
							<p style="font-size: 12px; color: #666; margin: 4px 0 0 0;">WQI ≥ 80</p>
						</div>
					</div>
					<div style="display: flex; gap: 12px; align-items: flex-start;">
						<div style="
							width: 20px;
							height: 20px;
							border-radius: 50%;
							background-color: #ffd60a;
							flex-shrink: 0;
							margin-top: 2px;
						"></div>
						<div>
							<p style="font-weight: 600; font-size: 13px; color: #854d0e; margin: 0;"> Waspada</p>
							<p style="font-size: 12px; color: #666; margin: 4px 0 0 0;">WQI 60-79</p>
						</div>
					</div>
					<div style="display: flex; gap: 12px; align-items: flex-start;">
						<div style="
							width: 20px;
							height: 20px;
							border-radius: 50%;
							background-color: #ef476f;
							flex-shrink: 0;
							margin-top: 2px;
						"></div>
						<div>
							<p style="font-weight: 600; font-size: 13px; color: #991b1b; margin: 0;"> Buruk</p>
							<p style="font-size: 12px; color: #666; margin: 4px 0 0 0;">WQI < 60</p>
						</div>
					</div>
				</div>
				<div style="
					font-size: 11px;
					color: #999;
					margin-top: 12px;
					padding-top: 12px;
					border-top: 1px solid #e5e7eb;
				">
				
				</div>
			</div>
		`

		const legendControl = L.Control.extend({
			onAdd: function () {
				return legendDiv
			}
		})

		const control = new legendControl({ position: 'topright' })
		control.addTo(map)

		return () => {
			control.remove()
		}
	}, [map])

	return null
}

const InteractiveMap = ({ monitoringData = [], onMarkerClick = null }) => {
	const [selectedMarker, setSelectedMarker] = useState(null)

	const mapCenter = useMemo(() => {
		if (monitoringData.length === 0) return [-6.2, 105.85]
		const avgLat = monitoringData.reduce((sum, d) => sum + (d.lat || 0), 0) / monitoringData.length
		const avgLng = monitoringData.reduce((sum, d) => sum + (d.lng || 0), 0) / monitoringData.length
		return [avgLat, avgLng]
	}, [monitoringData])

	const handleMarkerClick = (data) => {
		setSelectedMarker(data)
		if (onMarkerClick) onMarkerClick(data)
	}

	return (
		<div className="w-full h-[500px] rounded-xl shadow-lg overflow-hidden">
			<MapContainer
				center={mapCenter}
				zoom={10}
				style={{ height: '100%', width: '100%' }}
				className="z-0"
			>
				<TileLayer
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>

				{/* Add Legend Control */}
				<LegendControl />

				{/* Render markers for each monitoring point */}
				{monitoringData.map((data, idx) => {
					if (!data.lat || !data.lng) return null

					const color = getStatusColor(data.wqi)
					const statusText = data.wqi >= 80 ? ' Baik' : data.wqi >= 60 ? ' Waspada' : ' Buruk'

					return (
						<Marker
							key={idx}
							position={[data.lat, data.lng]}
							icon={createCustomIcon(color)}
							eventHandlers={{
								click: () => handleMarkerClick(data)
							}}
						>
							<Popup>
								<div className="w-56 p-3">
									<h4 className="font-bold text-gray-900 mb-2">{data.lokasi}</h4>

									{/* Status Badge */}
									<div className="mb-3 flex items-center gap-2">
										<span
											className={`px-2 py-1 rounded-full text-xs font-bold text-white ${
												data.wqi >= 80
													? 'bg-green-500'
													: data.wqi >= 60
													? 'bg-yellow-500'
													: 'bg-red-500'
											}`}
										>
											{statusText}
										</span>
										<span className="text-lg font-bold" style={{ color }}>
											WQI: {data.wqi}
										</span>
									</div>

									{/* Parameters Grid */}
									<div className="grid grid-cols-2 gap-2 bg-gray-50 p-2 rounded">
										<div className="text-xs">
											<p className="text-gray-600">pH</p>
											<p className="font-bold text-gray-900">{data.ph?.toFixed(1)}</p>
										</div>
										<div className="text-xs">
											<p className="text-gray-600">Suhu</p>
											<p className="font-bold text-gray-900">{data.suhu?.toFixed(1)}°C</p>
										</div>
										<div className="text-xs">
											<p className="text-gray-600">DO</p>
											<p className="font-bold text-gray-900">{data.do?.toFixed(1)} mg/L</p>
										</div>
										<div className="text-xs">
											<p className="text-gray-600">Salinitas</p>
											<p className="font-bold text-gray-900">{data.salinitas?.toFixed(1)}‰</p>
										</div>
									</div>

									{/* Timestamp */}
									<p className="text-xs text-gray-500 mt-2">
										{new Date(data.tanggal).toLocaleDateString('id-ID')}
									</p>
								</div>
							</Popup>
						</Marker>
					)
				})}
			</MapContainer>
		</div>
	)
}

export default InteractiveMap
