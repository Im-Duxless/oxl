import type { User } from '@/types'

export const initialUsers: User[] = [
  { id: 1, name: 'Администратор OXL', email: 'admin@oxl.kz', role: 'admin', status: 'online' },
  { id: 2, name: 'Пользователь OXL', email: 'user@oxl.kz', role: 'seller', status: 'online' },
  { id: 3, name: 'Айбек', email: 'aibek@mail.kz', role: 'seller', status: 'online' },
  { id: 4, name: 'Dana', email: 'dana@mail.kz', role: 'buyer', status: 'offline' },
  { id: 5, name: 'Miras Home', email: 'miras@home.kz', role: 'seller', status: 'online' }
]
