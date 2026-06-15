import { useState, useEffect } from 'react'
import type { GeneratedCopy } from '../types'
import { OPTIMAL_WORD_COUNT } from '../types'
import { CopyButton } from './CopyButton'
import { copyToClipboard } from '../utils/copyText'
import {
  countChars,
  getWordCountStatus,
  getWordCountHint,
  getWordCountColor,
} from '../utils/wordCount'
import { generateShareImage } from '../utils/generateShareImage'

interface Props {
  result: GeneratedCopy | null
  loading: boolean
  isFavorite: boolean
  initialTitleIndex?: number
  onToggleFavorite: (selectedTitleIndex: number, content: string) => void
}

export function OutputPanel({
  result,
  loading,
  isFavorite,
  initialTitleIndex = 0,
  onToggleFavorite,
}: Props) {
  const [selectedTitle, setSelectedTitle] = useState(initialTitleIndex)
  const [editedContent, setEditedContent] = useState('')
  const [copiedAll, setCopiedAll] = useState(false)
  const [generatingImage, setGeneratingImage] = useState(false)

  useEffect(() => {
    setSelectedTitle(initialTitleIndex)
  }, [result?.id, initialTitleIndex])

  useEffect(() => {
    if (result) setEditedContent(result.content)
  }, [result])

  const handleCopyAll = async () => {
    if (!result) return
    const text = `${result.titles[selectedTitle]}\n\n${editedContent}\n\n${result.tags.map((t) => `#${t}`).join(' ')}`
    const ok = await copyToClipboard(text)
    if (ok) {
      setCopiedAll(true)
      setTimeout(() => setCopiedAll(false), 2000)
    }
  }

  const handleShareImage = async () => {
    if (!result) return
    setGeneratingImage(true)
    try {
      await generateShareImage({
        title: result.titles[selectedTitle],
        content: editedContent,
        tags: result.tags,
        style: result.form.style,
      })
    } finally {
      setGeneratingImage(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-pink-100 text-center shadow-sm">
        <div className="animate-pulse text-xhs-pink font-medium">✨ 正在生成爆款文案...</div>
        <div className="mt-3 flex justify-center gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-xhs-pink-light animate-bounce"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="bg-white rounded-3xl p-8 border border-dashed border-pink-200 text-center text-gray-400 shadow-sm">
        <p className="text-lg mb-1">📝</p>
        <p>填写商品信息，点击「一键生成文案」</p>
      </div>
    )
  }

  const charCount = countChars(editedContent)
  const countStatus = getWordCountStatus(charCount)
  const countHint = getWordCountHint(countStatus)
  const countColor = getWordCountColor(countStatus)
  const tagsText = result.tags.map((t) => `#${t}`).join(' ')
  const isEdited = editedContent !== result.content

  return (
    <div className="bg-white rounded-3xl p-6 border border-pink-100 space-y-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-gray-800">生成结果</h2>
        <button
          type="button"
          id="favorites"
          onClick={() => onToggleFavorite(selectedTitle, editedContent)}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            isFavorite
              ? 'bg-xhs-pink text-white shadow-md shadow-pink-200'
              : 'border border-pink-200 text-xhs-pink hover:bg-xhs-pink-soft'
          }`}
        >
          {isFavorite ? '💖 已收藏' : '🤍 收藏'}
        </button>
      </div>

      <div id="separate-copy">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-700">📝 标题备选（5选1）</h3>
          <CopyButton label="复制标题" text={result.titles[selectedTitle]} />
        </div>
        <div className="space-y-2">
          {result.titles.map((title, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelectedTitle(i)}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all ${
                selectedTitle === i
                  ? 'bg-xhs-pink-soft border-2 border-xhs-pink text-xhs-pink font-medium'
                  : 'bg-gray-50 border border-transparent hover:bg-pink-50 text-gray-700'
              }`}
            >
              {i + 1}. {title}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-gray-700">📄 正文内容</h3>
            <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">
              可编辑
            </span>
            {isEdited && (
              <span className="text-[10px] text-xhs-pink bg-xhs-pink-soft px-2 py-0.5 rounded-full">
                已修改
              </span>
            )}
          </div>
          <CopyButton label="复制正文" text={editedContent} />
        </div>

        <div
          id="word-count"
          className={`flex items-center gap-2 mb-3 px-3 py-2 rounded-xl border text-xs ${countColor}`}
        >
          <span className="font-semibold">{charCount} 字</span>
          <span className="text-gray-400">|</span>
          <span>最佳 {OPTIMAL_WORD_COUNT.min}-{OPTIMAL_WORD_COUNT.max} 字</span>
          <span className="ml-auto">{countHint}</span>
        </div>

        <div className="relative">
          <textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            rows={12}
            className="w-full bg-xhs-pink-soft rounded-2xl p-4 text-sm leading-relaxed text-gray-700 border-2 border-transparent focus:border-xhs-pink/40 focus:outline-none focus:ring-2 focus:ring-xhs-pink/20 resize-y min-h-[240px] transition-all"
            placeholder="在此编辑正文内容…"
            aria-label="正文内容，可编辑"
          />
          {countStatus !== 'optimal' && (
            <div
              className="absolute bottom-3 right-3 h-1.5 rounded-full bg-pink-100 w-24 overflow-hidden pointer-events-none"
              title={`${OPTIMAL_WORD_COUNT.min}-${OPTIMAL_WORD_COUNT.max} 字为最佳`}
            >
              <div
                className={`h-full rounded-full transition-all ${
                  countStatus === 'too-short' ? 'bg-amber-400' : 'bg-orange-400'
                }`}
                style={{
                  width: `${Math.min(100, (charCount / OPTIMAL_WORD_COUNT.max) * 100)}%`,
                }}
              />
            </div>
          )}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-gray-700">🏷️ 推荐话题</h3>
          <CopyButton label="复制标签" text={tagsText} />
        </div>
        <div className="flex flex-wrap gap-2">
          {result.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-white border border-pink-200 text-xhs-pink rounded-full text-xs font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2" id="share-image">
        <button
          type="button"
          onClick={handleCopyAll}
          className="py-3 rounded-2xl bg-xhs-pink text-white font-medium hover:bg-xhs-pink-light transition-all active:scale-[0.98] shadow-md shadow-pink-200"
        >
          {copiedAll ? '✅ 已复制全文' : '📋 一键复制全文'}
        </button>
        <button
          type="button"
          onClick={handleShareImage}
          disabled={generatingImage}
          className="py-3 rounded-2xl border-2 border-xhs-pink text-xhs-pink font-medium hover:bg-xhs-pink-soft transition-all active:scale-[0.98] disabled:opacity-60"
        >
          {generatingImage ? '🖼️ 生成中...' : '🖼️ 生成分享图片'}
        </button>
      </div>
    </div>
  )
}
