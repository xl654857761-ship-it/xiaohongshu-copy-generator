export type CopyStyle = '种草风' | '测评风' | '故事风' | '干货风'

export interface FormData {
  productName: string
  sellingPoints: [string, string, string]
  targetAudience: string
  style: CopyStyle
}

export interface GeneratedCopy {
  id: string
  createdAt: number
  form: FormData
  titles: string[]
  content: string
  tags: string[]
}

export interface FavoriteItem {
  id: string
  copy: GeneratedCopy
  selectedTitleIndex: number
  favoritedAt: number
}

export const OPTIMAL_WORD_COUNT = { min: 150, max: 300 } as const
