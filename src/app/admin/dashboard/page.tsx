'use client'

import { Activity, CircleDollarSign, Mail, Megaphone, Users } from 'lucide-react'
import { StatCard } from '@/components/ui/StatCard'
import { useAdStore } from '@/store/useAdStore'
import { useMessageStore } from '@/store/useMessageStore'
import { initialUsers } from '@/data/users'

export default function DashboardPage() {
  const ads = useAdStore((state) => state.ads)
  const messages = useMessageStore((state) => state.messages)
  const activeAds = ads.filter((ad) => ad.status === 'active').length
  const total = ads.reduce((sum, ad) => sum + ad.price, 0)

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Dashboard</p>
        <h2 className="mt-2 text-3xl font-black">Обзор сервиса</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Всего объявлений" value={String(ads.length)} icon={Megaphone} note="Все статусы публикаций" />
        <StatCard title="Активные" value={String(activeAds)} icon={Activity} note="Показываются в каталоге" />
        <StatCard title="Пользователи" value={String(initialUsers.length)} icon={Users} note="Зарегистрированные аккаунты" />
        <StatCard title="Сумма каталога" value={`${total.toLocaleString('ru-RU')} ₸`} icon={CircleDollarSign} note="Общая стоимость объявлений" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
        <div className="glass rounded-[2rem] p-6">
          <h3 className="mb-5 text-xl font-black">Последние объявления</h3>
          <div className="space-y-3">
            {ads.slice(0, 5).map((ad) => (
              <div key={ad.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/60 p-4 dark:bg-slate-900/60">
                <div>
                  <p className="font-black">{ad.title}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{ad.category} • {ad.city}</p>
                </div>
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-black text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200">{ad.status === 'active' ? 'Опубликовано' : ad.status === 'moderation' ? 'На проверке' : 'Архив'}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-[2rem] p-6">
          <div className="mb-5 flex items-center gap-3">
            <Mail className="h-6 w-6 text-indigo-500" />
            <h3 className="text-xl font-black">Новые сообщения</h3>
          </div>
          <div className="space-y-3">
            {messages.slice(0, 4).map((message) => (
              <div key={message.id} className="rounded-2xl bg-white/60 p-4 dark:bg-slate-900/60">
                <p className="font-black">{message.name}</p>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{message.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
