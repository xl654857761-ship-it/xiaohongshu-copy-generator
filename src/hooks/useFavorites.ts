import { useState, useEffect } from 'react'
import type { FavoriteItem, GeneratedCopy } from '../types'

const KEY = 'xhs-copywriter-favorites'

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([])

  useEffect(() => {
    const saved = localStorage.getItem(KEY)
    if (saved) {
      try {
        setFavorites(JSON.parse(saved))
      } catch {
        localStorage.removeItem(KEY)
      }
    }
  }, [])

  const persist = (items: FavoriteItem[]) => {
    setFavorites(items)
    localStorage.setItem(KEY, JSON.stringify(items))
  }

  const isFavorite = (copyId: string) => favorites.some((f) => f.copy.id === copyId)

  const toggleFavorite = (copy: GeneratedCopy, selectedTitleIndex: number) => {
    const existing = favorites.find((f) => f.copy.id === copy.id)
    if (existing) {
      if (existing.selectedTitleIndex === selectedTitleIndex) {
        persist(favorites.filter((f) => f.copy.id !== copy.id))
        return false
      }
      persist(
        favorites.map((f) =>
          f.copy.id === copy.id
            ? { ...f, copy, selectedTitleIndex, favoritedAt: Date.now() }
            : f,
        ),
      )
      return true
    }
    const item: FavoriteItem = {
      id: copy.id,
      copy,
      selectedTitleIndex,
      favoritedAt: Date.now(),
    }
    persist([item, ...favorites])
    return true
  }

  const removeFavorite = (id: string) => {
    persist(favorites.filter((f) => f.id !== id))
  }

  const clearFavorites = () => {
    persist([])
  }

  return { favorites, isFavorite, toggleFavorite, removeFavorite, clearFavorites }
}
