import { useState } from 'react'
import { copyToClipboard } from '../utils/copyText'

interface Props {
  label: string
  text: string
  variant?: 'outline' | 'ghost'
}

export function CopyButton({ label, text, variant = 'outline' }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const ok = await copyToClipboard(text)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const base =
    variant === 'outline'
      ? 'border border-pink-200 text-xhs-pink hover:bg-xhs-pink-soft'
      : 'text-gray-400 hover:text-xhs-pink hover:bg-pink-50'

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${base}`}
    >
      {copied ? '✅ 已复制' : label}
    </button>
  )
}
