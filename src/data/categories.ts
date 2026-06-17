import type { Category } from '@/types'

export const initialCategories: Category[] = [
  { id: 1, name: 'Электроника', icon: '📱', count: 124, color: 'from-blue-500 to-cyan-400' },
  { id: 2, name: 'Недвижимость', icon: '🏙️', count: 89, color: 'from-violet-500 to-fuchsia-400' },
  { id: 3, name: 'Авто', icon: '🚗', count: 56, color: 'from-orange-500 to-amber-300' },
  { id: 4, name: 'Услуги', icon: '🛠️', count: 112, color: 'from-emerald-500 to-teal-300' },
  { id: 5, name: 'Работа', icon: '💼', count: 43, color: 'from-slate-700 to-slate-500' },
  { id: 6, name: 'Хобби', icon: '🎮', count: 77, color: 'from-pink-500 to-rose-400' }
]
