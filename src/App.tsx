import { useState } from 'react'
import { Header } from './components/Header'
import { InputForm } from './components/InputForm'
import { StyleSelector } from './components/StyleSelector'
import { OutputPanel } from './components/OutputPanel'
import { Sidebar } from './components/Sidebar'
import { FeatureHighlights } from './components/FeatureHighlights'
import { generateCopy } from './utils/generateCopy'
import { useHistory } from './hooks/useHistory'
import { useFavorites } from './hooks/useFavorites'
import type { CopyStyle, GeneratedCopy } from './types'

export default function App() {
  const [productName, setProductName] = useState('')
  const [sellingPoints, setSellingPoints] = useState<[string, string, string]>(['', '', ''])
  const [targetAudience, setTargetAudience] = useState('')
  const [style, setStyle] = useState<CopyStyle>('种草风')
  const [result, setResult] = useState<GeneratedCopy | null>(null)
  const [titleIndex, setTitleIndex] = useState(0)
  const [loading, setLoading] = useState(false)

  const { history, addHistory, clearHistory } = useHistory()
  const { favorites, isFavorite, toggleFavorite, removeFavorite, clearFavorites } =
    useFavorites()

  const handleGenerate = async () => {
    if (!productName.trim()) {
      alert('请填写商品名称')
      return
    }
    setLoading(true)
    try {
      const copy = await generateCopy({
        productName: productName.trim(),
        sellingPoints: [
          sellingPoints[0].trim(),
          sellingPoints[1].trim(),
          sellingPoints[2].trim(),
        ],
        targetAudience: targetAudience.trim(),
        style,
      })
      setResult(copy)
      setTitleIndex(0)
      addHistory(copy)
    } finally {
      setLoading(false)
    }
  }

  const handleSelectCopy = (copy: GeneratedCopy, index = 0) => {
    setResult(copy)
    setTitleIndex(index)
  }

  const handleToggleFavorite = (selectedTitleIndex: number, content: string) => {
    if (!result) return
    toggleFavorite({ ...result, content }, selectedTitleIndex)
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <FeatureHighlights />

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-pink-100 shadow-sm space-y-6">
              <h1 className="text-lg font-bold text-gray-800">✨ 生成你的爆款文案</h1>
              <InputForm
                productName={productName}
                sellingPoints={sellingPoints}
                targetAudience={targetAudience}
                onProductNameChange={setProductName}
                onSellingPointChange={(i, v) => {
                  const next = [...sellingPoints] as [string, string, string]
                  next[i] = v
                  setSellingPoints(next)
                }}
                onTargetAudienceChange={setTargetAudience}
              />
              <StyleSelector value={style} onChange={setStyle} />
              <button
                type="button"
                onClick={handleGenerate}
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-xhs-pink to-xhs-pink-light text-white font-bold text-lg shadow-lg shadow-pink-200 hover:shadow-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                {loading ? '生成中...' : '🚀 一键生成文案'}
              </button>
            </div>

            <OutputPanel
              result={result}
              loading={loading}
              isFavorite={result ? isFavorite(result.id) : false}
              initialTitleIndex={titleIndex}
              onToggleFavorite={handleToggleFavorite}
            />
          </div>

          <Sidebar
            history={history}
            favorites={favorites}
            onSelectCopy={handleSelectCopy}
            onClearHistory={clearHistory}
            onClearFavorites={clearFavorites}
            onRemoveFavorite={removeFavorite}
          />
        </div>
      </main>
    </div>
  )
}
