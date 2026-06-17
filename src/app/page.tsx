import Link from 'next/link'
import { ArrowRight, BadgeCheck, Camera, Clock, HeartHandshake, Layers3, Search, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { PublicShell } from '@/components/public/PublicShell'
import { FeaturedAds } from '@/components/public/FeaturedAds'
import { initialCategories } from '@/data/categories'

export default function HomePage() {
  return (
    <PublicShell>
      <main>
        <section className="relative overflow-hidden">
          <div className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-24">
            <div className="animate-fadeUp">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-4 py-2 text-sm font-black text-indigo-600 shadow-sm dark:border-indigo-900 dark:bg-slate-900/70 dark:text-indigo-300">
                <Sparkles className="h-4 w-4" /> Новые объявления каждый день
              </div>
              <h1 className="max-w-3xl text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
                OXL — <span className="gradient-text">объявления рядом</span> с тобой
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                Покупай, продавай, ищи услуги, работу, авто и недвижимость. Создай объявление за пару минут и находи покупателей в своём городе.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/ads" className="btn-primary">
                  Смотреть объявления <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/login" className="btn-soft">
                  Подать объявление
                </Link>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
                {[
                  ['500+', 'публикаций'],
                  ['6', 'категорий'],
                  ['24/7', 'поиск']
                ].map(([value, label]) => (
                  <div key={label} className="glass rounded-3xl p-4 text-center">
                    <p className="text-2xl font-black">{value}</p>
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[520px]">
              <div className="glass absolute right-0 top-0 w-[92%] rounded-[2.5rem] p-5 animate-float">
                <div className="rounded-[2rem] bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-400 p-6 text-white">
                  <p className="mb-24 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-black backdrop-blur">Рекомендуем</p>
                  <h3 className="text-3xl font-black">MacBook Air M2</h3>
                  <p className="mt-2 opacity-85">Астана • Электроника</p>
                  <p className="mt-5 text-4xl font-black">420 000 ₸</p>
                </div>
              </div>
              <div className="glass absolute bottom-0 left-0 w-[78%] rounded-[2rem] p-5">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-xl dark:bg-emerald-950">🔎</div>
                  <div>
                    <p className="font-black">Быстрый поиск</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">по названию, описанию и городу</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {['Авто', 'Услуги', 'Работа'].map((item) => (
                    <span key={item} className="rounded-2xl bg-slate-100 px-3 py-2 text-center text-xs font-black dark:bg-slate-800">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-sm font-black uppercase tracking-[.2em] text-indigo-500">Категории</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">Что можно найти на OXL</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {initialCategories.map((category) => (
              <Link key={category.id} href={`/ads?category=${encodeURIComponent(category.name)}`} className="glass card-hover group rounded-[2rem] p-5">
                <div className={`mb-5 grid h-16 w-16 place-items-center rounded-3xl bg-gradient-to-br ${category.color} text-3xl shadow-glow transition group-hover:scale-110`}>{category.icon}</div>
                <h3 className="text-xl font-black">{category.name}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{category.count} активных объявлений</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [Search, 'Быстрый поиск', 'Фильтры помогают находить нужные объявления без лишней прокрутки.'],
              [Camera, 'Фото товара', 'К объявлению можно добавить изображение, чтобы покупателю было проще выбрать.'],
              [ShieldCheck, 'Проверка публикаций', 'Новые объявления проходят модерацию перед появлением в общем каталоге.']
            ].map(([Icon, title, text]) => {
              const Component = Icon as typeof Search
              return (
                <div key={String(title)} className="glass rounded-[2rem] p-6">
                  <Component className="mb-5 h-8 w-8 text-indigo-500" />
                  <h3 className="text-xl font-black">{String(title)}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">{String(text)}</p>
                </div>
              )
            })}
          </div>
        </section>

        <FeaturedAds />

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="glass overflow-hidden rounded-[2.5rem] p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
              <div>
                <Layers3 className="mb-5 h-10 w-10 text-indigo-500" />
                <h2 className="text-3xl font-black sm:text-4xl">Как работает OXL</h2>
                <p className="mt-4 text-slate-600 dark:text-slate-300">Пользователь публикует объявление, добавляет описание и фото, после проверки объявление становится доступным в каталоге.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  [BadgeCheck, 'Проверенные публикации'],
                  [Zap, 'Плавный интерфейс'],
                  [Clock, 'Быстрая подача'],
                  [HeartHandshake, 'Удобная связь'],
                  [Search, 'Фильтры и поиск'],
                  [Camera, 'Фото в объявлении']
                ].map(([Icon, tech]) => {
                  const Component = Icon as typeof BadgeCheck
                  return (
                    <div key={String(tech)} className="flex items-center gap-3 rounded-2xl bg-white/60 p-4 font-black dark:bg-slate-900/60">
                      <Component className="h-5 w-5 text-emerald-500" /> {String(tech)}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </PublicShell>
  )
}
