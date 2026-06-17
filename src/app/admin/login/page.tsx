'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Lock, LogIn, ShieldCheck, User } from 'lucide-react'
import { useAuthStore } from '@/store/useAuthStore'
import { useToastStore } from '@/store/useToastStore'

export default function LoginPage() {
  const router = useRouter()
  const loginAdmin = useAuthStore((state) => state.loginAdmin)
  const error = useAuthStore((state) => state.error)
  const showToast = useToastStore((state) => state.showToast)
  const [form, setForm] = useState({ username: '', password: '' })

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const success = loginAdmin(form.username, form.password)
    if (success) {
      showToast('Доступ разрешён')
      router.push('/admin/dashboard')
    } else {
      showToast('Ошибка авторизации', 'error')
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2.5rem] shadow-card lg:grid-cols-2">
        <section className="bg-slate-950 p-8 text-white sm:p-12">
          <Link href="/" className="inline-flex items-center gap-3 rounded-3xl bg-white/10 p-3 font-black backdrop-blur">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-slate-950">OXL</span> На сайт
          </Link>
          <div className="mt-20">
            <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-300">Служебный доступ</p>
            <h1 className="mt-3 text-4xl font-black sm:text-5xl">Панель управления OXL</h1>
            <p className="mt-5 text-slate-300">Закрытый раздел для обработки объявлений, категорий, обращений и пользовательских публикаций.</p>
          </div>
          <div className="mt-12 rounded-3xl bg-white/10 p-5 text-sm backdrop-blur">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-5 w-5 text-indigo-300" />
              <p className="text-slate-300">Вход доступен только сотрудникам сервиса.</p>
            </div>
          </div>
        </section>

        <form onSubmit={handleSubmit} className="glass rounded-none p-8 sm:p-12">
          <h2 className="text-3xl font-black">Вход в панель</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Введите данные служебной учётной записи.</p>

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
      </div>
    </main>
  )
}
