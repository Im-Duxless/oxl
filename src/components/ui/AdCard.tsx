import { MapPin, Phone, Tag } from 'lucide-react'
import type { Ad } from '@/types'

export function AdCard({ ad }: { ad: Ad }) {
  return (
    <article className="glass card-hover overflow-hidden rounded-[2rem]">
      <div className={`relative h-48 overflow-hidden ${ad.imageUrl ? 'bg-slate-100 dark:bg-slate-900' : `bg-gradient-to-br ${ad.imageTone}`}`}>
        {ad.imageUrl ? (
          <img src={ad.imageUrl} alt={ad.title} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
        ) : (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.45),transparent_32%)]" />
            <span className="absolute bottom-4 right-4 text-6xl opacity-80">OXL</span>
          </>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-black text-slate-900 shadow-sm">{ad.badge}</span>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-indigo-500">
              <Tag className="h-3.5 w-3.5" /> {ad.category}
            </p>
            <h3 className="line-clamp-2 text-lg font-black text-slate-950 dark:text-white">{ad.title}</h3>
          </div>
          <p className="whitespace-nowrap rounded-2xl bg-slate-950 px-3 py-2 text-sm font-black text-white dark:bg-white dark:text-slate-950">
            {ad.price.toLocaleString('ru-RU')} ₸
          </p>
        </div>
        <p className="line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{ad.description}</p>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-sm dark:border-slate-700">
          <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <MapPin className="h-4 w-4" /> {ad.city}
          </span>
          <span className="flex items-center gap-1 font-bold text-slate-800 dark:text-slate-100">
            <Phone className="h-4 w-4" /> {ad.phone}
          </span>
        </div>
      </div>
    </article>
  )
}
