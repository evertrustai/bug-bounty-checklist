import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'bugbounty-checklist-state'

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : {}
  } catch {
    return {}
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

export function useChecklist(checklistData) {
  const [checked, setChecked] = useState(loadState)

  useEffect(() => {
    saveState(checked)
  }, [checked])

  const toggle = useCallback((itemId) => {
    setChecked(prev => {
      const next = { ...prev }
      if (next[itemId]) {
        delete next[itemId]
      } else {
        next[itemId] = true
      }
      return next
    })
  }, [])

  const resetCategory = useCallback((categoryId, items) => {
    setChecked(prev => {
      const next = { ...prev }
      items.forEach(item => {
        const key = `${categoryId}-${item.id}`
        delete next[key]
      })
      return next
    })
  }, [])

  const resetPlatform = useCallback((platformId, categories) => {
    setChecked(prev => {
      const next = { ...prev }
      categories.forEach(cat => {
        cat.items.forEach(item => {
          const key = `${cat.id}-${item.id}`
          delete next[key]
        })
      })
      return next
    })
  }, [])

  const getStats = useCallback((categories) => {
    let total = 0
    let done = 0
    categories.forEach(cat => {
      cat.items.forEach(item => {
        total++
        if (checked[`${cat.id}-${item.id}`]) done++
      })
    })
    return { total, done, percent: total ? Math.round((done / total) * 100) : 0 }
  }, [checked])

  const getCategoryStats = useCallback((category) => {
    let total = category.items.length
    let done = 0
    category.items.forEach(item => {
      if (checked[`${category.id}-${item.id}`]) done++
    })
    return { total, done, percent: total ? Math.round((done / total) * 100) : 0 }
  }, [checked])

  return { checked, toggle, resetCategory, resetPlatform, getStats, getCategoryStats }
}
