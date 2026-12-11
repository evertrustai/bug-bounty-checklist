export default function ChecklistItem({ item, checked, onToggle, isLast }) {
  const severityStyles = {
    critical: 'bg-red-400/10 text-red-400 border-red-400/20',
    high: 'bg-amber-400/10 text-amber-400 border-amber-400/20',
    medium: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20',
    low: 'bg-green-400/10 text-green-400 border-green-400/20',
    info: 'bg-gray-400/10 text-gray-400 border-gray-400/20',
  }

  return (
    <div
      className={`
        group flex items-start gap-3 px-5 py-3 transition-colors cursor-pointer
        hover:bg-dark-700/30
        ${!isLast ? 'border-b border-dark-600/30' : ''}
        ${checked ? 'opacity-60' : ''}
      `}
      onClick={onToggle}
    >
      <div className="pt-0.5 shrink-0">
        <div
          className={`
            w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200
            ${checked
              ? 'bg-cyan-500 border-cyan-500'
              : 'border-dark-400 group-hover:border-cyan-500/50'
            }
          `}
        >
          {checked && (
            <svg className="w-3 h-3 text-dark-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <span className={`text-sm leading-relaxed ${checked ? 'line-through text-gray-500' : 'text-gray-200'}`}>
          {item.text}
        </span>
        {item.description && (
          <p className={`text-xs mt-1 leading-relaxed ${checked ? 'text-gray-600' : 'text-gray-500'}`}>
            {item.description}
          </p>
        )}
      </div>

      {item.severity && (
        <span className={`shrink-0 text-[10px] font-mono font-medium px-2 py-0.5 rounded-full border ${severityStyles[item.severity] || severityStyles.info}`}>
          {item.severity.toUpperCase()}
        </span>
      )}
    </div>
  )
}
