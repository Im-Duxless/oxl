'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { BarChart3, FolderKanban, Home, LogOut, Mail, Megaphone, Settings, Users } from 'lucide-react'
import { useAuthStore } from '@/store/useAuthStore'
import { useThemeStore } from '@/store/useThemeStore'

const nav = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: BarChart3 },
  { href: '/admin/ads', label: 'Объявления', icon: Megaphone },
  { href: '/admin/categories', label: 'Категории', icon: FolderKanban },
  { href: '/admin/users', label: 'Пользователи', icon: Users },
  { href: '/admin/messages', label: 'Сообщения', icon: Mail },
  { href: '/admin/settings', label: 'Настройки', icon: Settings }
]

export function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const isAuth = useAuthStore((state) => state.isAuth)
  const role = useAuthStore((state) => state.role)
  const logout = useAuthStore((state) => state.logout)
  const dark = useThemeStore((state) => state.dark)
  const isLogin = pathname === '/admin/login'

  useEffect(() => {
    if ((!isAuth || role !== 'admin') && !isLogin) router.push('/admin/login')
  }, [isAuth, role, isLogin, router])

  if (isLogin) return <>{children}</>

  if (!isAuth || role !== 'admin') {
    return (
      <div className="grid min-h-screen place-items-center px-4">
        <div className="glass rounded-[2rem] p-8 text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="font-bold">Проверка доступа...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100/50 dark:bg-slate-950">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-slate-200 bg-white/70 p-5 backdrop-blur-2xl lg:block dark:border-slate-800 dark:bg-slate-950/75">
        <Link href="/" className="mb-8 flex items-center gap-3 rounded-3xl bg-slate-950 p-4 text-white dark:bg-white dark:text-slate-950">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-sm font-black text-slate-950 dark:bg-slate-950 dark:text-white">OXL</span>
          <span>
            <span className="block text-lg font-black">Admin</span>
            <span className="text-xs opacity-70">панель управления</span>
          </span>
        </Link>
        <nav className="space-y-2">
          {nav.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <Link key={item.href} href={item.href} className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-black transition ${active ? 'bg-indigo-600 text-white shadow-glow' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </aside>

      <main className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/70 backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-950/70">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[.2em] text-indigo-500">OXL Admin</p>
              <h1 className="text-xl font-black text-slate-950 dark:text-white">Управление сервисом</h1>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/" className="btn-soft hidden sm:inline-flex"><Home className="h-4 w-4" /> На сайт</Link>
              <button
                onClick={() => {
                  logout()
                  router.push('/admin/login')
                }}
                className="btn-primary"
              >
                <LogOut className="h-4 w-4" /> Выйти
              </button>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto px-4 pb-4 lg:hidden">
            {nav.map((item) => {
              const active = pathname === item.href
              return (
                <Link key={item.href} href={item.href} className={`shrink-0 rounded-2xl px-4 py-2 text-sm font-bold ${active ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-900'}`}>
                  {item.label}
                </Link>
              )
            })}
          </div>
        </header>
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
      <span className="sr-only">theme: {dark ? 'dark' : 'light'}</span>
    </div>
  )
}
