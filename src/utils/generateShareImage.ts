import html2canvas from 'html2canvas'

interface ShareImageData {
  title: string
  content: string
  tags: string[]
  style: string
}

function truncateText(text: string, maxChars: number): string {
  const cleaned = text.replace(/\s/g, '')
  if (cleaned.length <= maxChars) return text
  return text.slice(0, maxChars) + '…'
}

export async function generateShareImage(data: ShareImageData): Promise<void> {
  const container = document.createElement('div')
  container.style.cssText = 'position:fixed;left:-9999px;top:0;z-index:-1;'

  const card = document.createElement('div')
  card.style.cssText = `
    width: 540px;
    padding: 40px 36px;
    background: linear-gradient(160deg, #FFF5F7 0%, #FFE8EE 45%, #FFF0F3 100%);
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif;
    box-sizing: border-box;
  `

  const header = document.createElement('div')
  header.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:28px;'
  header.innerHTML = `
    <span style="font-size:28px;line-height:1;">🍠</span>
    <span style="font-size:18px;font-weight:700;color:#FF2442;">红薯文案</span>
    <span style="font-size:13px;color:#FF6B81;background:#FFF0F3;padding:4px 12px;border-radius:20px;margin-left:auto;">${data.style}</span>
  `

  const titleEl = document.createElement('div')
  titleEl.style.cssText = `
    font-size: 22px;
    font-weight: 700;
    color: #222;
    line-height: 1.5;
    margin-bottom: 24px;
    padding: 16px 20px;
    background: white;
    border-radius: 16px;
    border: 2px solid #FFD6E0;
  `
  titleEl.textContent = data.title

  const contentEl = document.createElement('div')
  contentEl.style.cssText = `
    font-size: 15px;
    color: #444;
    line-height: 1.8;
    white-space: pre-wrap;
    padding: 20px;
    background: rgba(255,255,255,0.85);
    border-radius: 16px;
    margin-bottom: 24px;
    min-height: 200px;
  `
  contentEl.textContent = truncateText(data.content, 380)

  const tagsWrap = document.createElement('div')
  tagsWrap.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px;'
  data.tags.slice(0, 8).forEach((tag) => {
    const span = document.createElement('span')
    span.style.cssText = `
      font-size: 13px;
      color: #FF2442;
      background: white;
      border: 1px solid #FFD6E0;
      padding: 6px 14px;
      border-radius: 20px;
    `
    span.textContent = `#${tag}`
    tagsWrap.appendChild(span)
  })

  const footer = document.createElement('div')
  footer.style.cssText = 'text-align:center;font-size:12px;color:#FF6B81;opacity:0.8;'
  footer.textContent = '扫码发现更多好物 · 红薯文案'

  card.append(header, titleEl, contentEl, tagsWrap, footer)
  container.appendChild(card)
  document.body.appendChild(container)

  try {
    const canvas = await html2canvas(card, {
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    })

    const link = document.createElement('a')
    link.download = `红薯文案-${Date.now()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  } finally {
    document.body.removeChild(container)
  }
}
