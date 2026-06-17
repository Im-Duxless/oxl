'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { Edit3, LogOut, Plus, Trash2, UserRound } from 'lucide-react'
import { PublicShell } from '@/components/public/PublicShell'
import { UserAdForm } from '@/components/public/UserAdForm'
import { EmptyState } from '@/components/ui/EmptyState'
import { useAdStore } from '@/store/useAdStore'
import { useAuthStore } from '@/store/useAuthStore'
import { useToastStore } from '@/store/useToastStore'
import type { Ad, AdStatus } from '@/types'

type UserAdData = {
  title: string
  category: string
  price: number
  city: string
  description: string
  phone: string
  imageUrl?: string
}

export default function ProfilePage() {
  const router = useRouter()
  const { isAuth, role, username, name, email, phone, logout } = useAuthStore((state) => state)
  const ads = useAdStore((state) => state.ads)
  const addAd = useAdStore((state) => state.addAd)
  const updateAd = useAdStore((state) => state.updateAd)
  const deleteAd = useAdStore((state) => state.deleteAd)
  const showToast = useToastStore((state) => state.showToast)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Ad | null>(null)

  useEffect(() => {
    if (!isAuth || role !== 'user') router.push('/login')
  }, [isAuth, role, router])

  const myAds = useMemo(() => ads.filter((ad) => ad.ownerId === username), [ads, username])
  const active = myAds.filter((ad) => ad.status === 'active').length
  const moderation = myAds.filter((ad) => ad.status === 'moderation').length

  function handleSubmit(data: UserAdData) {
    if (editing) {
      updateAd(editing.id, {
        ...data,
        seller: name,
        ownerId: username,
        status: 'moderation',
        badge: 'На проверке'
      })
      showToast('Объявление обновлено и отправлено на модерацию')
    } else {
      addAd({
        ...data,
        seller: name,
        ownerId: username,
        status: 'moderation',
        badge: 'На проверке',
        imageTone: 'from-blue-600 via-indigo-500 to-violet-400'
      })
      showToast('Объявление создано')
    }
    setEditing(null)
    setFormOpen(false)
  }

  function handleDelete(id: number) {
    deleteAd(id)
    showToast('Объявление удалено', 'info')
  }

  if (!isAuth || role !== 'user') {
    return (
      <PublicShell>
        <main className="grid min-h-[60vh] place-items-center px-4">
          <div className="glass rounded-[2rem] p-8 text-center">
            <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <p className="font-bold">Проверка входа...</p>
          </div>
        </main>
      </PublicShell>
    )
  }

  return (
    <PublicShell>
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Личный кабинет</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">Мои объявления</h1>
            <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">Здесь можно создавать, редактировать и удалять свои объявления.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => { setEditing(null); setFormOpen(true) }} className="btn-primary"><Plus className="h-4 w-4" /> Подать объявление</button>
            <button onClick={() => { logout(); router.push('/login') }} className="btn-soft"><LogOut className="h-4 w-4" /> Выйти</button>
          </div>
        </div>

        <div className="mb-8 grid gap-5 md:grid-cols-4">
          <section className="glass rounded-[2rem] p-5 md:col-span-2">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-3xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-200">
                <UserRound className="h-8 w-8" />
              </div>
              <div>
                <h2 className="text-xl font-black">{name}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">{email}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{phone}</p>
              </div>
            </div>
          </section>
          <Stat title="Всего" value={String(myAds.length)} />
          <Stat title="Активные" value={String(active)} />
          <Stat title="На модерации" value={String(moderation)} />
          <section className="glass rounded-[2rem] p-5 md:col-span-1">
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Роль</p>
            <p className="mt-2 text-2xl font-black">Пользователь</p>
          </section>
        </div>

        {formOpen && (
          <div className="mb-8">
            <UserAdForm initial={editing} phone={phone} onSubmit={handleSubmit} onCancel={() => { setFormOpen(false); setEditing(null) }} />
          </div>
        )}

        {myAds.length ? (
          <div className="glass overflow-hidden rounded-[2rem]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[940px] text-left text-sm">
                <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                  <tr>
                    <th className="px-5 py-4">Фото</th>
                    <th className="px-5 py-4">Название</th>
                    <th className="px-5 py-4">Категория</th>
                    <th className="px-5 py-4">Город</th>
                    <th className="px-5 py-4">Цена</th>
                    <th className="px-5 py-4">Статус</th>
                    <th className="px-5 py-4">Дата</th>
                    <th className="px-5 py-4 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {myAds.map((ad) => (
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
                      <td className="px-5 py-4"><StatusPill status={ad.status} /></td>
                      <td className="px-5 py-4">{ad.createdAt}</td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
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
        ) : (
          <EmptyState title="Пока нет объявлений" text="Нажми «Подать объявление», заполни форму, и оно появится в твоём кабинете." />
        )}

      </main>
    </PublicShell>
  )
}

function Stat({ title, value }: { title: string; value: string }) {
  return (
    <section className="glass rounded-[2rem] p-5">
      <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{title}</p>
      <p className="mt-2 text-3xl font-black">{value}</p>
    </section>
  )
}

function StatusPill({ status }: { status: AdStatus }) {
  const map = {
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200',
    moderation: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-200',
    archived: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
  }
  const labels = { active: 'Опубликовано', moderation: 'На проверке', archived: 'Архив' }
  return <span className={`rounded-full px-3 py-1 text-xs font-black ${map[status]}`}>{labels[status]}</span>
}
