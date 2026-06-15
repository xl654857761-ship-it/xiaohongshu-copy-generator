interface Props {
  productName: string
  sellingPoints: [string, string, string]
  targetAudience: string
  onProductNameChange: (v: string) => void
  onSellingPointChange: (index: 0 | 1 | 2, v: string) => void
  onTargetAudienceChange: (v: string) => void
}

const inputClass =
  'mt-1 w-full px-4 py-3 rounded-2xl border border-pink-100 bg-white focus:outline-none focus:ring-2 focus:ring-xhs-pink/30 focus:border-xhs-pink transition-shadow'

export function InputForm({
  productName,
  sellingPoints,
  targetAudience,
  onProductNameChange,
  onSellingPointChange,
  onTargetAudienceChange,
}: Props) {
  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-gray-700">商品名称</label>
        <input
          className={inputClass}
          placeholder="例如：玻尿酸补水面膜"
          value={productName}
          onChange={(e) => onProductNameChange(e.target.value)}
        />
      </div>

      {[0, 1, 2].map((i) => (
        <div key={i}>
          <label className="text-sm font-medium text-gray-700">卖点 {i + 1}</label>
          <input
            className={inputClass}
            placeholder={`第 ${i + 1} 个核心卖点`}
            value={sellingPoints[i]}
            onChange={(e) => onSellingPointChange(i as 0 | 1 | 2, e.target.value)}
          />
        </div>
      ))}

      <div>
        <label className="text-sm font-medium text-gray-700">目标人群</label>
        <input
          className={inputClass}
          placeholder="例如：25-35岁职场女性"
          value={targetAudience}
          onChange={(e) => onTargetAudienceChange(e.target.value)}
        />
      </div>
    </div>
  )
}
