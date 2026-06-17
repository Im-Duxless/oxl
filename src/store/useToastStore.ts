'use client'

import { create } from 'zustand'

type Toast = {
  id: number
  text: string
  type: 'success' | 'error' | 'info'
}

type ToastState = {
  toasts: Toast[]
  showToast: (text: string, type?: Toast['type']) => void
  removeToast: (id: number) => void
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  showToast: (text, type = 'success') => {
    const id = Date.now()
    set((state) => ({ toasts: [...state.toasts, { id, text, type }] }))
    window.setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }))
    }, 3000)
  },
  removeToast: (id) => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) }))
}))
