import { useState } from 'react'

export default function Header({ stats, onSearch, searchQuery }) {
  return (
    <header className="border-b border-dark-600 bg-dark-800/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <img src="/favicon.jpg" alt="EverTrustAI" className="w-9 h-9 rounded-lg shrink-0 object-cover" />
            <div className="min-w-0">
              <h1 className="text-lg font-semibold text-white leading-tight truncate">
                Bug Bounty Checklist
              </h1>
              <p className="text-xs text-gray-500 font-mono">
                checklist.evertrustai.in
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search checks..."
                value={searchQuery}
                onChange={e => onSearch(e.target.value)}
                className="w-48 sm:w-56 bg-dark-700 border border-dark-500 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-colors"
              />
            </div>

            {stats.total > 0 && (
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <span className="text-gray-400 font-mono">
                  {stats.done}/{stats.total}
                </span>
                <div className="w-20 h-1.5 bg-dark-600 rounded-full overflow-hidden">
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
                <span className={`font-mono font-medium ${stats.percent === 100 ? 'text-green-400' : 'text-cyan-400'}`}>
                  {stats.percent}%
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
