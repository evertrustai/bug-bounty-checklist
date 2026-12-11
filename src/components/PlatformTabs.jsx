export default function PlatformTabs({ platforms, activePlatform, onChange }) {
  return (
    <div className="border-b border-dark-600 bg-dark-800/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <nav className="flex gap-1 overflow-x-auto scrollbar-none py-2" role="tablist">
          {platforms.map(p => (
            <button
              key={p.id}
              role="tab"
              aria-selected={activePlatform === p.id}
              onClick={() => p.available && onChange(p.id)}
              disabled={!p.available}
              className={`
                relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200
                ${activePlatform === p.id
                  ? 'bg-dark-600 text-cyan-400 shadow-sm shadow-cyan-500/10'
                  : p.available
                    ? 'text-gray-400 hover:text-gray-200 hover:bg-dark-700'
                    : 'text-gray-600 cursor-not-allowed opacity-50'
                }
              `}
            >
              <span className="text-base">{p.icon}</span>
              <span>{p.name}</span>
              {!p.available && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-dark-500 text-gray-500 font-mono">
                  SOON
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
