import { LineChart, Line, ResponsiveContainer } from 'recharts'

const MiniChart = ({ data, color = '#0077b6', height = 40 }) => {
	if (!data || data.length === 0) {
		return (
			<div className="h-10 flex items-center justify-center text-gray-300">
				<span className="text-xs">Tidak ada data</span>
			</div>
		)
	}

	return (
		<div style={{ width: '100%', height: `${height}px` }}>
			<ResponsiveContainer width="100%" height="100%">
				<LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
					<Line
						type="monotone"
						dataKey="value"
						stroke={color}
						strokeWidth={2}
						dot={false}
						isAnimationActive={true}
					/>
				</LineChart>
			</ResponsiveContainer>
		</div>
	)
}

export default MiniChart
