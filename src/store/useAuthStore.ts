'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { UserRole } from '@/types'

type AuthState = {
  isAuth: boolean
  username: string
  name: string
  email: string
  phone: string
  role: UserRole | null
  error: string
  loginUser: (username: string, password: string) => boolean
  loginAdmin: (username: string, password: string) => boolean
  logout: () => void
}

const emptyUser = {
  isAuth: false,
  username: '',
  name: '',
  email: '',
  phone: '',
  role: null,
  error: ''
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      ...emptyUser,
      loginUser: (username, password) => {
        const normalized = username.trim().toLowerCase()
        if ((normalized === 'user' || normalized === 'egor') && password === '12345') {
          set({
            isAuth: true,
            username: normalized,
            name: normalized === 'egor' ? 'Егор Игнатенко' : 'Пользователь OXL',
            email: normalized === 'egor' ? 'egor@mail.kz' : 'user@oxl.kz',
            phone: '+7 700 123 45 67',
            role: 'user',
            error: ''
          })
          return true
        }
        set({ error: 'Неверный логин или пароль' })
        return false
      },
      loginAdmin: (username, password) => {
        if (username.trim().toLowerCase() === 'admin' && password === '12345') {
          set({
            isAuth: true,
            username: 'admin',
            name: 'Администратор OXL',
            email: 'admin@oxl.kz',
            phone: '+7 700 000 00 01',
            role: 'admin',
            error: ''
          })
          return true
        }
        set({ error: 'Неверный логин или пароль' })
        return false
      },
      logout: () => set(emptyUser)
    }),
    {
      name: 'oxl-auth',
      storage: createJSONStorage(() => localStorage)
    }
  )
)
