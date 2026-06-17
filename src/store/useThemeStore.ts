'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

type ThemeState = {
  dark: boolean
  toggleTheme: () => void
  setTheme: (dark: boolean) => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      dark: false,
      toggleTheme: () => set((state) => ({ dark: !state.dark })),
      setTheme: (dark) => set({ dark })
    }),
    {
      name: 'oxl-theme',
      storage: createJSONStorage(() => localStorage)
    }
  )
)
