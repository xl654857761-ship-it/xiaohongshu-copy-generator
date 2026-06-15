import { useState } from 'react'
import type { GeneratedCopy, FavoriteItem } from '../types'

type Tab = 'history' | 'favorites'

interface Props {
  history: GeneratedCopy[]
  favorites: FavoriteItem[]
  onSelectCopy: (copy: GeneratedCopy, titleIndex?: number) => void
  onClearHistory: () => void
  onClearFavorites: () => void
  onRemoveFavorite: (id: string) => void
}

function formatTime(ts: number) {
  return new Date(ts).toLocaleString('zh-CN', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function Sidebar({
  history,
  favorites,
  onSelectCopy,
  onClearHistory,
  onClearFavorites,
  onRemoveFavorite,
}: Props) {
  const [tab, setTab] = useState<Tab>('history')

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'history', label: '历史记录', count: history.length },
    { key: 'favorites', label: '我的收藏', count: favorites.length },
  ]

  return (
    <aside
      id="favorites-sidebar"
      className="bg-white rounded-3xl border border-pink-100 p-5 h-fit sticky top-24 shadow-sm"
    >
      <div className="flex gap-1 mb-4 p-1 bg-xhs-pink-soft rounded-2xl">
        {tabs.map(({ key, label, count }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`flex-1 py-2 px-2 rounded-xl text-xs font-medium transition-all ${
              tab === key
                ? 'bg-white text-xhs-pink shadow-sm'
                : 'text-gray-500 hover:text-xhs-pink'
            }`}
          >
            {label}
            {count > 0 && (
              <span className="ml-1 text-[10px] opacity-70">({count})</span>
            )}
          </button>
        ))}
      </div>

      {tab === 'history' ? (
        <>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-700">📚 最近生成</h2>
            {history.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="text-xs text-gray-400 hover:text-xhs-pink transition-colors"
              >
                清空
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">暂无记录</p>
          ) : (
            <ul className="space-y-3 max-h-[65vh] overflow-y-auto">
              {history.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCopy(item)}
                    className="w-full text-left p-3 rounded-xl bg-xhs-pink-soft hover:bg-pink-100 transition-colors"
                  >
                    <p className="text-sm font-medium truncate text-gray-800">
                      {item.form.productName}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.form.style} · {formatTime(item.createdAt)}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-700">💖 收藏夹</h2>
            {favorites.length > 0 && (
              <button
                type="button"
                onClick={onClearFavorites}
                className="text-xs text-gray-400 hover:text-xhs-pink transition-colors"
              >
                清空
              </button>
            )}
          </div>

          {favorites.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-2xl mb-2">🤍</p>
              <p className="text-sm text-gray-400">还没有收藏</p>
              <p className="text-xs text-gray-300 mt-1">生成文案后点击收藏</p>
            </div>
          ) : (
            <ul className="space-y-3 max-h-[65vh] overflow-y-auto">
              {favorites.map((item) => (
                <li key={item.id} className="group relative">
                  <button
                    type="button"
                    onClick={() => onSelectCopy(item.copy, item.selectedTitleIndex)}
                    className="w-full text-left p-3 rounded-xl bg-xhs-pink-soft hover:bg-pink-100 transition-colors pr-8"
                  >
                    <p className="text-sm font-medium truncate text-gray-800">
                      {item.copy.form.productName}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 truncate">
                      {item.copy.titles[item.selectedTitleIndex]}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {item.copy.form.style} · {formatTime(item.favoritedAt)}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(item.id)}
                    className="absolute right-2 top-2 p-1 text-gray-300 hover:text-xhs-pink opacity-0 group-hover:opacity-100 transition-all text-xs"
                    title="取消收藏"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </aside>
  )
}
