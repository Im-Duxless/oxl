'use client'

import { useRouter } from 'next/navigation'
import { Lock, LogIn, PlusCircle, User } from 'lucide-react'
import { useState } from 'react'
import { PublicShell } from '@/components/public/PublicShell'
import { useAuthStore } from '@/store/useAuthStore'
import { useToastStore } from '@/store/useToastStore'

export default function UserLoginPage() {
  const router = useRouter()
  const loginUser = useAuthStore((state) => state.loginUser)
  const error = useAuthStore((state) => state.error)
  const showToast = useToastStore((state) => state.showToast)
  const [form, setForm] = useState({ username: '', password: '' })

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const success = loginUser(form.username, form.password)
    if (success) {
      showToast('Добро пожаловать в личный кабинет')
      router.push('/profile')
    } else {
      showToast('Ошибка авторизации', 'error')
    }
  }

  return (
    <PublicShell>
      <main className="mx-auto grid min-h-[calc(100vh-180px)] max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <section>
          <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Личный кабинет</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Войти и подать объявление</h1>
          <p className="mt-5 max-w-xl text-slate-600 dark:text-slate-300">
            В личном кабинете можно создавать объявления, добавлять фото, редактировать публикации и отслеживать их статус.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="glass rounded-3xl p-5">
              <User className="mb-3 h-7 w-7 text-indigo-500" />
              <p className="font-black">Мой профиль</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Контакты и публикации</p>
            </div>
            <div className="glass rounded-3xl p-5">
              <PlusCircle className="mb-3 h-7 w-7 text-indigo-500" />
              <p className="font-black">Подача объявления</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Фото, описание и цена</p>
            </div>
          </div>
        </section>

        <form onSubmit={handleSubmit} className="glass rounded-[2.5rem] p-8 shadow-card sm:p-10">
          <h2 className="text-3xl font-black">Вход в OXL</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Используй свой логин и пароль, чтобы перейти к объявлениям.</p>

          <div className="mt-8 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-black">Логин</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input className="input pl-12" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Введите логин" />
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-black">Пароль</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                <input className="input pl-12" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Введите пароль" />
              </div>
            </div>
          </div>

          {error && <p className="mt-4 rounded-2xl bg-rose-100 p-4 text-sm font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-200">{error}</p>}

          <button className="btn-primary mt-6 w-full" type="submit">
            <LogIn className="h-4 w-4" /> Войти
          </button>
        </form>
      </main>
    </PublicShell>
  )
}
