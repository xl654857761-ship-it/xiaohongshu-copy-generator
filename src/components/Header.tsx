export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">🍠</span>
          <span className="text-xl font-bold bg-gradient-to-r from-xhs-pink to-xhs-pink-light bg-clip-text text-transparent">
            红薯文案
          </span>
        </div>
        <button
          type="button"
          className="px-5 py-2 rounded-full border border-xhs-pink text-xhs-pink hover:bg-xhs-pink hover:text-white transition-all text-sm font-medium"
        >
          登录
        </button>
      </div>
    </header>
  )
}
