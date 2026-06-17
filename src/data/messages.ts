import type { Message } from '@/types'

export const initialMessages: Message[] = [
  { id: 1, name: 'Руслан', email: 'ruslan@mail.kz', text: 'Хочу разместить объявление в категории авто.', read: false, createdAt: '2026-06-16' },
  { id: 2, name: 'Алина', email: 'alina@mail.kz', text: 'Как поднять объявление в топ?', read: false, createdAt: '2026-06-15' },
  { id: 3, name: 'Tech Fix', email: 'techfix@mail.kz', text: 'Проверьте, пожалуйста, мою услугу после модерации.', read: true, createdAt: '2026-06-14' }
]
