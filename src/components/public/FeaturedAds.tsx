'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useAdStore } from '@/store/useAdStore'
import { AdCard } from '@/components/ui/AdCard'

export function FeaturedAds() {
  const ads = useAdStore((state) => state.ads)
  const featured = ads.filter((ad) => ad.status === 'active').slice(0, 3)

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Каталог</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Последние объявления</h2>
        </div>
        <Link href="/ads" className="btn-soft">
          Смотреть все <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {featured.map((ad) => (
          <AdCard key={ad.id} ad={ad} />
        ))}
      </div>
    </section>
  )
}
