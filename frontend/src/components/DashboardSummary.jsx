import { motion } from 'framer-motion'
import MiniChart from './MiniChart'

const DashboardSummary = ({
	title,
	value,
	description,
	icon: Icon,
	status = 'normal', // 'normal', 'warning', 'critical', 'success'
	chartData = [],
	unit = '',
	bgGradient = 'from-blue-50 to-cyan-50',
	iconColor = 'text-blue-500',
	chartColor = '#0077b6',
	trend = null, // 'up', 'down', or null
	trendValue = null, // e.g., "+5.2%"
	onClick = null,
	className = ''
}) => {
	// Status color mapping
	const statusConfig = {
		normal: {
			border: 'border-blue-200',
			icon: 'text-blue-600',
			badge: 'bg-blue-100 text-blue-800'
		},
		warning: {
			border: 'border-yellow-200',
			icon: 'text-yellow-600',
			badge: 'bg-yellow-100 text-yellow-800'
		},
		critical: {
			border: 'border-red-200',
			icon: 'text-red-600',
			badge: 'bg-red-100 text-red-800'
		},
		success: {
			border: 'border-green-200',
			icon: 'text-green-600',
			badge: 'bg-green-100 text-green-800'
		}
	}

	const colors = statusConfig[status] || statusConfig.normal

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			whileHover={{ translateY: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
			onClick={onClick}
			className={`
				bg-gradient-to-br ${bgGradient}
				rounded-2xl p-6 border-2 ${colors.border}
				shadow-lg hover:shadow-2xl
				transition-all duration-300
				cursor-pointer
				${className}
			`}
		>
			{/* Header: Icon & Title */}
			<div className="flex items-start justify-between mb-4">
				<div className="flex-1">
					<p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
					<h3 className="text-3xl md:text-4xl font-bold text-gray-900 flex items-baseline gap-2">
						{value}
						{unit && <span className="text-lg text-gray-500">{unit}</span>}
					</h3>
				</div>
				<div className={`p-3 rounded-lg bg-white/50 ${colors.icon}`}>
					<Icon className="w-6 h-6" />
				</div>
			</div>

			{/* Mini Chart */}
			{chartData.length > 0 && (
				<div className="mb-4 -mx-2">
					<MiniChart data={chartData} color={chartColor} height={40} />
				</div>
			)}

			{/* Footer: Description & Trend */}
			<div className="flex items-center justify-between">
				<p className="text-sm text-gray-600">{description}</p>
				{trendValue && (
					<div className={`flex items-center gap-1 text-sm font-semibold ${
						trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600'
					}`}>
						<span>{trendValue}</span>
						{trend === 'up' && <span>↑</span>}
						{trend === 'down' && <span>↓</span>}
					</div>
				)}
			</div>

			{/* Status Badge (optional) */}
			{status !== 'normal' && (
				<div className="mt-4 pt-4 border-t border-gray-200">
					<span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${colors.badge}`}>
						{status === 'critical' && '⚠️ Kritis'}
						{status === 'warning' && '⚠️ Perhatian'}
						{status === 'success' && '✓ Baik'}
					</span>
				</div>
			)}
		</motion.div>
	)
}

export default DashboardSummary
