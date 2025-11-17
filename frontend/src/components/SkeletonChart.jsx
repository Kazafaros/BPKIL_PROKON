const SkeletonChart = ({ className = "" }) => {
  return (
    <div className={`bg-white rounded-xl shadow-md p-6 ${className}`}>
      {/* Chart header skeleton */}
      <div className="mb-6">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-2 animate-pulse"></div>
        <div className="h-4 bg-gray-100 rounded w-1/4 animate-pulse"></div>
      </div>

      {/* Chart area skeleton with shimmer */}
      <div className="relative bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 rounded-lg p-8 animate-pulse">
        {/* Simulate chart bars */}
        <div className="flex items-end justify-around h-64 gap-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="flex-1 bg-gray-300 rounded-t"
              style={{
                height: `${Math.random() * 80 + 20}%`,
                animation: `pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
                animationDelay: `${index * 0.1}s`,
              }}
            ></div>
          ))}
        </div>

        {/* X-axis labels skeleton */}
        <div className="flex justify-between mt-4 gap-2">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="h-3 bg-gray-300 rounded flex-1 animate-pulse"
            ></div>
          ))}
        </div>
      </div>

      {/* Legend skeleton */}
      <div className="flex gap-6 mt-6">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-300 rounded-full animate-pulse"></div>
            <div className="h-3 bg-gray-200 rounded w-20 animate-pulse"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SkeletonChart
