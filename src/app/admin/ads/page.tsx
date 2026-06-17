'use client'

import { useMemo, useState } from 'react'
import { CheckCircle2, Edit3, Plus, RefreshCcw, Search, Trash2 } from 'lucide-react'
import { AdForm } from '@/components/admin/AdForm'
import { useAdStore } from '@/store/useAdStore'
import { useToastStore } from '@/store/useToastStore'
import type { Ad, AdStatus } from '@/types'

export default function AdminAdsPage() {
  const ads = useAdStore((state) => state.ads)
  const addAd = useAdStore((state) => state.addAd)
  const updateAd = useAdStore((state) => state.updateAd)
  const deleteAd = useAdStore((state) => state.deleteAd)
  const resetAds = useAdStore((state) => state.resetAds)
  const showToast = useToastStore((state) => state.showToast)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Ad | null>(null)
  const [search, setSearch] = useState('')

  const filteredAds = useMemo(() => {
    return ads.filter((ad) => `${ad.title} ${ad.category} ${ad.city}`.toLowerCase().includes(search.toLowerCase()))
  }, [ads, search])

  function handleSubmit(data: Omit<Ad, 'id' | 'createdAt'>) {
    if (editing) {
      updateAd(editing.id, data)
      showToast('Объявление обновлено')
    } else {
      addAd(data)
      showToast('Объявление добавлено')
    }
    setEditing(null)
    setFormOpen(false)
  }

  function handleDelete(id: number) {
    deleteAd(id)
    showToast('Объявление удалено', 'info')
  }

  function handleApprove(ad: Ad) {
    updateAd(ad.id, {
      status: 'active',
      badge: ad.badge === 'На проверке' ? 'Опубликовано' : ad.badge
    })
    showToast('Объявление опубликовано')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Каталог</p>
          <h2 className="mt-2 text-3xl font-black">Управление объявлениями</h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">Проверка, публикация, редактирование и удаление объявлений.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => { setEditing(null); setFormOpen(true) }} className="btn-primary"><Plus className="h-4 w-4" /> Добавить</button>
          <button onClick={() => { resetAds(); showToast('Данные восстановлены') }} className="btn-soft"><RefreshCcw className="h-4 w-4" /> Сброс</button>
        </div>
      </div>

      {formOpen && <AdForm initial={editing} onSubmit={handleSubmit} onCancel={() => { setFormOpen(false); setEditing(null) }} />}

      <div className="grid gap-4 md:grid-cols-[1fr_220px_220px]">
        <div className="glass rounded-[2rem] p-4 md:col-span-2">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input className="input pl-12" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Поиск в таблице" />
          </div>
        </div>
        <div className="glass rounded-[2rem] p-4 text-center">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">На проверке</p>
          <p className="mt-1 text-3xl font-black">{ads.filter((ad) => ad.status === 'moderation').length}</p>
        </div>
      </div>

      <div className="glass overflow-hidden rounded-[2rem]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-4">Фото</th>
                <th className="px-5 py-4">Название</th>
                <th className="px-5 py-4">Категория</th>
                <th className="px-5 py-4">Город</th>
                <th className="px-5 py-4">Цена</th>
                <th className="px-5 py-4">Владелец</th>
                <th className="px-5 py-4">Статус</th>
                <th className="px-5 py-4">Дата</th>
                <th className="px-5 py-4 text-right">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredAds.map((ad) => (
                <tr key={ad.id} className="hover:bg-white/60 dark:hover:bg-slate-900/60">
                  <td className="px-5 py-4">
                    {ad.imageUrl ? (
                      <img src={ad.imageUrl} alt={ad.title} className="h-14 w-20 rounded-2xl object-cover" />
                    ) : (
                      <div className={`h-14 w-20 rounded-2xl bg-gradient-to-br ${ad.imageTone}`} />
                    )}
                  </td>
                  <td className="px-5 py-4 font-black">{ad.title}</td>
                  <td className="px-5 py-4">{ad.category}</td>
                  <td className="px-5 py-4">{ad.city}</td>
                  <td className="px-5 py-4 font-bold">{ad.price.toLocaleString('ru-RU')} ₸</td>
                  <td className="px-5 py-4">{ad.ownerId}</td>
                  <td className="px-5 py-4"><StatusPill status={ad.status} /></td>
                  <td className="px-5 py-4">{ad.createdAt}</td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      {ad.status === 'moderation' && (
                        <button onClick={() => handleApprove(ad)} className="rounded-xl bg-emerald-100 p-2 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-200" title="Опубликовать">
                          <CheckCircle2 className="h-4 w-4" />
                        </button>
                      )}
                      <button onClick={() => { setEditing(ad); setFormOpen(true) }} className="rounded-xl bg-indigo-100 p-2 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-950 dark:text-indigo-200"><Edit3 className="h-4 w-4" /></button>
                      <button onClick={() => handleDelete(ad.id)} className="rounded-xl bg-rose-100 p-2 text-rose-700 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-200"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StatusPill({ status }: { status: AdStatus }) {
  const map = {
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200',
    moderation: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-200',
    archived: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
  }
  const labels = {
    active: 'Опубликовано',
    moderation: 'На проверке',
    archived: 'Архив'
  }
  return <span className={`rounded-full px-3 py-1 text-xs font-black ${map[status]}`}>{labels[status]}</span>
}
