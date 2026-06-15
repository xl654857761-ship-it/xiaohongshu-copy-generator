const FEATURES = [
  {
    id: 'word-count',
    icon: '📊',
    title: '智能字数统计',
    desc: '实时显示正文字数，对照小红书最佳范围 150–300 字，偏短/偏长自动提示。',
    tag: '字数优化',
  },
  {
    id: 'separate-copy',
    icon: '📋',
    title: '单独复制',
    desc: '标题、正文、标签均可一键复制，也可一键复制全文，发布更高效。',
    tag: '分块复制',
  },
  {
    id: 'share-image',
    icon: '🖼️',
    title: '分享图片',
    desc: '将文案一键转为小红书风格粉色卡片图，直接保存分享。',
    tag: '图片导出',
  },
  {
    id: 'favorites',
    icon: '💖',
    title: '收藏夹',
    desc: '收藏喜欢的文案，右侧「我的收藏」单独管理，随时回看复用。',
    tag: '收藏管理',
  },
] as const

export function FeatureHighlights() {
  return (
    <section
      id="features"
      className="bg-white rounded-3xl border border-pink-100 shadow-sm p-6"
      aria-label="功能亮点"
    >
      <div className="flex items-center gap-2 mb-5">
        <span className="text-lg">✨</span>
        <h2 className="text-base font-bold text-gray-800">四项全新优化</h2>
        <span className="text-xs text-xhs-pink bg-xhs-pink-soft px-2 py-0.5 rounded-full font-medium">
          NEW
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURES.map((feature) => (
          <article
            key={feature.id}
            id={feature.id}
            className="group rounded-2xl border border-pink-100 bg-gradient-to-b from-xhs-pink-soft/60 to-white p-4 hover:border-xhs-pink-light hover:shadow-md hover:shadow-pink-100 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl" aria-hidden="true">{feature.icon}</span>
              <span className="text-[10px] font-medium text-xhs-pink bg-white border border-pink-200 px-2 py-0.5 rounded-full">
                {feature.tag}
              </span>
            </div>
            <h3 className="text-sm font-bold text-gray-800 mb-1.5">{feature.title}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{feature.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
