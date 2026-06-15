import type { CopyStyle } from '../types'

const STYLES: CopyStyle[] = ['种草风', '测评风', '故事风', '干货风']

interface Props {
  value: CopyStyle
  onChange: (style: CopyStyle) => void
}

export function StyleSelector({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">文案风格</label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STYLES.map((style) => (
          <button
            key={style}
            type="button"
            onClick={() => onChange(style)}
            className={`py-3 rounded-2xl text-sm font-medium transition-all ${
              value === style
                ? 'bg-xhs-pink text-white shadow-lg shadow-pink-200 scale-[1.02]'
                : 'bg-white border border-pink-100 text-gray-600 hover:border-xhs-pink-light hover:text-xhs-pink'
            }`}
          >
            {style}
          </button>
        ))}
      </div>
    </div>
  )
}
