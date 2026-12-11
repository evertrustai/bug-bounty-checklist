export default function StatsBar({ stats, categoryStats, onResetPlatform }) {
  if (stats.total === 0) return null

  const handleReset = () => {
    if (stats.done === 0) return
    if (window.confirm(`Reset all ${stats.done} checked items? This cannot be undone.`)) {
      onResetPlatform()
    }
  }

  return (
    <div className="bg-dark-800 border border-dark-600 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-300">Progress Overview</h3>
        <button
          onClick={handleReset}
          disabled={stats.done === 0}
          className={`text-xs font-mono transition-colors ${stats.done === 0 ? 'text-gray-700 cursor-not-allowed' : 'text-gray-500 hover:text-red-400'}`}
        >
          Reset All
        </button>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className="flex-1">
          <div className="w-full h-2 bg-dark-600 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${stats.percent}%`,
                background: stats.percent === 100
                  ? 'var(--color-green-400)'
                  : `linear-gradient(90deg, var(--color-cyan-500), var(--color-cyan-400))`,
              }}
            />
          </div>
        </div>
        <span className={`text-2xl font-mono font-bold ${stats.percent === 100 ? 'text-green-400' : 'text-cyan-400'}`}>
          {stats.percent}%
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-dark-700/50 rounded-lg p-3">
          <div className="text-xl font-mono font-bold text-white">{stats.total}</div>
          <div className="text-xs text-gray-500 mt-0.5">Total</div>
        </div>
        <div className="bg-dark-700/50 rounded-lg p-3">
          <div className="text-xl font-mono font-bold text-cyan-400">{stats.done}</div>
          <div className="text-xs text-gray-500 mt-0.5">Done</div>
        </div>
        <div className="bg-dark-700/50 rounded-lg p-3">
          <div className="text-xl font-mono font-bold text-gray-400">{stats.total - stats.done}</div>
          <div className="text-xs text-gray-500 mt-0.5">Remaining</div>
        </div>
      </div>
    </div>
  )
}
