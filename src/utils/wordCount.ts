import { OPTIMAL_WORD_COUNT } from '../types'

export type WordCountStatus = 'too-short' | 'optimal' | 'too-long'

export function countChars(text: string): number {
  return text.replace(/\s/g, '').length
}

export function getWordCountStatus(count: number): WordCountStatus {
  if (count < OPTIMAL_WORD_COUNT.min) return 'too-short'
  if (count > OPTIMAL_WORD_COUNT.max) return 'too-long'
  return 'optimal'
}

export function getWordCountHint(status: WordCountStatus): string {
  switch (status) {
    case 'too-short':
      return `偏短，建议补充至 ${OPTIMAL_WORD_COUNT.min}-${OPTIMAL_WORD_COUNT.max} 字`
    case 'too-long':
      return `偏长，建议精简至 ${OPTIMAL_WORD_COUNT.min}-${OPTIMAL_WORD_COUNT.max} 字`
    case 'optimal':
      return '字数适中，符合小红书推荐范围 ✨'
  }
}

export function getWordCountColor(status: WordCountStatus): string {
  switch (status) {
    case 'too-short':
      return 'text-amber-600 bg-amber-50 border-amber-200'
    case 'too-long':
      return 'text-orange-600 bg-orange-50 border-orange-200'
    case 'optimal':
      return 'text-emerald-600 bg-emerald-50 border-emerald-200'
  }
}
