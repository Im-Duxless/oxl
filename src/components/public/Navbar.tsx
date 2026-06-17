'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LogOut, Menu, Moon, PlusCircle, Sun, UserCircle, X } from 'lucide-react'
import { useState } from 'react'
import { useAuthStore } from '@/store/useAuthStore'
import { useThemeStore } from '@/store/useThemeStore'

const links = [
  { href: '/', label: 'Главная' },
  { href: '/ads', label: 'Объявления' },
  { href: '/about', label: 'О сервисе' },
  { href: '/contact', label: 'Контакты' }
]

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const dark = useThemeStore((state) => state.dark)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const { isAuth, role, name, logout } = useAuthStore((state) => state)
  const isUser = isAuth && role === 'user'

  function handleLogout() {
    logout()
    setOpen(false)
    router.push('/login')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/20 bg-white/60 backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-950/70">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950 text-lg font-black text-white shadow-glow dark:bg-white dark:text-slate-950">OXL</span>
          <span>
            <span className="block text-lg font-black leading-none">OXL</span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">объявления рядом</span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-2xl px-4 py-2 text-sm font-bold transition ${
                pathname === link.href
                  ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="rounded-2xl border border-slate-200 bg-white/70 p-3 transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-900" aria-label="Переключить тему">
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {isUser ? (
            <>
              <Link href="/profile" className="hidden rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-indigo-500 sm:inline-flex">
                <PlusCircle className="mr-2 h-4 w-4" /> Подать
              </Link>
              <Link href="/profile" className="hidden rounded-2xl bg-slate-950 px-4 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950 lg:inline-flex">
                <UserCircle className="mr-2 h-4 w-4" /> {name.split(' ')[0]}
              </Link>
              <button onClick={handleLogout} className="hidden rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 text-sm font-black transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-900 lg:inline-flex">
                <LogOut className="mr-2 h-4 w-4" /> Выйти
              </button>
            </>
          ) : (
            <Link href="/login" className="hidden rounded-2xl bg-slate-950 px-4 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 dark:bg-white dark:text-slate-950 sm:inline-flex">
              Войти
            </Link>
          )}
          <button onClick={() => setOpen(!open)} className="rounded-2xl border border-slate-200 bg-white/70 p-3 md:hidden dark:border-slate-700 dark:bg-slate-900" aria-label="Меню">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto max-w-7xl px-4 pb-4 md:hidden">
          <div className="glass grid gap-2 rounded-3xl p-3">
            {links.map((link) => (
              <Link key={link.href} onClick={() => setOpen(false)} href={link.href} className="rounded-2xl px-4 py-3 font-bold hover:bg-slate-100 dark:hover:bg-slate-800">
                {link.label}
              </Link>
            ))}
            {isUser ? (
              <>
                <Link onClick={() => setOpen(false)} href="/profile" className="rounded-2xl bg-indigo-600 px-4 py-3 text-center font-black text-white">
                  Мой кабинет / подать объявление
                </Link>
                <button onClick={handleLogout} className="rounded-2xl bg-white px-4 py-3 text-center font-black dark:bg-slate-900">
                  Выйти
                </button>
              </>
            ) : (
              <Link onClick={() => setOpen(false)} href="/login" className="rounded-2xl bg-slate-950 px-4 py-3 text-center font-black text-white dark:bg-white dark:text-slate-950">
                Войти как пользователь
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
