'use client'

import { Moon, RotateCcw, Sun } from 'lucide-react'
import { useThemeStore } from '@/store/useThemeStore'
import { useAdStore } from '@/store/useAdStore'
import { useToastStore } from '@/store/useToastStore'

export default function SettingsPage() {
  const dark = useThemeStore((state) => state.dark)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const resetAds = useAdStore((state) => state.resetAds)
  const showToast = useToastStore((state) => state.showToast)

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Раздел</p>
        <h2 className="mt-2 text-3xl font-black">Настройки</h2>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="glass rounded-[2rem] p-6">
          <div className="mb-5 flex items-center gap-3">
            {dark ? <Moon className="h-7 w-7 text-indigo-500" /> : <Sun className="h-7 w-7 text-indigo-500" />}
            <div>
              <h3 className="text-xl font-black">Тёмная тема</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Настройка применяется ко всему интерфейсу.</p>
            </div>
          </div>
          <button onClick={() => { toggleTheme(); showToast('Тема изменена') }} className="btn-primary">
            Переключить тему
          </button>
        </section>

        <section className="glass rounded-[2rem] p-6">
          <div className="mb-5 flex items-center gap-3">
            <RotateCcw className="h-7 w-7 text-indigo-500" />
            <div>
              <h3 className="text-xl font-black">Каталог</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Можно вернуть исходный набор объявлений.</p>
            </div>
          </div>
          <button onClick={() => { resetAds(); showToast('Объявления сброшены') }} className="btn-soft">
            Сбросить объявления
          </button>
        </section>
      </div>

      <section className="glass rounded-[2rem] p-6">
        <h3 className="text-xl font-black">Параметры публикаций</h3>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {['Модерация включена', 'Фото разрешены', 'Публичный каталог', 'Личный кабинет'].map((item) => (
            <div key={item} className="rounded-2xl bg-white/60 p-4 text-center font-black dark:bg-slate-900/60">{item}</div>
          ))}
        </div>
      </section>
    </div>
  )
}
