import type { FormData, GeneratedCopy, CopyStyle } from '../types'

const STYLE_CONFIG: Record<
  CopyStyle,
  { titlePrefixes: string[]; tone: string }
> = {
  种草风: {
    titlePrefixes: ['绝了！', '姐妹们冲！', '真的爱了', '谁懂啊', '回购N次'],
    tone: '姐妹式安利，emoji 丰富，语气亲切',
  },
  测评风: {
    titlePrefixes: ['真实测评', '用了30天', '优缺点全说', '不吹不黑', '深度体验'],
    tone: '客观理性，有数据有对比',
  },
  故事风: {
    titlePrefixes: ['我的改变', '从踩雷到真爱', '一个决定', '意外发现', '真实经历'],
    tone: '第一人称叙事，有情感共鸣',
  },
  干货风: {
    titlePrefixes: ['保姆级教程', '超全攻略', '一文看懂', '新手必看', '避坑指南'],
    tone: '条理清晰，分点列举，实用性强',
  },
}

export async function generateCopy(form: FormData): Promise<GeneratedCopy> {
  await new Promise((r) => setTimeout(r, 1200))

  const { productName, sellingPoints, targetAudience, style } = form
  const config = STYLE_CONFIG[style]
  const [p1] = sellingPoints

  const titles = config.titlePrefixes.map((prefix) => {
    const highlight = p1 || productName
    const short = highlight.length > 12 ? highlight.slice(0, 12) + '…' : highlight
    return `${prefix}${productName}｜${short}`
  })

  const content = buildContent(form, config.tone)
  const tags = buildTags(productName, targetAudience, style)

  return {
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    form,
    titles,
    content,
    tags,
  }
}

function buildContent(form: FormData, tone: string): string {
  const { productName, sellingPoints, targetAudience, style } = form
  const [p1, p2, p3] = sellingPoints
  const audience = targetAudience || '追求品质生活的你'

  switch (style) {
    case '种草风':
      return `姐妹们！！！今天必须给你们安利这个${productName} ✨

作为一个${audience}，我真的太需要它了！

💕 ${p1 || '品质出众，颜值在线'}
💕 ${p2 || '性价比超高，闭眼入'}
💕 ${p3 || '口碑爆棚，回购率超高'}

用了一周真的被惊艳到了！质感、效果都在线，性价比也超高～

👉 适合人群：${audience}
👉 推荐指数：⭐⭐⭐⭐⭐

有同样需求的姐妹可以冲！有问题评论区见～ 💬`

    case '测评风':
      return `📊 ${productName} 真实测评报告

测评对象：${audience}
测评周期：30天深度体验

✅ 优点：
• ${p1 || '核心功能表现优秀'}
• ${p2 || '使用体验流畅舒适'}
• ${p3 || '性价比在同价位突出'}

⚠️ 注意事项：
• 建议先了解自己的需求再入手
• 初次使用建议按说明书操作

📌 总结：${tone}，整体值得推荐，适合${audience}。

有问题欢迎评论区交流，我会一一回复！`

    case '故事风':
      return `说实话，遇到${productName}之前，我踩过不少坑…

作为一个${audience}，我一直在寻找真正适合自己的好物。直到偶然间发现了它。

🌸 第一次用${p1 ? `，就被「${p1}」打动` : '，就被它的质感打动'}
🌸 后来才发现${p2 || '它还有很多隐藏优点'}
🌸 最重要的是${p3 || '它真的改变了我的日常'}

现在它已经是我生活的一部分了。如果你也是${audience}，或许我们的故事会一样。

愿每个姐妹都能找到属于自己的好物 💕`

    case '干货风':
      return `📚 ${productName} 保姆级攻略

适合人群：${audience}

🔹 核心卖点拆解：
1️⃣ ${p1 || '品质可靠，经得起考验'}
2️⃣ ${p2 || '功能实用，解决真实需求'}
3️⃣ ${p3 || '口碑验证，用户好评如潮'}

🔹 选购建议：
• 确认是否符合自己的使用场景
• 对比同类产品的核心参数
• 关注售后服务和用户评价

🔹 使用小贴士：
• 按说明书正确使用，效果更佳
• 定期保养维护，延长使用寿命

收藏这篇不迷路！${tone}，建议${audience}收藏备用 📌`

    default:
      return `${productName}\n\n${p1}\n${p2}\n${p3}`
  }
}

function buildTags(product: string, audience: string, style: CopyStyle): string[] {
  const base = [
    product.slice(0, 10),
    audience.slice(0, 8),
    style.replace('风', ''),
    '好物分享',
    '种草',
    '必买清单',
  ]
  return [...new Set(base.filter((t) => t.length > 0))]
}
