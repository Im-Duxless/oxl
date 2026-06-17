'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { PlusCircle, Search, SlidersHorizontal } from 'lucide-react'
import { PublicShell } from '@/components/public/PublicShell'
import { AdCard } from '@/components/ui/AdCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { SkeletonCard } from '@/components/ui/SkeletonCard'
import { initialCategories } from '@/data/categories'
import { useAdStore } from '@/store/useAdStore'

export default function AdsPage() {
  const [loading, setLoading] = useState(true)
  const ads = useAdStore((state) => state.ads)
  const query = useAdStore((state) => state.query)
  const category = useAdStore((state) => state.category)
  const setQuery = useAdStore((state) => state.setQuery)
  const setCategory = useAdStore((state) => state.setCategory)

  useEffect(() => {
    const urlCategory = new URLSearchParams(window.location.search).get('category')
    if (urlCategory) setCategory(urlCategory)
    const timer = window.setTimeout(() => setLoading(false), 650)
    return () => window.clearTimeout(timer)
  }, [setCategory])

  const filteredAds = useMemo(() => {
    return ads.filter((ad) => {
      const matchesText = `${ad.title} ${ad.description} ${ad.city}`.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = category === 'Все' || ad.category === category
      return matchesText && matchesCategory && ad.status === 'active'
    })
  }, [ads, query, category])

  return (
    <PublicShell>
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Каталог OXL</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Найди нужное объявление</h1>
          <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">Работает realtime-поиск, фильтры по категориям и красивое пустое состояние.</p>
          <Link href="/profile" className="btn-primary mt-5 inline-flex"><PlusCircle className="h-4 w-4" /> Подать своё объявление</Link>
        </div>

        <div className="glass mb-8 grid gap-4 rounded-[2rem] p-4 lg:grid-cols-[1fr_260px]">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input className="input pl-12" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск: телефон, квартира, услуга..." />
          </div>
          <div className="relative">
            <SlidersHorizontal className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <select className="input pl-12" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Все</option>
              {initialCategories.map((item) => <option key={item.id}>{item.name}</option>)}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)}
          </div>
        ) : filteredAds.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAds.map((ad) => <AdCard key={ad.id} ad={ad} />)}
          </div>
        ) : (
          <EmptyState title="Ничего не найдено" text="Попробуй изменить запрос или выбрать другую категорию." />
        )}
      </main>
    </PublicShell>
  )
}
