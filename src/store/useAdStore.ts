'use client'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { initialAds } from '@/data/ads'
import type { Ad, AdStatus } from '@/types'

type AdForm = Omit<Ad, 'id' | 'createdAt' | 'imageTone' | 'badge'> & {
  imageTone?: string
  badge?: string
}

type AdState = {
  ads: Ad[]
  query: string
  category: string
  status: 'all' | AdStatus
  setQuery: (query: string) => void
  setCategory: (category: string) => void
  setStatus: (status: 'all' | AdStatus) => void
  addAd: (ad: AdForm) => void
  updateAd: (id: number, ad: Partial<Ad>) => void
  deleteAd: (id: number) => void
  resetAds: () => void
}

export const useAdStore = create<AdState>()(
  persist(
    (set) => ({
      ads: initialAds,
      query: '',
      category: 'Все',
      status: 'all',
      setQuery: (query) => set({ query }),
      setCategory: (category) => set({ category }),
      setStatus: (status) => set({ status }),
      addAd: (ad) =>
        set((state) => ({
          ads: [
            {
              ...ad,
              id: Date.now(),
              createdAt: new Date().toISOString().slice(0, 10),
              badge: ad.badge || 'New',
              imageTone: ad.imageTone || 'from-indigo-600 via-blue-500 to-cyan-400'
            },
            ...state.ads
          ]
        })),
      updateAd: (id, ad) =>
        set((state) => ({
          ads: state.ads.map((item) => (item.id === id ? { ...item, ...ad } : item))
        })),
      deleteAd: (id) => set((state) => ({ ads: state.ads.filter((item) => item.id !== id) })),
      resetAds: () => set({ ads: initialAds, query: '', category: 'Все', status: 'all' })
    }),
    {
      name: 'oxl-ads',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ ads: state.ads })
    }
  )
)
