import { useState } from 'react'
import ChecklistItem from './ChecklistItem'

export default function CategorySection({ category, checked, onToggle, stats, searchQuery }) {
  const [expanded, setExpanded] = useState(false)

  const filteredItems = searchQuery
    ? category.items.filter(item =>
        item.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : category.items

  if (searchQuery && filteredItems.length === 0) return null

  const severityColor = {
    critical: 'from-red-400 to-red-500',
    high: 'from-amber-400 to-amber-500',
    medium: 'from-cyan-400 to-cyan-500',
    low: 'from-green-400 to-green-500',
  }

  return (
    <div className="bg-dark-800 border border-dark-600 rounded-xl overflow-hidden transition-all duration-200 hover:border-dark-500">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-dark-700/50 transition-colors"
      >
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>

        <span className="text-base font-medium text-white flex-1">
          {category.name}
        </span>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-gray-500">
            {stats.done}/{stats.total}
          </span>
          <div className="w-16 h-1.5 bg-dark-600 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${stats.percent}%`,
                background: stats.percent === 100
                  ? 'var(--color-green-400)'
                  : 'var(--color-cyan-400)',
              }}
            />
          </div>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-dark-600/50">
          {filteredItems.map((item, i) => (
            <ChecklistItem
              key={item.id}
              item={item}
              checked={!!checked[`${category.id}-${item.id}`]}
              onToggle={() => onToggle(`${category.id}-${item.id}`)}
              isLast={i === filteredItems.length - 1}
            />
          ))}
          {filteredItems.length === 0 && (
            <div className="px-5 py-8 text-center text-gray-600 text-sm">
              No checks in this category yet
            </div>
          )}
        </div>
      )}
    </div>
  )
}
