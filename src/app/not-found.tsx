import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="glass max-w-xl rounded-[2.5rem] p-10 text-center">
        <p className="text-7xl font-black gradient-text">404</p>
        <h1 className="mt-4 text-3xl font-black">Страница не найдена</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Похоже, такого объявления или раздела нет.</p>
        <Link href="/" className="btn-primary mt-7">Вернуться на главную</Link>
      </div>
    </main>
  )
}
