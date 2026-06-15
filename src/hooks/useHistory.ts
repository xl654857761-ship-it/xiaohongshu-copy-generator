import { useState, useEffect } from 'react'
import type { GeneratedCopy } from '../types'

const KEY = 'xhs-copywriter-history'
const MAX_ITEMS = 20

export function useHistory() {
  const [history, setHistory] = useState<GeneratedCopy[]>([])

  useEffect(() => {
    const saved = localStorage.getItem(KEY)
    if (saved) {
      try {
        setHistory(JSON.parse(saved))
      } catch {
        localStorage.removeItem(KEY)
      }
    }
  }, [])

  const addHistory = (item: GeneratedCopy) => {
    setHistory((prev) => {
      const next = [item, ...prev].slice(0, MAX_ITEMS)
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }

  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem(KEY)
  }

  return { history, addHistory, clearHistory }
}
